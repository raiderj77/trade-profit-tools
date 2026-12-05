// Placement embed support: host allowlist, hub capture, and lead rows.
//
// The embed program places this calculator on partner sites. Leads captured
// through an embed are stored in the YFD hub database (the same destination
// pattern the SCC Water Damage Help form uses: a dedicated table, row level
// security on, an anon insert-only policy, and a capture endpoint plus anon
// key held in environment variables). This module is the single source of
// truth for which hosts may embed the calculator; next.config.ts mirrors the
// framing origins for the embed route and must be kept in sync with it.

const EMBED_HOSTS = [
  {
    slug: "yfd",
    name: "Your Friendly Developer",
    origins: [
      "https://yourfriendlydeveloper.com",
      "https://www.yourfriendlydeveloper.com",
    ],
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
  const response = await fetchImpl(environment.EMBED_CAPTURE_ENDPOINT, {
    method: "POST",
    headers: {
      apikey: environment.EMBED_CAPTURE_KEY,
      Authorization: `Bearer ${environment.EMBED_CAPTURE_KEY}`,
      "Content-Type": "application/json",
      Prefer: "return=minimal",
    },
    body: JSON.stringify(row),
    signal: AbortSignal.timeout(10_000),
  });

  return response.ok;
}

export {
  EMBED_HOSTS,
  buildEmbedLeadRow,
  embedCaptureConfigured,
  embedFormsEnabled,
  embedFrameAncestors,
  getEmbedHost,
  insertEmbedLead,
};
