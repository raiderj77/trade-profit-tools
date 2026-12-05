import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { getSiteUrl } from "@/config/urls";

const SLUG = "markup-vs-margin";
const TITLE =
  "Markup vs Margin: The Contractor Guide to Pricing Jobs at the Margin You Actually Want";
const DESCRIPTION =
  "Markup vs margin, in contractor terms: the two formulas, the full conversion chart, a worked $2,000 job priced both ways, and what the mix-up does to your break-even cost per lead.";
const DEPOSIT_LINK = "https://buy.stripe.com/7sY28q9Afd3O5kZdqu6J20e";

export const metadata: Metadata = {
  title: "Markup vs Margin",
  description: DESCRIPTION,
  alternates: { canonical: `/${SLUG}` },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: "article",
    url: `/${SLUG}`,
    publishedTime: "2026-12-05",
    modifiedTime: "2026-12-05",
    authors: ["Jason Ramirez"],
  },
};

export default function MarkupVsMarginArticlePage() {
  const siteUrl = getSiteUrl();
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: TITLE,
    description: DESCRIPTION,
    author: { "@type": "Person", name: "Jason Ramirez" },
    datePublished: "2026-12-05",
    dateModified: "2026-12-05",
    mainEntityOfPage: `${siteUrl}/${SLUG}`,
    image: `${siteUrl}/images/lead-value-calculator-demo.png`,
  };

  return (
    <>
      <SiteHeader />
      <main id="main-content" className="legal-page">
        <article className="container legal-content article-content">
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
          />
          <p className="eyebrow">For contractors and the agencies who price with them</p>
          <h1>{TITLE}</h1>
          <p className="byline">
            By Jason Ramirez · Published December 5, 2026 · Updated December
            5, 2026
          </p>

          <p>
            <strong>The short answer.</strong> Markup is your profit divided
            by the job&apos;s cost. Margin is the same profit divided by the
            price the customer pays. Because the price is always the bigger
            number, the margin percentage always comes out lower than the
            markup percentage on the same job. A 40 percent markup is a 28.6
            percent margin. Price a job with one while expecting the other and
            you underprice every job you sell, by the same gap, all year.
          </p>
          <p>
            <strong>See what your real margin does to your lead math:</strong>{" "}
            the live demo takes your gross margin as an input and shows what a
            lead is worth: <Link href="/demo">open the live demo</Link>.
          </p>

          <figure className="article-figure">
            <Image
              src="/images/lead-value-calculator-demo.png"
              alt="The lead value calculator demo with example numbers filled in, including the gross margin input"
              width={1280}
              height={1150}
            />
            <figcaption>
              The demo asks for gross margin, not markup. Shops that type in
              their markup number get a lead value that is too high, for the
              reason this whole page explains.
            </figcaption>
          </figure>

          <h2>What markup and margin are, and what they are not</h2>
          <p>
            Markup is a pricing tool. You start from what a job costs you and
            add a percentage on top to reach the price. Margin is a measuring
            tool. You start from the finished price and ask what share of it
            survived as gross profit after the job&apos;s direct costs.
            Neither one is profit after overhead, taxes, or the owner&apos;s
            pay; both are about the job itself, before the business takes its
            cut. And neither one is wrong. The expensive mistake is setting a
            goal in one unit and pricing in the other.
          </p>

          <h2>How the math works</h2>
          <ul>
            <li>
              <strong>Markup:</strong> (price minus cost) divided by cost. On
              a $2,000 job sold for $2,800, markup is $800 divided by $2,000,
              which is 40 percent.
            </li>
            <li>
              <strong>Margin:</strong> (price minus cost) divided by price.
              The same job: $800 divided by $2,800, which is 28.6 percent.
            </li>
            <li>
              <strong>Convert markup to margin:</strong> margin equals markup
              divided by (1 plus markup). A 40 percent markup: 0.40 divided by
              1.40 is 28.6 percent.
            </li>
            <li>
              <strong>Convert margin to markup:</strong> markup equals margin
              divided by (1 minus margin). A 40 percent margin needs 0.40
              divided by 0.60, a 66.7 percent markup.
            </li>
            <li>
              <strong>Price for a target margin:</strong> cost divided by (1
              minus the margin). A $2,000 job at a true 40 percent margin
              prices at $2,000 divided by 0.60, which is $3,333.33.
            </li>
            <li>
              <strong>On the examples below:</strong> the job figures are one
              worked example with the arithmetic shown. The funnel figures in
              the last section were produced by this site&apos;s calculator
              code on the stated inputs, not estimated by hand.
            </li>
          </ul>

          <h2>The conversion chart</h2>
          <p>
            Keep this next to the estimating sheet. The left table is what a
            markup actually leaves you. The right table is the markup you have
            to apply to land on the margin you want.
          </p>
          <div className="article-table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Markup you apply</th>
                  <th>Margin it produces</th>
                  <th>Price on $1,000 of cost</th>
                  <th>Gross profit kept</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>10%</td><td>9.1%</td><td>$1,100</td><td>$100</td></tr>
                <tr><td>15%</td><td>13.0%</td><td>$1,150</td><td>$150</td></tr>
                <tr><td>20%</td><td>16.7%</td><td>$1,200</td><td>$200</td></tr>
                <tr><td>25%</td><td>20.0%</td><td>$1,250</td><td>$250</td></tr>
                <tr><td>30%</td><td>23.1%</td><td>$1,300</td><td>$300</td></tr>
                <tr><td>40%</td><td>28.6%</td><td>$1,400</td><td>$400</td></tr>
                <tr><td>50%</td><td>33.3%</td><td>$1,500</td><td>$500</td></tr>
                <tr><td>60%</td><td>37.5%</td><td>$1,600</td><td>$600</td></tr>
                <tr><td>75%</td><td>42.9%</td><td>$1,750</td><td>$750</td></tr>
                <tr><td>100%</td><td>50.0%</td><td>$2,000</td><td>$1,000</td></tr>
                <tr><td>150%</td><td>60.0%</td><td>$2,500</td><td>$1,500</td></tr>
                <tr><td>200%</td><td>66.7%</td><td>$3,000</td><td>$2,000</td></tr>
              </tbody>
            </table>
          </div>
          <div className="article-table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Margin you want</th>
                  <th>Markup you must apply</th>
                  <th>Price on $1,000 of cost</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>20%</td><td>25.0%</td><td>$1,250</td></tr>
                <tr><td>25%</td><td>33.3%</td><td>$1,333</td></tr>
                <tr><td>30%</td><td>42.9%</td><td>$1,429</td></tr>
                <tr><td>35%</td><td>53.8%</td><td>$1,538</td></tr>
                <tr><td>40%</td><td>66.7%</td><td>$1,667</td></tr>
                <tr><td>45%</td><td>81.8%</td><td>$1,818</td></tr>
                <tr><td>50%</td><td>100.0%</td><td>$2,000</td></tr>
                <tr><td>60%</td><td>150.0%</td><td>$2,500</td></tr>
              </tbody>
            </table>
          </div>

          <h2>One job, priced both ways</h2>
          <p>
            A job costs $2,000 to deliver: labor, materials, permits, the
            works. The owner wants a 40 percent margin, because that is the
            number the plan was built on. He adds 40 percent to the cost and
            quotes $2,800. The job closes, the crew delivers, and the books
            show $800 of gross profit on a $2,800 sale. That is a 28.6 percent
            margin. The shop did not lose money on the job. It made $533.33
            less than the price it meant to charge, because the true 40
            percent margin price was $3,333.33.
          </p>
          <p>
            Now run that gap at volume. Eight jobs a month at that size is
            about $4,267 a month left on the table, roughly $51,200 a year,
            from one wrong denominator. Nothing about the work changes. The
            leads do not get worse and the crew does not get slower. The
            pricing math quietly caps the return before marketing gets a vote.
          </p>

          <h2>When to think in markup, and when to think in margin</h2>
          <ul>
            <li>
              <strong>Markup is best for building a price fast</strong> from a
              cost you trust: a supplier quote, a flat-rate book, a change
              order priced at the truck. Its drawback: the percentage flatters
              you, because it is measured against the smaller number.
            </li>
            <li>
              <strong>Margin is best for setting targets and reading
              results,</strong> because it is the unit your P&amp;L, your
              bank, and your accountant already use. Its drawback: you cannot
              apply it directly to a cost without converting first, which is
              the step that gets skipped.
            </li>
            <li>
              <strong>The working rule:</strong> set the target in margin,
              convert it to the markup your estimators apply, and check closed
              jobs in margin. One unit for the goal, one for the pencil, and
              never let the two share a sentence without saying which is
              which.
            </li>
          </ul>

          <h2>What the mix-up does to your lead buying</h2>
          <p>
            This is where the denominator error stops being an accounting
            nicety. What a lead is worth depends on gross profit per job, and
            gross profit per job is the margin you actually earn, not the
            markup you applied. We ran this site&apos;s lead value calculator
            on one fixed example funnel twice, changing nothing but the margin
            input. The funnel: 100 raw leads (40 web, 60 phone), a 72 percent
            answer rate, 55 percent of workable leads booking appointments, 45
            percent of appointments closing, an $1,800 average job, and $5,000
            of monthly ad spend.
          </p>
          <div className="article-table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Calculator run</th>
                  <th>Gross margin input</th>
                  <th>Monthly gross profit</th>
                  <th>Break-even cost per lead</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Priced at a true 40% margin</td>
                  <td>40%</td>
                  <td>$14,826.24</td>
                  <td>$148.26</td>
                </tr>
                <tr>
                  <td>Priced with a 40% markup, margin typed in as earned</td>
                  <td>28.57%</td>
                  <td>$10,589.64</td>
                  <td>$105.90</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Same leads, same close rates, same $37,065.60 of revenue and 20.59
            jobs closed. The only difference is the margin the pricing really
            delivers, and it moves the most a lead can cost by $42.36. A shop
            that believes its margin is 40 percent will happily pay $140 a
            lead. A shop actually earning 28.57 percent loses money on every
            one of those leads. The full funnel math, including why unanswered
            calls belong in the count, is in our guide to{" "}
            <Link href="/break-even-cost-per-lead">
              break-even cost per lead
            </Link>
            .
          </p>
          <p>
            <strong>Run your own funnel both ways:</strong>{" "}
            <Link href="/demo">open the live demo</Link> and type your markup
            number in as margin, then your real margin. The gap between the
            two break-even lead prices is the size of the mistake.
          </p>

          <h2>How to choose your approach</h2>
          <ul>
            <li>
              <strong>If your prices come from a flat-rate book,</strong>{" "}
              check one page of it against the chart. Flat-rate books are
              built from someone&apos;s margin target; if yours was built
              from a markup habit, the whole book is off by the same gap.
            </li>
            <li>
              <strong>If you estimate from cost on every job,</strong> keep
              estimating in markup, but pin the conversion chart where the
              estimating happens and set the shop target in margin.
            </li>
            <li>
              <strong>If an agency or a lead seller quotes you a price per
              lead,</strong> judge it against break-even cost per lead at your
              real margin, not the margin you meant to charge. That is the
              comparison that decides whether the channel makes money.
            </li>
            <li>
              <strong>If your job costs are guesses,</strong> fix that first.
              Both formulas divide by a cost or a price; a made-up cost makes
              the conversion chart precise-looking nonsense.
            </li>
          </ul>

          <h2>The obvious objection: we have always charged 40 percent and we are profitable</h2>
          <p>
            Profitable and underpriced are fully compatible. A shop can make
            money at a 28.6 percent margin while believing it runs at 40, and
            feel the difference only as a ceiling it cannot explain: the
            marketing that should pencil out does not, the second truck stays
            a year away, the owner&apos;s pay lags the hours. The chart above
            is the whole diagnosis. If the shop is genuinely hitting its
            target margin on closed jobs, the objection stands and there is
            nothing to fix. Check three closed jobs, price against cost, and
            the numbers will tell you which shop you run. The teardown of how
            this same leak shows up on contractor landing pages is in our{" "}
            <Link href="/lead-value-calculator-teardown">
              lead value calculator teardown
            </Link>
            .
          </p>

          <h2>FAQ</h2>
          <h3>What is the difference between markup and margin?</h3>
          <p>
            Markup divides gross profit by the job&apos;s cost; margin divides
            the same gross profit by the selling price. Same dollars, different
            denominator, so markup always reads higher. A $2,000 job sold for
            $2,800 is a 40 percent markup and a 28.6 percent margin.
          </p>
          <h3>Is a 40 percent markup the same as a 40 percent margin?</h3>
          <p>
            No. A 40 percent markup produces a 28.6 percent margin, because the
            profit is measured against the larger selling price. To earn a
            true 40 percent margin you must apply a 66.7 percent markup.
          </p>
          <h3>What markup do I need for a 40 percent margin?</h3>
          <p>
            66.7 percent. The formula is margin divided by (1 minus margin):
            0.40 divided by 0.60. On $1,000 of cost, that is a $1,667 price
            and $667 of gross profit, which is 40 percent of the price.
          </p>
          <h3>Can margin go over 100 percent?</h3>
          <p>
            No. Margin is a share of the price, so it tops out below 100
            percent. Markup can go over 100 percent, because it is measured
            against cost; a 200 percent markup is a 66.7 percent margin.
          </p>
          <h3>Which one should a contractor use?</h3>
          <p>
            Both, for different jobs. Set targets and judge results in margin,
            because that is what your books report. Build prices in markup if
            that is how your estimators think, after converting the target
            with the chart. The failure mode is using one number for both.
          </p>
          <h3>How does markup vs margin change what a lead is worth?</h3>
          <p>
            Lead value is gross profit per job times close rate, so it runs on
            your real margin. On this site&apos;s calculator, the same funnel
            breaks even at $148.26 a lead at a true 40 percent margin and at
            $105.90 at the 28.57 percent margin a 40 percent markup leaves.
            Price the jobs wrong and you will overpay for leads with
            confidence.
          </p>

          <h2>Put the real margin on your own page</h2>
          <p>
            The calculator behind this article asks for job cost, price, and
            close rate as separate inputs, so the markup and margin confusion
            cannot hide inside it. The white-label install puts that calculator
            on your site, under your brand, for $1,000 total: $250 to start,
            $750 after install, no monthly fee, delivered in 5 business days.
            If your shop has been pricing on markup and wondering where the
            profit went, this is the page that shows your customers, and you,
            the real number.
          </p>
          <p>
            <a className="button button-primary" href={DEPOSIT_LINK}>
              Start with the $250 deposit
            </a>
          </p>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
