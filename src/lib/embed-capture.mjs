// Placement embed support: host allowlist, hub capture, and lead rows.
//
// The embed program places this calculator on partner sites. Leads captured
// through an embed are stored in the YFD hub database (the same destination
// pattern the SCC Water Damage Help form uses: a dedicated table, row level
// security on, an anon insert-only policy, and a capture endpoint plus anon
// key held in environment variables). This module is the single source of
// truth for which hosts may embed the calculator; next.config.ts mirrors the
// framing origins for the embed route and must be kept in sync with it.
//
// Lead routing (Pinball Partners share, decided 2026-12-05): the host
// receives 25% of the leads its embed generates, counted per calendar month
// (America/Los_Angeles) per host. The monthly ordinals 1, 5, 9, ... (every
// 4th lead counting from 1, so the first lead each month goes to the host)
// are the host's. The ordinal is assigned inside the hub by the
// insert_embed_lead database function at store time, because the anon key
// is insert-only and cannot count rows; the function returns the ordinal
// and the routed flag, and the stored row carries both as the audit trail.

const EMBED_HOSTS = [
  {
    slug: "yfd",
    name: "Your Friendly Developer",
    origins: [
      "https://yourfriendlydeveloper.com",
      "https://www.yourfriendlydeveloper.com",
    ],
    // Our own self-host has no separate inbox: routed leads fall back to
    // the standard lead notification destination (LEAD_TO_EMAIL), the same
    // address our own embed notifications already use. An outside host is
    // not launchable for share purposes until its own address is set here.
    notificationEmail: null,
  },
];

function getEmbedHost(value) {
  if (typeof value !== "string") {
    return null;
  }

  const slug = value.trim().toLowerCase();
  if (!slug || slug.length > 40) {
    return null;
  }

  return EMBED_HOSTS.find((host) => host.slug === slug) ?? null;
}

function embedFrameAncestors() {
  const origins = new Set();
  for (const host of EMBED_HOSTS) {
    for (const origin of host.origins) {
      origins.add(origin);
    }
  }

  return ["'self'", ...origins].join(" ");
}

function embedCaptureConfigured(environment) {
  return Boolean(
    environment.EMBED_CAPTURE_ENDPOINT && environment.EMBED_CAPTURE_KEY,
  );
}

function embedFormsEnabled(environment) {
  return (
    embedCaptureConfigured(environment) ||
    (environment.NODE_ENV !== "production" &&
      environment.ALLOW_DEMO_SUBMISSIONS === "true")
  );
}

function isRoutedOrdinal(ordinal) {
  return Number.isInteger(ordinal) && ordinal >= 1 && ordinal % 4 === 1;
}

function getHostNotificationEmail(host, environment) {
  if (!host) {
    return null;
  }

  if (
    typeof host.notificationEmail === "string" &&
    host.notificationEmail.trim()
  ) {
    return host.notificationEmail.trim();
  }

  return environment.LEAD_TO_EMAIL || null;
}

function embedRoutingEndpoint(endpoint) {
  if (typeof endpoint !== "string") {
    return null;
  }

  const trimmed = endpoint.replace(/\/+$/, "");
  if (!trimmed.endsWith("/embed_leads")) {
    return null;
  }

  return `${trimmed.slice(0, -"/embed_leads".length)}/rpc/insert_embed_lead`;
}

function buildEmbedLeadRow({ host, lead, results, isTest }) {
  return {
    host_slug: host.slug,
    name: lead.name,
    email: lead.email,
    company: lead.company,
    phone: lead.phone || null,
    website_url: lead.websiteUrl || null,
    niches: lead.niches || null,
    metrics: lead.metrics,
    results,
    consent: lead.consent,
    is_test: isTest === true,
    source: `embed:${host.slug}`,
  };
}

async function insertEmbedLead(environment, row, fetchImpl = fetch) {
  const rpcUrl = embedRoutingEndpoint(environment.EMBED_CAPTURE_ENDPOINT);
  if (!rpcUrl) {
    return { stored: false, ordinal: null, routed: false };
  }

  let response;
  try {
    response = await fetchImpl(rpcUrl, {
      method: "POST",
      headers: {
        apikey: environment.EMBED_CAPTURE_KEY,
        Authorization: `Bearer ${environment.EMBED_CAPTURE_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ row_data: row }),
      signal: AbortSignal.timeout(10_000),
    });
  } catch {
    return { stored: false, ordinal: null, routed: false };
  }

  if (!response.ok) {
    return { stored: false, ordinal: null, routed: false };
  }

  // The row is stored at this point. Reading the ordinal back is best
  // effort: an unparseable response must not turn a stored lead into a
  // failed submission.
  let ordinal = null;
  let routed = false;
  try {
    const payload = await response.json();
    const record = Array.isArray(payload) ? payload[0] : payload;
    if (record && Number.isInteger(record.monthly_ordinal)) {
      ordinal = record.monthly_ordinal;
      routed = record.routed_to_host === true;
    }
  } catch {
    // Stored; ordinal unknown to this process, the hub row carries it.
  }

  return { stored: true, ordinal, routed };
}

export {
  EMBED_HOSTS,
  buildEmbedLeadRow,
  embedCaptureConfigured,
  embedFormsEnabled,
  embedFrameAncestors,
  embedRoutingEndpoint,
  getEmbedHost,
  getHostNotificationEmail,
  insertEmbedLead,
  isRoutedOrdinal,
};
