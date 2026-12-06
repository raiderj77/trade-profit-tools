import { siteConfig } from "@/config/site";
import { calculateLeadValue } from "@/lib/calculator.mjs";
import {
  buildEmbedLeadRow,
  embedCaptureConfigured,
  getEmbedHost,
  getHostNotificationEmail,
  insertEmbedLead,
} from "@/lib/embed-capture.mjs";
import {
  demoSubmissionsAllowed,
  emailDeliveryConfigured,
} from "@/lib/lead-delivery.mjs";
import { createSubmissionKey, formatNumberRecord } from "@/lib/lead-email.mjs";
import { originIsAllowed } from "@/lib/lead-request.mjs";
import { validateLeadPayload } from "@/lib/lead-validation.mjs";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_REQUEST_BYTES = 30_000;
const MIN_COMPLETION_MS = 1_500;
const MAX_FORM_AGE_MS = 24 * 60 * 60 * 1_000;
const MAX_FUTURE_SKEW_MS = 60_000;
const RESEND_TIMEOUT_MS = 10_000;

function json(message: string, status = 200) {
  return Response.json(
    { message },
    {
      status,
      headers: {
        "Cache-Control": "no-store",
      },
    },
  );
}

export async function POST(request: Request) {
  if (
    !originIsAllowed({
      nodeEnv: process.env.NODE_ENV,
      origin: request.headers.get("origin"),
      siteUrl: siteConfig.deployment.siteUrl,
      vercelUrl: process.env.VERCEL_URL,
      projectProductionUrl: process.env.VERCEL_PROJECT_PRODUCTION_URL,
    })
  ) {
    return json("This form request came from an unapproved site.", 403);
  }

  const contentType = request.headers.get("content-type") ?? "";
  const mediaType = contentType.split(";", 1)[0].trim().toLowerCase();
  if (mediaType !== "application/json") {
    return json("Invalid submission format.", 415);
  }

  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (Number.isFinite(contentLength) && contentLength > MAX_REQUEST_BYTES) {
    return json("The submission is too large.", 413);
  }

  let bodyText: string;
  try {
    bodyText = await request.text();
  } catch {
    return json("Invalid submission.", 400);
  }

  if (new TextEncoder().encode(bodyText).byteLength > MAX_REQUEST_BYTES) {
    return json("The submission is too large.", 413);
  }

  let rawPayload: unknown;
  try {
    rawPayload = JSON.parse(bodyText);
  } catch {
    return json("Invalid submission.", 400);
  }

  if (
    typeof rawPayload === "object" &&
    rawPayload !== null &&
    !Array.isArray(rawPayload) &&
    typeof (rawPayload as Record<string, unknown>).website === "string" &&
    (rawPayload as Record<string, string>).website.trim()
  ) {
    return json("Thanks. Your request was received.");
  }

  const validation = validateLeadPayload(rawPayload);
  if (!validation.ok) {
    return json(validation.error, 400);
  }

  const lead = validation.data;

  if (lead.intent !== "contractor-results") {
    return json("Invalid form type for this embed.", 400);
  }

  if (lead.honeypot) {
    return json("Thanks. Your request was received.");
  }

  const now = Date.now();
  const elapsed = now - lead.startedAt;
  if (
    elapsed < MIN_COMPLETION_MS ||
    elapsed > MAX_FORM_AGE_MS ||
    lead.startedAt > now + MAX_FUTURE_SKEW_MS
  ) {
    return json("Please review the form and submit it again.", 400);
  }

  const payloadRecord = rawPayload as Record<string, unknown>;
  const host = getEmbedHost(payloadRecord.host);
  if (!host) {
    return json("This embed is not configured for a placement partner.", 400);
  }

  const isTest = payloadRecord.isTest === true;

  if (!embedCaptureConfigured(process.env)) {
    if (demoSubmissionsAllowed(process.env)) {
      return json("Demo submission accepted. Configure capture to store leads.");
    }

    return json("Form delivery is temporarily unavailable.", 503);
  }

  const results = calculateLeadValue(lead.metrics);
  const row = buildEmbedLeadRow({ host, lead, results, isTest });

  let storeResult: { stored: boolean; ordinal: number | null; routed: boolean };
  try {
    storeResult = await insertEmbedLead(process.env, row);
  } catch {
    return json("The submission could not be stored. Please try again.", 502);
  }

  if (!storeResult.stored) {
    return json("The submission could not be stored. Please try again.", 502);
  }

  // Best-effort notification. The hub row above is the record; an email
  // failure never fails a submission that is already stored.
  if (emailDeliveryConfigured(process.env)) {
    const leadText = [
        `Form: embed-lead (${host.slug})`,
        `Host: ${host.name}`,
        `Test lead: ${isTest ? "yes" : "no"}`,
        `Name: ${lead.name}`,
        `Email: ${lead.email}`,
        `Company: ${lead.company}`,
        `Phone: ${lead.phone || "Not provided"}`,
        `Website: ${lead.websiteUrl || "Not provided"}`,
        `Niches: ${lead.niches || "Not provided"}`,
        `Source: ${lead.source || "Unknown"}`,
        `Monthly lead number for this host: ${storeResult.ordinal ?? "unknown"}`,
        `Routed to host (25% share): ${storeResult.routed ? "yes" : "no"}`,
        "",
        "Calculator inputs",
        formatNumberRecord(lead.metrics),
        "",
        "Server-calculated results",
        formatNumberRecord(results),
      ].join("\n");

    try {
      await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
          "Idempotency-Key": createSubmissionKey(lead),
        },
        body: JSON.stringify({
          from: process.env.LEAD_FROM_EMAIL,
          to: [process.env.LEAD_TO_EMAIL],
          subject: `Embed lead (${host.slug}) from ${lead.company}`,
          text: leadText,
          reply_to: lead.email,
          tags: [{ name: "form_type", value: "embed" }],
        }),
        signal: AbortSignal.timeout(RESEND_TIMEOUT_MS),
      });
    } catch {
      // Notification is best effort only; the lead is stored.
    }

    // Pinball Partners routing: a routed lead also goes to the host as a
    // full contact record. Best effort, like our own notification: a
    // delivery failure is logged, never surfaced to the visitor, and the
    // lead stays stored and counted either way.
    if (storeResult.routed) {
      const hostEmail = getHostNotificationEmail(host, process.env);
      if (!hostEmail) {
        console.error(
          `Embed lead routing skipped: no notification email for host ${host.slug}.`,
        );
      } else {
        try {
          await fetch("https://api.resend.com/emails", {
            method: "POST",
            headers: {
              Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
              "Content-Type": "application/json",
              "Idempotency-Key": `${createSubmissionKey(lead)}-host`,
            },
            body: JSON.stringify({
              from: process.env.LEAD_FROM_EMAIL,
              to: [hostEmail],
              subject: `Pinball Partners lead for ${host.name} from ${lead.company}`,
              text: [
                `This lead is ${host.name}'s under the Pinball Partners 25% share: lead number ${storeResult.ordinal ?? "unknown"} for this host this month.`,
                "",
                leadText,
              ].join("\n"),
              reply_to: lead.email,
              tags: [{ name: "form_type", value: "embed_host_share" }],
            }),
            signal: AbortSignal.timeout(RESEND_TIMEOUT_MS),
          });
        } catch (error) {
          console.error("Embed lead routing email failed:", error);
        }
      }
    }
  }

  return json("Thanks. Your estimate was sent.");
}
