import type { Metadata } from "next";
import Link from "next/link";

import { LeadValueCalculator } from "@/components/LeadValueCalculator";
import { siteConfig } from "@/config/site";
import { embedFormsEnabled, getEmbedHost } from "@/lib/embed-capture.mjs";

export const metadata: Metadata = {
  title: "Lead value calculator (embedded)",
  robots: { index: false, follow: false },
};

interface EmbedLeadValuePageProps {
  searchParams: Promise<{ host?: string; test?: string }>;
}

export default async function EmbedLeadValuePage({
  searchParams,
}: EmbedLeadValuePageProps) {
  const params = await searchParams;
  const host = getEmbedHost(params.host);
  const isTest = params.test === "1";

  if (!host) {
    return (
      <main id="main-content" className="embed-page">
        <header className="embed-header">
          <div>
            <p className="eyebrow">Placement embed</p>
            <h1>{siteConfig.product.name}</h1>
            <p className="embed-disclosure">
              This embed is not configured for a placement partner. If you
              would like this calculator on your site, contact{" "}
              {siteConfig.business.name} through the{" "}
              <Link href="/" target="_blank" rel="noreferrer">
                calculator home page
              </Link>
              .
            </p>
          </div>
        </header>
      </main>
    );
  }

  const formsEnabled = embedFormsEnabled(process.env);

  return (
    <main id="main-content" className="embed-page">
      <header className="embed-header">
        <div>
          <p className="eyebrow">Placed by {host.name}</p>
          <h1>{siteConfig.product.name}</h1>
          <p className="embed-disclosure">
            This calculator is provided by {siteConfig.business.name} and
            placed here by {host.name}. Submissions go to{" "}
            {siteConfig.business.name} and are shared with {host.name} under
            the placement agreement.{" "}
            <Link href="/privacy" target="_blank" rel="noreferrer">
              Privacy details
            </Link>
          </p>
        </div>
      </header>
      <LeadValueCalculator
        formsEnabled={formsEnabled}
        embedHostSlug={host.slug}
        embedTest={isTest}
      />
    </main>
  );
}
