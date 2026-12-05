import assert from "node:assert/strict";
import { describe, it } from "node:test";

import {
  buildEmbedLeadRow,
  embedCaptureConfigured,
  embedFormsEnabled,
  embedFrameAncestors,
  getEmbedHost,
  insertEmbedLead,
} from "./embed-capture.mjs";

const sampleLead = {
  name: "Test Person",
  email: "test@example.com",
  company: "Test Co",
  phone: "",
  websiteUrl: "",
  niches: "",
  source: "/embed/lead-value",
  consent: true,
  metrics: { websiteLeads: 10 },
};

describe("getEmbedHost", () => {
  it("returns the allowlisted host for a known slug", () => {
    const host = getEmbedHost("yfd");
    assert.equal(host?.slug, "yfd");
    assert.equal(host?.name, "Your Friendly Developer");
  });

  it("normalizes case and surrounding whitespace", () => {
    assert.equal(getEmbedHost("  YFD ")?.slug, "yfd");
  });

  it("rejects unknown, empty, and non-string slugs", () => {
    assert.equal(getEmbedHost("unknown-host"), null);
    assert.equal(getEmbedHost(""), null);
    assert.equal(getEmbedHost(undefined), null);
    assert.equal(getEmbedHost(42), null);
  });
});

describe("embedFrameAncestors", () => {
  it("includes self and every allowlisted host origin", () => {
    const value = embedFrameAncestors();
    assert.match(value, /'self'/);
    assert.match(value, /https:\/\/yourfriendlydeveloper\.com/);
    assert.match(value, /https:\/\/www\.yourfriendlydeveloper\.com/);
  });
});

describe("embedCaptureConfigured", () => {
  it("requires both the endpoint and the key", () => {
    assert.equal(embedCaptureConfigured({}), false);
    assert.equal(
      embedCaptureConfigured({ EMBED_CAPTURE_ENDPOINT: "https://x" }),
      false,
    );
    assert.equal(
      embedCaptureConfigured({
        EMBED_CAPTURE_ENDPOINT: "https://x",
        EMBED_CAPTURE_KEY: "key",
      }),
      true,
    );
  });
});

describe("embedFormsEnabled", () => {
  it("is on when capture is configured", () => {
    assert.equal(
      embedFormsEnabled({
        NODE_ENV: "production",
        EMBED_CAPTURE_ENDPOINT: "https://x",
        EMBED_CAPTURE_KEY: "key",
      }),
      true,
    );
  });

  it("stays off in production without capture configuration", () => {
    assert.equal(embedFormsEnabled({ NODE_ENV: "production" }), false);
  });

  it("allows demo submissions outside production only", () => {
    assert.equal(
      embedFormsEnabled({
        NODE_ENV: "development",
        ALLOW_DEMO_SUBMISSIONS: "true",
      }),
      true,
    );
    assert.equal(
      embedFormsEnabled({
        NODE_ENV: "production",
        ALLOW_DEMO_SUBMISSIONS: "true",
      }),
      false,
    );
  });
});

describe("buildEmbedLeadRow", () => {
  it("maps a validated lead into the hub table shape with attribution", () => {
    const host = getEmbedHost("yfd");
    const row = buildEmbedLeadRow({
      host,
      lead: sampleLead,
      results: { estimatedRevenue: 1000 },
      isTest: true,
    });

    assert.equal(row.host_slug, "yfd");
    assert.equal(row.source, "embed:yfd");
    assert.equal(row.is_test, true);
    assert.equal(row.consent, true);
    assert.equal(row.phone, null);
    assert.equal(row.website_url, null);
    assert.deepEqual(row.metrics, { websiteLeads: 10 });
    assert.deepEqual(row.results, { estimatedRevenue: 1000 });
  });

  it("defaults is_test to false", () => {
    const host = getEmbedHost("yfd");
    const row = buildEmbedLeadRow({ host, lead: sampleLead, results: {} });
    assert.equal(row.is_test, false);
  });
});

describe("insertEmbedLead", () => {
  it("posts the row to the capture endpoint with the anon key headers", async () => {
    const calls = [];
    const fakeFetch = async (url, options) => {
      calls.push({ url, options });
      return { ok: true };
    };

    const ok = await insertEmbedLead(
      {
        EMBED_CAPTURE_ENDPOINT: "https://hub.example/rest/v1/embed_leads",
        EMBED_CAPTURE_KEY: "anon-key",
      },
      { host_slug: "yfd" },
      fakeFetch,
    );

    assert.equal(ok, true);
    assert.equal(calls.length, 1);
    assert.equal(calls[0].url, "https://hub.example/rest/v1/embed_leads");
    assert.equal(calls[0].options.method, "POST");
    assert.equal(calls[0].options.headers.apikey, "anon-key");
    assert.equal(
      calls[0].options.headers.Authorization,
      "Bearer anon-key",
    );
    assert.deepEqual(JSON.parse(calls[0].options.body), { host_slug: "yfd" });
  });

  it("reports failure when the endpoint does not accept the row", async () => {
    const fakeFetch = async () => ({ ok: false });
    const ok = await insertEmbedLead(
      { EMBED_CAPTURE_ENDPOINT: "https://x", EMBED_CAPTURE_KEY: "k" },
      {},
      fakeFetch,
    );
    assert.equal(ok, false);
  });
});
