import type { Metadata } from "next";

import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { siteConfig } from "@/config/site";
import { formatCurrency } from "@/lib/format";

export const metadata: Metadata = {
  title: "Terms",
  description: `Terms for the ${siteConfig.product.shortName} and its install offer.`,
};

export default function TermsPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" className="legal-page">
        <article className="container legal-content">
          <p className="eyebrow">Terms</p>
          <h1>Terms for this calculator and the install offer</h1>
          <p>
            These terms govern use of this website and describe the install
            offer shown on it. If you buy the install package, the written
            proposal or agreement for your project controls if it differs
            from this page.
          </p>

          <h2>The calculator is free to use</h2>
          <p>
            The public calculator demo on this site is free to use. You do
            not need an account, and using the demo does not create a
            customer relationship or start any project work.
          </p>

          <h2>Estimates only, not financial advice</h2>
          <p>
            Calculator results are planning estimates based on the numbers
            you enter. They do not guarantee revenue, profit, lead quality,
            or advertising performance, and they are not financial, tax, or
            business advice. Decisions you make from an estimate are your
            own.
          </p>

          <h2>The install offer</h2>
          <p>
            The install package is a fixed custom build priced at{" "}
            {formatCurrency(siteConfig.offer.totalPrice)} total: a{" "}
            {formatCurrency(siteConfig.offer.deposit)} deposit to begin, and
            the remaining{" "}
            {formatCurrency(
              siteConfig.offer.totalPrice - siteConfig.offer.deposit,
            )}{" "}
            balance due after installation and the included revision. The
            package includes agency branding and copy, the lead-value and
            missed-call calculator, contractor lead capture, email delivery
            to your team, a standalone page or iframe embed, source code,
            and one revision. It is a one-time build with no monthly
            platform fee.
          </p>

          <h2>Deposit and start of work</h2>
          <p>
            Custom work starts only after the deposit is received. No
            deposit means no custom work begins. The scope of your build is
            agreed in writing before work starts, so both sides know what
            is included before the deposit is applied to the project.
          </p>

          <h2>Deposit refunds and cancellation</h2>
          <p>
            The {formatCurrency(siteConfig.offer.deposit)} deposit is
            fully refundable at any time before work on your install
            begins. Just ask, and it comes back in full.
          </p>
          <p>
            Once work on your install begins, the deposit is
            non-refundable. It reserves your build slot and covers the
            initial work.
          </p>
          <p>
            The remaining{" "}
            {formatCurrency(
              siteConfig.offer.totalPrice - siteConfig.offer.deposit,
            )}{" "}
            balance is due only when your calculator is delivered and
            live. If delivery never happens, no balance is owed. If you
            cancel after work has begun, the deposit is kept and no
            balance is owed.
          </p>

          <h2>Written agreement controls</h2>
          <p>
            Prices and package details on this site are summaries. Your
            written proposal or agreement states the final scope,
            deliverables, timing, and payment terms for your project, and
            it controls over this page if the two differ.
          </p>

          <h2>Availability and changes</h2>
          <p>
            This site and the demo are provided on an as-available basis.
            Content, package details, and availability may change.
            Reasonable care is used to keep published information accurate,
            but uninterrupted access is not guaranteed.
          </p>

          {siteConfig.business.contactEmail ? (
            <>
              <h2>Contact</h2>
              <p>
                Send questions about these terms to{" "}
                <a href={`mailto:${siteConfig.business.contactEmail}`}>
                  {siteConfig.business.contactEmail}
                </a>
                .
              </p>
            </>
          ) : null}
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
