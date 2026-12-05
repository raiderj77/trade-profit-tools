import type { Metadata } from "next";
import Link from "next/link";

import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { getSiteUrl } from "@/config/urls";

const SLUG = "how-much-should-a-plumber-charge-per-hour";
const TITLE =
  "How Much Should a Plumber Charge Per Hour? Build the Rate From Your Own Costs";
const DESCRIPTION =
  "How much should a plumber charge per hour is a cost question, not a market survey. A full worked build: burdened labor, billable hours, overhead per hour, and the markup trap that costs about $9,060 per tech per year.";
const DEPOSIT_LINK = "https://buy.stripe.com/7sY28q9Afd3O5kZdqu6J20e";

export const metadata: Metadata = {
  title: "How Much Should a Plumber Charge Per Hour?",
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

export default function PlumberHourlyRateArticlePage() {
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
          <p className="eyebrow">For plumbing shop owners setting their own rate</p>
          <h1>{TITLE}</h1>
          <p className="byline">
            By Jason Ramirez · Published December 5, 2026 · Updated December
            5, 2026
          </p>

          <p>
            <strong>The short answer.</strong> Charge the rate your own cost
            stack requires, not the rate a price guide prints. Build it in
            four steps: take the tech&apos;s wage, add labor burden, divide
            your overhead by the hours you can actually bill, then price the
            total at the margin you intend to earn. On the worked stack below,
            a $36-an-hour tech costs the shop $95.00 for every billable hour
            before profit. Priced at a true 25 percent margin, the rate is
            $126.67 an hour. Priced with a 25 percent markup by mistake, it is
            $118.75, and the difference quietly costs about $9,060 per tech
            per year.
          </p>
          <p>
            <strong>Your rate sets your average job value,</strong> and job
            value is what makes your leads worth paying for. See the second
            half of that math in the live demo:{" "}
            <Link href="/demo">open the live demo</Link>.
          </p>

          <h2>What an hourly rate is, and what it is not</h2>
          <p>
            An hourly labor rate is the price of one billable hour: an hour a
            customer pays for. It is not the tech&apos;s wage, which is the
            price of one paid hour, and a tech is paid for many hours nobody
            can bill: drive time, parts runs, callbacks, training, slow
            mornings. It is also not the number consumer price guides print.
            Those guides answer a homeowner&apos;s question, what will this
            cost me, using other shops&apos; prices in other markets. Your
            question is the opposite one: what must this hour sell for so the
            shop keeps the margin it planned on. Only your cost stack can
            answer that.
          </p>

          <h2>How the rate build works</h2>
          <ul>
            <li>
              <strong>Burdened labor:</strong> the wage plus labor burden,
              meaning payroll taxes, workers compensation, and benefits. The
              example uses a 25 percent burden, stated as an assumption to
              replace with your real figure.
            </li>
            <li>
              <strong>Billable hours:</strong> paid hours times the share that
              lands on a customer invoice. A full year is 2,080 paid hours.
              The example bills 55 percent of them, which is 1,144 billable
              hours.
            </li>
            <li>
              <strong>Overhead per billable hour:</strong> a year of shop
              overhead for that tech (truck, fuel, insurance, software, office
              share, marketing) divided by billable hours. The example uses
              $57,200 a year, which is $50.00 per billable hour.
            </li>
            <li>
              <strong>Price at a target margin:</strong> total cost per
              billable hour divided by (1 minus the target margin). Margin,
              not markup; the difference is its own section below and its own
              guide in our article on{" "}
              <Link href="/markup-vs-margin">markup vs margin</Link>.
            </li>
            <li>
              <strong>On the example below:</strong> every figure is one
              stated example stack with the arithmetic shown. Your wage,
              burden, and overhead will differ; the method will not.
            </li>
          </ul>

          <h2>The worked build, step by step</h2>
          <div className="article-table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Step</th>
                  <th>Figure</th>
                  <th>How it is derived</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Tech wage</td>
                  <td>$36.00 per paid hour</td>
                  <td>The example&apos;s stated wage</td>
                </tr>
                <tr>
                  <td>Labor burden at 25%</td>
                  <td>$9.00</td>
                  <td>$36.00 times 0.25</td>
                </tr>
                <tr>
                  <td>Burdened labor cost</td>
                  <td>$45.00 per paid hour</td>
                  <td>$36.00 plus $9.00</td>
                </tr>
                <tr>
                  <td>Billable hours per year</td>
                  <td>1,144</td>
                  <td>2,080 paid hours times 55% billable</td>
                </tr>
                <tr>
                  <td>Overhead per billable hour</td>
                  <td>$50.00</td>
                  <td>$57,200 a year divided by 1,144 hours</td>
                </tr>
                <tr>
                  <td>Total cost per billable hour</td>
                  <td>$95.00</td>
                  <td>$45.00 plus $50.00</td>
                </tr>
                <tr>
                  <td>Rate at a true 25% margin</td>
                  <td>$126.67</td>
                  <td>$95.00 divided by 0.75</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Read the middle rows again, because they are the ones shops skip.
            The wage is $36, but the hour costs $95 by the time burden and
            overhead land on the hours that can actually be billed. A shop
            that sets its rate by glancing at the wage, or at what the shop
            across town charges, is pricing against a third of its real cost.
          </p>

          <h2>The markup trap, priced out</h2>
          <p>
            Say the owner wants a 25 percent margin on labor and reaches for
            the familiar move: add 25 percent to the cost. $95.00 times 1.25
            is $118.75. That is a 25 percent markup, and the margin it
            actually produces is $23.75 divided by $118.75, which is 20
            percent. The rate that earns the intended 25 percent margin is
            $126.67. The gap is $7.92 an hour. Across 1,144 billable hours,
            that is about $9,060 per tech per year that the plan counted on
            and the rate never collected, with no bad job, no lost customer,
            and no one to blame but a denominator. Two techs run the same
            wrong math and the leak is the price of a service truck. The full
            conversion chart lives in our{" "}
            <Link href="/markup-vs-margin">markup vs margin</Link> guide.
          </p>
          <div className="article-table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Rate charged on the $95.00 cost stack</th>
                  <th>Gross profit per billable hour</th>
                  <th>Gross margin on labor</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>$95.00</td><td>$0.00</td><td>0%</td></tr>
                <tr><td>$110.00</td><td>$15.00</td><td>13.6%</td></tr>
                <tr><td>$118.75 (the 25% markup mistake)</td><td>$23.75</td><td>20.0%</td></tr>
                <tr><td>$126.67 (a true 25% margin)</td><td>$31.67</td><td>25.0%</td></tr>
                <tr><td>$135.71 (a true 30% margin)</td><td>$40.71</td><td>30.0%</td></tr>
              </tbody>
            </table>
          </div>

          <h2>Three ways shops set the rate, side by side</h2>
          <div className="article-table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Method</th>
                  <th>Based on</th>
                  <th>What it ignores</th>
                  <th>Best for / not for</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Copy a published range or a competitor</td>
                  <td>Other shops&apos; prices, often quoted for homeowners</td>
                  <td>Your wage, your burden, your overhead, your billable share</td>
                  <td>
                    Best for a rough sanity check that you are not wildly out
                    of market. Not for setting the rate itself.
                  </td>
                </tr>
                <tr>
                  <td>Flat-rate book</td>
                  <td>A priced task list, usually built from a time standard
                  and a target rate</td>
                  <td>Whether the rate inside the book was ever built from
                  your costs</td>
                  <td>
                    Best for repeatable repairs customers can approve on the
                    spot. Not for open-ended diagnosis, and not safe until
                    someone checks the rate the book is built on.
                  </td>
                </tr>
                <tr>
                  <td>Cost-built hourly rate (this page)</td>
                  <td>Your burdened labor plus your overhead per billable
                  hour, priced at a target margin</td>
                  <td>Nothing in the cost stack; it still cannot tell you
                  what your market will bear</td>
                  <td>
                    Best for knowing your floor and for pricing time-and-material
                    work honestly. Not a promise that every customer will pay
                    it; see the objection below.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2>How to choose</h2>
          <ul>
            <li>
              <strong>If you are a one-truck shop doing service and
              repair,</strong> build the rate from your stack once a year and
              again every time wages or insurance move. Your overhead per hour
              is the number most likely to surprise you.
            </li>
            <li>
              <strong>If most of your work is repeatable repairs,</strong>{" "}
              price them flat, but build the flat prices from the cost-built
              rate and the real time each task takes. Flat rate hides the hour
              from the customer, not from the math.
            </li>
            <li>
              <strong>If your work is diagnostic and open-ended,</strong>{" "}
              hourly is the honest structure, with a stated diagnostic fee and
              a not-to-exceed number the customer approves.
            </li>
            <li>
              <strong>Materials are a separate line.</strong> Parts carry
              their own markup, and mixing a parts markup into the labor rate
              muddies both. The conversion discipline is the same; the{" "}
              <Link href="/markup-vs-margin">markup vs margin</Link> chart
              applies to the parts counter too.
            </li>
          </ul>

          <h2>The obvious objection: customers will not pay $126 an hour</h2>
          <p>
            Some will not, and the build does not claim otherwise. What the
            build tells you is which of your numbers has to move if the market
            in your town caps the rate lower: raise the billable share (tighter
            scheduling, fewer windshield hours), cut overhead per hour, change
            the job mix toward work that carries the rate, or accept a thinner
            margin on purpose and in writing. What does not work is charging
            $95 for a $95 cost stack and calling the difference a marketing
            problem. On most repairs the customer is buying the job price
            anyway, not the hour; the hour is how you make sure the job price
            was built on ground that holds.
          </p>
          <p>
            <strong>Once the rate is set, the funnel question follows:</strong>{" "}
            at your average job value and margin, what can a lead cost before
            it loses money? That is{" "}
            <Link href="/break-even-cost-per-lead">
              break-even cost per lead
            </Link>
            , and the demo runs it: <Link href="/demo">open the live demo</Link>.
          </p>

          <h2>FAQ</h2>
          <h3>How many billable hours does a plumber actually have in a year?</h3>
          <p>
            A paid year is 2,080 hours. The billable share is what is left
            after drive time, parts runs, callbacks, paperwork, and slow
            periods, and for many service shops it lands near half. The worked
            build uses 55 percent, which is 1,144 billable hours; measure your
            own from two or three real months of invoices against payroll.
          </p>
          <h3>What is labor burden, in plain terms?</h3>
          <p>
            Everything the wage obliges you to pay on top of the wage: payroll
            taxes, workers compensation, and benefits. In the worked build it
            is 25 percent, turning a $36.00 wage into $45.00 of labor cost.
            Your burden rate is knowable to the dollar from your payroll
            reports; use that figure, not this example&apos;s.
          </p>
          <h3>Should the hourly rate include materials?</h3>
          <p>
            No. Labor and materials are priced as separate lines, because they
            fail separately: a rate can be right while a parts markup is
            wrong. Price parts with their own markup, and convert with the
            same chart you use for labor margins.
          </p>
          <h3>Is it better to charge hourly or flat rate?</h3>
          <p>
            Flat rate suits defined repairs a customer can approve in the
            driveway. Hourly suits diagnosis and unclear scope. The choice is
            about how the price is presented; underneath, both structures
            have to clear the same cost per billable hour, or the shop loses
            money in a tidier format.
          </p>
          <h3>What gross margin should a plumbing shop target on labor?</h3>
          <p>
            There is no honest universal figure to copy, and this page will
            not invent one. Set the target from what the business must
            produce: the margin on labor, after the overhead already counted
            in the stack, is what funds profit, debt service, and the next
            truck. The worked build prices at 25 percent so the arithmetic is
            easy to follow; run yours at the margin your plan actually needs.
          </p>
          <h3>Does the same build work for electricians or HVAC techs?</h3>
          <p>
            Yes. The stack is trade-neutral: wage, burden, billable share,
            overhead per hour, target margin. The inputs change (license
            costs, truck stock, seasonal billable share), and the method does
            not. The rate is only wrong when it is borrowed instead of built.
          </p>

          <h2>Your rate is an input. Put it to work.</h2>
          <p>
            The rate you just built decides your average job value, and job
            value decides what a lead is worth and what it can cost. The
            white-label lead value calculator runs that second half on your
            site, under your brand: $1,000 total, $250 to start and $750 after
            install, no monthly fee, delivered in 5 business days. Shops that
            know their rate and their break-even lead price stop guessing on
            both sides of the business.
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
