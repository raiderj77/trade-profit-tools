import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { getSiteUrl } from "@/config/urls";

const SLUG = "break-even-cost-per-lead";
const TITLE =
  "Break Even Cost Per Lead: The Most a Contractor Can Pay for a Lead Before the Ads Lose Money";
const DESCRIPTION =
  "Break even cost per lead, computed the full-funnel way: answer rate, appointment rate, close rate, and the unanswered calls you already paid for. Worked to the cent on this site's calculator.";
const DEPOSIT_LINK = "https://buy.stripe.com/7sY28q9Afd3O5kZdqu6J20e";

export const metadata: Metadata = {
  title: "Break Even Cost Per Lead",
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

export default function BreakEvenCostPerLeadArticlePage() {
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
          <p className="eyebrow">For contractors buying leads, and the agencies selling them</p>
          <h1>{TITLE}</h1>
          <p className="byline">
            By Jason Ramirez · Published December 5, 2026 · Updated December
            5, 2026
          </p>

          <p>
            <strong>The short answer.</strong> Your break-even cost per lead
            is the gross profit your leads produce, divided by the number of
            leads you paid for, all of them, including the calls nobody
            answered. Pay more than that per lead and the channel loses money
            no matter how busy it makes you. On the worked funnel below, 100
            raw leads at a $5,000 spend produce $14,826.24 of gross profit,
            so break-even is $148.26 a lead and the current $50.00 cost per
            lead is healthy. Change only the answer rate and the missed calls
            quietly eat $7,484.40 of revenue a month.
          </p>
          <p>
            <strong>Run your own funnel:</strong> the calculator on this site
            computes break-even cost per lead from your numbers:{" "}
            <Link href="/demo">open the live demo</Link>.
          </p>

          <figure className="article-figure">
            <Image
              src="/images/lead-value-calculator-demo.png"
              alt="The lead value calculator demo showing break-even cost per lead among its outputs"
              width={1280}
              height={1150}
            />
            <figcaption>
              Break-even cost per lead is one of the demo&apos;s outputs,
              computed from the full funnel rather than a single close rate.
            </figcaption>
          </figure>

          <h2>What break-even cost per lead is, and what it is not</h2>
          <p>
            It is a ceiling: the highest price per lead at which a channel
            returns exactly the gross profit it cost, before overhead. It is
            not a target; at break-even the channel contributes nothing after
            paying for its own leads. It is not a benchmark either. Published
            averages describe what other advertisers paid in other markets
            with other margins, and not one of them knows what your jobs are
            worth. And it is not a property of the lead. The same $95 lead is
            cheap for one shop and ruinous for another, which the two worked
            examples below show with real arithmetic.
          </p>

          <h2>How the calculator computes it</h2>
          <ul>
            <li>
              <strong>Workable leads:</strong> website leads, plus phone leads
              times the answer rate. A call nobody answered is a lead you paid
              for that cannot book, and this formula refuses to pretend
              otherwise.
            </li>
            <li>
              <strong>Jobs closed:</strong> workable leads times the
              lead-to-appointment rate times the appointment-to-sale rate.
              Two funnel stages, because leads leak at both.
            </li>
            <li>
              <strong>Gross profit:</strong> jobs closed times average job
              value times gross margin. Margin, not markup; if your pricing
              runs on markup, convert first with our{" "}
              <Link href="/markup-vs-margin">markup vs margin</Link> guide,
              because the wrong margin moves this number by a third.
            </li>
            <li>
              <strong>Break-even cost per lead:</strong> gross profit divided
              by total raw leads, every lead the spend produced, answered or
              not.
            </li>
            <li>
              <strong>On the examples below:</strong> both were run through
              this site&apos;s calculator code on the stated inputs, and the
              outputs are quoted exactly as it returned them. They are example
              businesses, not client results.
            </li>
          </ul>

          <h2>Worked example 1: a general home-service funnel</h2>
          <div className="article-table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Input or output</th>
                  <th>Value</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>Website leads per month</td><td>40</td></tr>
                <tr><td>Phone leads per month</td><td>60</td></tr>
                <tr><td>Answer rate</td><td>72%</td></tr>
                <tr><td>Lead-to-appointment rate</td><td>55%</td></tr>
                <tr><td>Appointment-to-sale rate</td><td>45%</td></tr>
                <tr><td>Average job value</td><td>$1,800</td></tr>
                <tr><td>Monthly ad spend</td><td>$5,000</td></tr>
                <tr><td>Gross margin</td><td>40%</td></tr>
                <tr><td>Workable leads</td><td>83.2</td></tr>
                <tr><td>Jobs closed</td><td>20.59</td></tr>
                <tr><td>Estimated revenue</td><td>$37,065.60</td></tr>
                <tr><td>Estimated gross profit</td><td>$14,826.24</td></tr>
                <tr><td>Current cost per lead</td><td>$50.00</td></tr>
                <tr><td>Break-even cost per lead</td><td>$148.26</td></tr>
                <tr><td>Revenue lost to unanswered calls</td><td>$7,484.40 per month</td></tr>
              </tbody>
            </table>
          </div>
          <p>
            Two numbers in that table do the teaching. First, break-even is
            nearly three times the current cost per lead, so this funnel could
            pay substantially more per lead before the channel itself lost
            money; the constraint on growth is lead supply, not lead price.
            Second, 16.8 of the 60 phone leads never got answered, and the
            revenue they would have produced at this funnel&apos;s own rates
            is $7,484.40 a month. The cheapest lead source in the business is
            the phone that is already ringing.
          </p>

          <h2>Worked example 2: a roofing funnel</h2>
          <div className="article-table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Input or output</th>
                  <th>Value</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>Website leads per month</td><td>30</td></tr>
                <tr><td>Phone leads per month</td><td>45</td></tr>
                <tr><td>Answer rate</td><td>65%</td></tr>
                <tr><td>Lead-to-appointment rate</td><td>50%</td></tr>
                <tr><td>Appointment-to-sale rate</td><td>35%</td></tr>
                <tr><td>Average job value</td><td>$9,500</td></tr>
                <tr><td>Monthly ad spend</td><td>$6,000</td></tr>
                <tr><td>Gross margin</td><td>35%</td></tr>
                <tr><td>Workable leads</td><td>59.25</td></tr>
                <tr><td>Jobs closed</td><td>10.37</td></tr>
                <tr><td>Estimated revenue</td><td>$98,503.12</td></tr>
                <tr><td>Estimated gross profit</td><td>$34,476.09</td></tr>
                <tr><td>Current cost per lead</td><td>$80.00</td></tr>
                <tr><td>Break-even cost per lead</td><td>$459.68</td></tr>
                <tr><td>Revenue lost to unanswered calls</td><td>$26,184.37 per month</td></tr>
              </tbody>
            </table>
          </div>
          <p>
            Same method, different universe. The roofer breaks even at
            $459.68 a lead because one closed job is worth $9,500; the general
            funnel breaks even at $148.26. A lead seller quoting either of
            them the other one&apos;s price is wrong in both directions. And
            the roofer&apos;s missed calls are the bigger scandal: at a 65
            percent answer rate, the unanswered third of the phone leads
            represents $26,184.37 a month in revenue that was already paid
            for once, in ad spend.
          </p>
          <p>
            <strong>Your funnel will land somewhere of its own:</strong>{" "}
            <Link href="/demo">open the live demo</Link> and replace every
            input with last month&apos;s real numbers.
          </p>

          <h2>Three ways to judge a lead price, side by side</h2>
          <div className="article-table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Method</th>
                  <th>What it counts</th>
                  <th>What it misses</th>
                  <th>Best for / not for</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Published benchmark ranges</td>
                  <td>What a sample of other advertisers paid</td>
                  <td>Whether any of them made money, and your margin entirely</td>
                  <td>
                    Best for spotting a quote that is wildly out of market.
                    Not for deciding what you can afford.
                  </td>
                </tr>
                <tr>
                  <td>The simple formula: job value times margin times close rate</td>
                  <td>Gross profit per worked lead</td>
                  <td>The leads that never got worked, starting with unanswered
                  calls, and the appointment stage between lead and sale</td>
                  <td>
                    Best for a fast estimate on a channel you answer perfectly.
                    Not for pricing raw leads from a seller, because it values
                    leads you never spoke to as if you had.
                  </td>
                </tr>
                <tr>
                  <td>Full-funnel break-even (this calculator)</td>
                  <td>Every raw lead bought, both funnel stages, missed calls
                  priced as lost revenue</td>
                  <td>Overhead; break-even is a ceiling before overhead, so the
                  working target must sit below it</td>
                  <td>
                    Best for setting a per-channel ceiling and for agency
                    reporting a contractor can audit. Not a verdict on any
                    single lead; it is an average across a channel.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2>Setting the target below the ceiling</h2>
          <ul>
            <li>
              <strong>Break-even is the wall, not the goal.</strong> At
              break-even, the channel&apos;s gross profit is entirely consumed
              by its lead costs, leaving nothing for overhead or profit. Decide
              what share of gross profit a channel may spend on its own leads
              and multiply: at a one-half share, the worked funnel&apos;s
              $148.26 ceiling becomes a $74.13 target, and the roofer&apos;s
              $459.68 becomes $229.84.
            </li>
            <li>
              <strong>Run it per channel, not per business.</strong> Referral
              leads, search leads, and shared marketplace leads close at
              different rates and carry different job values. One blended
              break-even hides the channel that is losing money inside the
              average.
            </li>
            <li>
              <strong>Re-run it when an input moves.</strong> A five-point
              lift across the funnel stages adds $9,482.40 of revenue on the
              first example&apos;s inputs. Break-even is a living number, and
              the quarter-old version of it is a small lie.
            </li>
            <li>
              <strong>If you sell leads or run ads for contractors,</strong>{" "}
              this is the number your client will eventually compute with or
              without you. Reporting it first, in the open, is the retention
              play; our{" "}
              <Link href="/lead-value-calculator-teardown">
                lead value calculator teardown
              </Link>{" "}
              makes that case in full.
            </li>
          </ul>

          <h2>The obvious objection: my close rate swings too much for one number</h2>
          <p>
            It does, and that is an argument for the funnel version, not
            against the number. A single blended close rate hides where the
            swing lives. Split it into the two stages the calculator uses,
            lead-to-appointment and appointment-to-sale, measured per channel
            over the last 90 days, and the swing usually concentrates in one
            stage of one channel, which is a fixable operational problem
            rather than weather. What you cannot do is skip the ceiling
            entirely and judge lead prices by feel; feel is how a shop pays
            $140 a lead against a $105.90 break-even, which is exactly what
            happens when the margin input is a markup in disguise, as our{" "}
            <Link href="/markup-vs-margin">markup vs margin</Link> guide
            shows on this same funnel.
          </p>

          <h2>FAQ</h2>
          <h3>What is break-even cost per lead?</h3>
          <p>
            It is the gross profit a batch of leads produces divided by the
            number of leads in the batch. Pay exactly that per lead and the
            channel returns its gross profit as lead costs, keeping nothing.
            Pay less and the channel contributes; pay more and it loses money
            while looking busy.
          </p>
          <h3>What is a good cost per lead for a contractor?</h3>
          <p>
            One comfortably below your own break-even, with room left for
            overhead and profit. There is no trade-wide figure that survives
            contact with your numbers: the two worked funnels on this page
            break even at $148.26 and $459.68 on the same method, so any
            single published average would mislead at least one of them.
          </p>
          <h3>How do I calculate my current cost per lead?</h3>
          <p>
            Divide the channel&apos;s total spend by every lead it produced,
            form fills and phone calls together. Counting only form fills
            overstates cost per lead and makes working channels look broken;
            counting calls is what drops the first example&apos;s figure to
            an honest $50.00.
          </p>
          <h3>Do unanswered calls count as leads in this math?</h3>
          <p>
            Yes, because you paid for them. They enter the denominator as raw
            leads and the funnel as zero workable leads, which is why a weak
            answer rate lowers break-even per lead even when the sales team
            closes well. The missed calls also get their own line: $7,484.40
            a month of lost revenue on the first example&apos;s funnel.
          </p>
          <h3>How does gross margin change break-even cost per lead?</h3>
          <p>
            Directly and proportionally, because gross profit is the
            numerator. On the first example&apos;s funnel, a true 40 percent
            margin breaks even at $148.26 a lead; the 28.57 percent margin
            that a 40 percent markup actually leaves breaks even at $105.90.
            Same leads, same jobs, a $42.36 difference made entirely of
            pricing math.
          </p>
          <h3>Which close rate should I use?</h3>
          <p>
            Your own, per channel, over the last 90 days, split into the two
            stages: how many workable leads book appointments, and how many
            appointments close. A seller&apos;s promised close rate is a
            sales document, not an input.
          </p>

          <h2>Put the ceiling on your own page</h2>
          <p>
            The calculator behind this article is the demo, and the white-label
            install puts it on your site under your brand, so prospects and
            clients run their own funnels and see their own ceilings: $1,000
            total, $250 to start and $750 after install, no monthly fee,
            delivered in 5 business days. For an agency, it is the reporting
            conversation clients stay for. For a contractor, it is the number
            that ends arguments about lead prices.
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
