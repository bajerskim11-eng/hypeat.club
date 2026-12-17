# HYPE Missions — business and operations

## Model
Hypeat: local creator marketplace for hospitality. Restaurants voluntarily create offers with fixed benefit, conditions, quantity, dates and approval method. Members voluntarily reserve offers, complete a visit, submit content and redeem a one-time voucher. No fabricated reviews, hidden advertising, forced positive ratings or promised reach. No reward for Google Maps reviews, edits, photos or other contributions. Advertising on social media must identify commercial collaboration and partner. Internal private feedback is independent of public reviews. Do not mix restaurant identity or campaign data with ChillERA medical or patient information.

## Operational organization
- Founder: pricing, contracts, expenditures, strategy, risk approvals.
- Growth: partner acquisition, opt-in leads, proposals and verification. Drafts offers; no binding agreements without authorized parties.
- Partner success: consent, restaurant details, staff roles, campaign onboarding and disputes.
- Creator success: instructions, opt-in, transparent terms, support, rewards.
- Marketing: editorial calendar, creator recruitment, permitted promotional materials, disclosure review.
- Technology: secure authentication, transactional reservations, proof review, one-time redemption, monitoring, tests.
- Finance: budget, merchant invoicing, reward liability, refunds, verified ledger.
- Compliance: privacy, consent, moderation, ad disclosure, venue eligibility.
- Research: daily verified changes in AI tools, platform policy and market; propose small changes.
The existing ChillERA Business OS is a separate brand's administration project. Shared patterns may be reused, but not health data or advertising audiences. Hype Missions is for lawful hospitality and non-regulated consumer goods/services.

## Pilot economics (hypothetical)
Ten restaurants, each 20 approved missions in a month; each funds its own 20 rewards at a cost of e.g. PLN 8 per reward (PLN 160 per venue). Proposed platform fee PLN 99 per venue/month = PLN 990 gross monthly revenue before taxes/costs, no guarantee. Alternatively pay per completed mission, with caps and no double billing. Verify demand and signed commitments before promising any benefits. Do not assert donation payments or cashback unless reconciled with actual agreements and ledger.

## Workflow
1. Merchant opts in, business identity and representative authorization verified.
2. Merchant configures mission, reward inventory and terms; explicit acceptance before publishing.
3. Member sees live available missions and transparent terms; reserves one unit.
4. Visit confirmed by staff or a verified transaction. Submit proof or private feedback; no obligation to leave any external review.
5. For social content require explicit ad disclosure and permission to reuse if sought. Do not demand positive opinions. Verify actual post when possible; URL alone does not establish verification.
6. Merchant reviews evidence; reject only using disclosed objective criteria; appeal process.
7. Approved claim generates a unique random one-time code with expiry. Authorized staff redeem atomically; prevent double redemption.
8. Ledger reconciles fees and rewards; merchant receives reports. No automatic money movement without billing authorization.

## Production implementation gates
- Replace publicly visible demo PINs with authenticated staff sessions and per-venue server-side role checks.
- Add database tables for verified venues, staff assignments, offers, reservations, submissions, vouchers, audit events. Use constraints for unique member/offer claims, reward cap, expiry, idempotency; transactional locking. Ensure owner-scoped access and redact proof links from public endpoints.
- Offer types: visit, private feedback, disclosed Instagram creative. No Google Maps incentive type. Limit free-text rules and moderate attempts to circumvent policy.
- Secure APIs, rate limits, privacy notice, consent, moderation, deletion/retention, dispute process.
- Avoid connecting social accounts until supported credentials and policy review are in place. Do not scrape private content.
- Public offers start empty; no fabricated active restaurant partnerships. Staff approve activation.
- No production release before end-to-end authorization, concurrent redemption and inventory tests pass.

## Automation plan
Daily: scan verified changes, partner pipeline status, upcoming/expired offers, anomalies; report actionable blockers. On events: create draft partner response; after verified merchant activation generate campaign brief; after approved claim generate voucher; after redemption reconcile ledger; weekly review KPIs. Never send bulk unsolicited messages or publish ads without approval. Use existing connected systems where appropriate, not newly purchased services without approval.

## Current branch
Local interactive simulator on landing, pure state transitions and disclosure checks, no durable storage or actual reward claims. Existing venue panel is explicitly demo and is not production-ready. No partnership signed or campaign sent. Build and tests not run yet. 
