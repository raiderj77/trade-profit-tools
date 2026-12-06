# Your Friendly Developer

This repository contains two connected assets under the Your Friendly Developer brand:

1. A cash-first, white-label lead-value calculator sold to small marketing agencies serving home-service companies.
2. Opportunity Lab, a source-backed research section that turns market signals into scored offers and 72-hour validation tests.

The calculator remains the primary paid offer. Opportunity Lab supports trust, outreach, and future product selection. It must not delay the first sale.

## Home-service calculator

The calculator estimates:

- Current monthly booked revenue.
- Gross profit before overhead.
- Revenue per raw lead.
- Current cost per lead.
- Break-even cost per lead.
- Revenue lost from unanswered calls.
- Added monthly revenue from a five-point improvement in three conversion steps.
- Estimated return on ad spend.

Commercial package:

- $1,000 total.
- $250 deposit.
- $750 after installation.
- Five-business-day delivery.
- One revision.
- Source-code ownership for the buyer.
- No monthly platform fee.

This repository is intentionally not a multi-tenant SaaS product.

## Placement embed program

The calculator also runs as a free placement embed on partner sites, the
digital form of a coin machine placed in someone else's shop:

- Route: `/embed/lead-value?host=<slug>`. Only slugs on the allowlist in
  `src/lib/embed-capture.mjs` render a working embed; framing is restricted
  to the allowlisted origins in `next.config.ts` (keep the two in sync).
- The embed is hosted here, on our domain, with Your Friendly Developer
  branding. The host pastes one iframe line and pays nothing.
- Leads captured through an embed are stored in the YFD hub database
  (table `public.embed_leads`, row level security on, anon insert-only)
  with the host slug attached, and shared with the host under the written
  placement agreement. The host does not get source code, white-labeling,
  formula customization, or exclusivity.
- That boundary is what protects the paid offer above: a business that
  wants its own brand, its own domain, and leads that go only to them
  buys the $1,000 white-label install. The embed cannot give them any of
  those, and it doubles as a live demo of the install's quality.
- Lead routing (the Pinball Partners share): the host receives 25% of
  the leads its embed generates, counted per calendar month
  (America/Los_Angeles). Monthly ordinals 1, 5, 9, ... are the host's:
  the hub's `insert_embed_lead` function assigns the ordinal at store
  time (the anon key is insert-only and cannot count), marks the row
  `routed_to_host`, and the API emails the full lead record to the
  host's `notificationEmail` from the allowlist (falling back to
  `LEAD_TO_EMAIL` when unset, which is how the `yfd` self-host works).
  Routing delivery is best effort: a failed host email never fails the
  visitor's submission, and the hub rows (host slug, monthly ordinal,
  routed flag) are the audit trail.
- Capture is fail-closed: without `EMBED_CAPTURE_ENDPOINT` and
  `EMBED_CAPTURE_KEY` set in the deployment environment, the embed form
  shows as unavailable and submissions return 503. The embed adds no
  database or account system to this product; the hub is an external
  form destination, the same class as the Resend email destination.

Host snippet (one line, after the host is allowlisted):

```html
<iframe src="https://calculator.yourfriendlydeveloper.com/embed/lead-value?host=HOST_SLUG" title="Lead value calculator" width="100%" height="1100" style="border:0" loading="lazy"></iframe>
```

## Opportunity Lab

Opportunity Lab publishes original briefs with:

- A sourced market signal.
- A defined buyer and narrow offer.
- A 100-point decision score.
- A 72-hour paid validation test.
- A proof gate.
- Honest red flags.
- A staged build path.
- Linked sources and checked dates.

V1 is manually curated in `src/data/opportunities.ts`. Agents may assist research later, but no agent output publishes without human review.

Read:

- `docs/OPPORTUNITY_LAB.md`
- `docs/OPPORTUNITY_AGENT_PIPELINE.md`

## Brand and domain plan

Use the domain already owned. Do not buy another domain for this project.

Launch setup:

- Main brand website: `https://yourfriendlydeveloper.com`
- This application: `https://calculator.yourfriendlydeveloper.com`
- Live calculator demo: `https://calculator.yourfriendlydeveloper.com/demo`
- Embeddable calculator: `https://calculator.yourfriendlydeveloper.com/embed`
- Opportunity Lab: `https://calculator.yourfriendlydeveloper.com/opportunities`

A later `lab.yourfriendlydeveloper.com` redirect or a move to the main website is optional after the current deployment works. Do not change the existing main website without its repository and an explicit task.

## Local setup

```bash
cp .env.example .env.local
npm ci
npm run dev
```

Open `http://localhost:3000`.

## Required configuration

Edit `src/config/site.ts` for seller branding, fictional demo-agency branding, offer text, colors, and default calculator values.

Set these environment variables for email delivery:

```text
RESEND_API_KEY
LEAD_FROM_EMAIL
LEAD_TO_EMAIL
```

The sender address must use a domain verified in Resend.
Public forms are automatically omitted until all three delivery values are
present. Local demo mode remains available with
`ALLOW_DEMO_SUBMISSIONS=true` outside production.

Public settings:

```text
NEXT_PUBLIC_SITE_URL
NEXT_PUBLIC_MAIN_SITE_URL
NEXT_PUBLIC_CONTACT_EMAIL
NEXT_PUBLIC_PAYMENT_LINK
```

## Routes

- `/` Your Friendly Developer sales page.
- `/demo` contractor-facing white-label example.
- `/embed` compact iframe version.
- `/opportunities` Opportunity Lab index.
- `/opportunities/[slug]` sourced opportunity brief.
- `/opportunities/methodology` scoring and source policy.
- `/privacy` privacy statement.
- `/api/leads` validated server-side form endpoint. Contractor results are recalculated on the server before email delivery.

## Checks

The current suite covers formulas, input limits, lead validation, opportunity
scoring, form availability, origin checks, email number formatting, and
delivery idempotency.

```bash
npm run test
npm run typecheck
npm run lint
npm run build
```

Run all checks with:

```bash
npm run check
```

## Deploy

This repository deploys through its separate Vercel project. The committed
lockfile and GitHub Actions workflow use `npm ci` and the full check command.
The application uses only `calculator.yourfriendlydeveloper.com`; leave the
apex website and `www` unchanged.

Read:

- `docs/DOMAIN_AND_BRAND.md`
- `docs/DEPLOYMENT.md`
- `docs/QA_CHECKLIST.md`

## Project direction

Read `AGENTS.md` before assigning work to Codex. The source of truth for scope, research standards, and acceptance criteria lives in `docs/`.
