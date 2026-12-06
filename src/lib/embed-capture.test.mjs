import assert from "node:assert/strict";
import { describe, it } from "node:test";

import {
  buildEmbedLeadRow,
  embedCaptureConfigured,
  embedFormsEnabled,
  embedFrameAncestors,
  embedRoutingEndpoint,
  getEmbedHost,
  getHostNotificationEmail,
  insertEmbedLead,
  isRoutedOrdinal,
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

  it("carries no dedicated notification email for the yfd self-host", () => {
    assert.equal(getEmbedHost("yfd")?.notificationEmail, null);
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

describe("isRoutedOrdinal", () => {
  it("routes the first lead of a month (ordinal 1)", () => {
    // The monthly count restarts at 1 each calendar month, so the first
    // lead of a new month is always a host lead.
    assert.equal(isRoutedOrdinal(1), true);
  });

  it("does not route ordinals 2 through 4", () => {
    assert.equal(isRoutedOrdinal(2), false);
    assert.equal(isRoutedOrdinal(3), false);
    assert.equal(isRoutedOrdinal(4), false);
  });

  it("routes every fourth lead after the first (5, 9, 13)", () => {
    assert.equal(isRoutedOrdinal(5), true);
    assert.equal(isRoutedOrdinal(9), true);
    assert.equal(isRoutedOrdinal(13), true);
    assert.equal(isRoutedOrdinal(6), false);
    assert.equal(isRoutedOrdinal(8), false);
  });

  it("rejects non-ordinals", () => {
    assert.equal(isRoutedOrdinal(0), false);
    assert.equal(isRoutedOrdinal(-3), false);
    assert.equal(isRoutedOrdinal(1.5), false);
    assert.equal(isRoutedOrdinal(null), false);
    assert.equal(isRoutedOrdinal(undefined), false);
    assert.equal(isRoutedOrdinal("1"), false);
  });
});

describe("getHostNotificationEmail", () => {
  it("prefers the host's own configured address", () => {
    const host = {
      slug: "partner",
      name: "Partner",
      origins: [],
      notificationEmail: "leads@partner.example",
    };
    assert.equal(
      getHostNotificationEmail(host, { LEAD_TO_EMAIL: "us@example.com" }),
      "leads@partner.example",
    );
  });

  it("falls back to the standard lead destination when the host has none", () => {
    assert.equal(
      getHostNotificationEmail(getEmbedHost("yfd"), {
        LEAD_TO_EMAIL: "us@example.com",
      }),
      "us@example.com",
    );
  });

  it("returns null when neither is available", () => {
    assert.equal(getHostNotificationEmail(getEmbedHost("yfd"), {}), null);
    assert.equal(
      getHostNotificationEmail(null, { LEAD_TO_EMAIL: "us@example.com" }),
      null,
    );
  });
});

describe("embedRoutingEndpoint", () => {
  it("derives the insert_embed_lead RPC URL from the table endpoint", () => {
    assert.equal(
      embedRoutingEndpoint("https://hub.example/rest/v1/embed_leads"),
      "https://hub.example/rest/v1/rpc/insert_embed_lead",
    );
    assert.equal(
      embedRoutingEndpoint("https://hub.example/rest/v1/embed_leads/"),
      "https://hub.example/rest/v1/rpc/insert_embed_lead",
    );
  });

  it("returns null for an unexpected endpoint shape", () => {
    assert.equal(embedRoutingEndpoint("https://hub.example/other"), null);
    assert.equal(embedRoutingEndpoint(undefined), null);
  });
});

describe("insertEmbedLead", () => {
  const environment = {
    EMBED_CAPTURE_ENDPOINT: "https://hub.example/rest/v1/embed_leads",
    EMBED_CAPTURE_KEY: "anon-key",
  };

  it("stores through the routing RPC and returns the ordinal and routed flag", async () => {
    const calls = [];
    const fakeFetch = async (url, options) => {
      calls.push({ url, options });
      return {
        ok: true,
        json: async () => [
          { lead_id: 7, monthly_ordinal: 5, routed_to_host: true },
        ],
      };
    };

    const result = await insertEmbedLead(
      environment,
      { host_slug: "yfd" },
      fakeFetch,
    );

    assert.deepEqual(result, { stored: true, ordinal: 5, routed: true });
    assert.equal(calls.length, 1);
    assert.equal(
      calls[0].url,
      "https://hub.example/rest/v1/rpc/insert_embed_lead",
    );
    assert.equal(calls[0].options.method, "POST");
    assert.equal(calls[0].options.headers.apikey, "anon-key");
    assert.equal(
      calls[0].options.headers.Authorization,
      "Bearer " + "anon" + "-key",
    );
    assert.deepEqual(JSON.parse(calls[0].options.body), {
      row_data: { host_slug: "yfd" },
    });
  });

  it("reports not stored when the endpoint rejects the call", async () => {
    const fakeFetch = async () => ({ ok: false });
    const result = await insertEmbedLead(
      environment,
      { host_slug: "yfd" },
      fakeFetch,
    );
    assert.deepEqual(result, { stored: false, ordinal: null, routed: false });
  });

  it("reports not stored when the request itself fails", async () => {
    const fakeFetch = async () => {
      throw new Error("network down");
    };
    const result = await insertEmbedLead(
      environment,
      { host_slug: "yfd" },
      fakeFetch,
    );
    assert.deepEqual(result, { stored: false, ordinal: null, routed: false });
  });

  it("keeps a stored lead stored when the response body cannot be read", async () => {
    const fakeFetch = async () => ({
      ok: true,
      json: async () => {
        throw new Error("bad body");
      },
    });
    const result = await insertEmbedLead(
      environment,
      { host_slug: "yfd" },
      fakeFetch,
    );
    assert.deepEqual(result, { stored: true, ordinal: null, routed: false });
  });

  it("does not call the endpoint when its shape is unexpected", async () => {
    let called = false;
    const fakeFetch = async () => {
      called = true;
      return { ok: true, json: async () => [] };
    };
    const result = await insertEmbedLead(
      { EMBED_CAPTURE_ENDPOINT: "https://hub.example/other", EMBED_CAPTURE_KEY: "k" },
      { host_slug: "yfd" },
      fakeFetch,
    );
    assert.equal(called, false);
    assert.deepEqual(result, { stored: false, ordinal: null, routed: false });
  });
});
