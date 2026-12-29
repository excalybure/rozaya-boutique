# Rozaya Boutique — Make an Offer backend handoff

**Start here in a new conversation:** Read `AGENTS.md` and this handoff in `D:\cod\rozaya-boutique`. When asked to implement, build and test the backend locally, including the merchant workflow. Keep it disabled by default. Report what works end to end, what was simulated, and what needs owner approval. This document is a proposal, not authorization to launch or change external services.

## Why we're building it

**“A different way to buy.”** The customer promise is simple: **“Find a piece you love. Make an offer.”** A shopper can buy at the listed price now or privately propose a price on a selected piece. Most pieces are one of a kind. A conversation is not a reservation, a sale, or a public markdown.

[Statement Jewelers](https://statementjewelers.com/products/product_d752283c-7c56-5c44-5edc-4f1c96db3519) shows a direct jewelry precedent. [Etsy](https://help.etsy.com/hc/en-us/articles/16792774373143-How-to-Use-the-Make-an-Offer-Tool) and [Vestiaire Collective](https://faq.vestiairecollective.com/hc/en-us/articles/360000809218-Buyer-Making-an-Offer) illustrate selected inventory, human decisions and time-limited purchase opportunities. These examples do not establish sales lift. Pinterest reported seven organic outbound clicks in the observed 30 days; that doesn't tell us whether photography or pricing is the problem. This backend should work independently of Pinterest.

## Proposed pilot defaults, not approved live terms

- Select 20–30 pieces by **Shopify variant ID**, quantity one, USD only. Start with synthetic fixtures and an empty live allowlist. Keep eligibility and per-variant minimum acceptable prices server-side. The owner supplies actual pieces and floors privately.
- No account, card, deposit or binding commitment. A human accepts, counters once, or declines. Never auto-accept. Allow a low offer into review without revealing the floor; prohibit the merchant from quoting below the current floor. No discount stacking, including the Collector's List incentive.
- Target a merchant reply within 24 hours, not an automatic decline or customer-facing guarantee. A quote lasts 24 hours from issue, subject to availability. A counter is a new price the shopper can take by buying or ignore. No holds. Tax and shipping are separate Shopify calculations.
- **Example, not real inventory:** A $225 item receives a $180 offer. With a $190 floor the merchant cannot accept but can counter at $200. The shopper receives a private way to buy for $200 before expiry. If someone buys at $225 first, the quote cannot be redeemed. Only confirmed payment counts as a purchase.

## Repository map and boundaries

- Next.js App Router, TypeScript, Vercel, Shopify-hosted checkout. See [setup](../README.md), [brand](brand-and-storefront.md) and [catalog operations](catalog-and-operations.md). Check `git status` before editing. Preserve unrelated work and private files.
- Follow `app/api/subscribe/route.ts` and `lib/subscribers/service.ts` for a thin handler, injected dependencies, validation, trusted client IP, Turnstile and test patterns. **Do not call the subscription flow.** `lib/subscribers/offer.ts` is the unrelated 20% welcome incentive. An offer email grants no marketing consent. See `lib/contact-delivery.ts` for Resend delivery and safe error handling.
- `lib/shopify/index.ts` caches `getProduct` for days. Follow `assertVariantsAvailableForSale`'s `no-store` approach; also fetch current variant identity, price and currency. Availability alone does not guarantee an exclusive purchase.
- No existing offer database or draft-order workflow was identified. For the local implementation use a transactional SQLite file in an isolated, ignored test/local directory with synthetic data and Node's built-in SQLite support. Keep the store behind a small interface. **Never use local files or process memory as durable Vercel storage.** A shared transactional store and provider approval are launch prerequisites.
- No UI, campaign, tracking, catalog, feed, SEO, cart, policy or privacy changes. Mock noticeable UI separately for approval later. No live emails, Shopify mutations, external configuration, real payments, commit, push or deployment without explicit approval. Do not reuse catalog, privacy-proxy or subscriber credentials for offers. Keep all new credentials server-only.

## Implementation sequence

Use Node 22.18+ and pnpm. Each phase should work independently with fixtures and no external writes. Keep new backend code under `lib/offers/` where practical. In each phase update the local runbook, run `node --test tests/offers.test.mjs tests/subscribers.test.mjs tests/contact.test.mjs`, `npx tsc --noEmit`, `pnpm prettier:check` and `pnpm build`. `pnpm test` alone checks formatting, not behavior. Record any blocked checks separately.

### Phase 1 — Receive a private offer

#### Task 1.1: Validate and persist submissions

Implement `POST /api/offers` in `app/api/offers/route.ts`. Document the request, response and a local fixture example for a future UI. Suggested JSON: `variantId`, `email`, `amountCents`, `currency`, optional `turnstileToken`; require an `Idempotency-Key` header. No customer-supplied checkout URL, floor, list price or recipient override. Enforce same-origin JSON, bounded input, valid email, positive safe integer cents strictly below the current USD price, eligible variant and fresh stock. Handle decimal Shopify prices exactly. Rate-limit by trusted client and recipient, verify configured bot protection and reject incomplete configuration.

Atomically save an opaque reference, normalized email, variant, list-price snapshot, offer, currency, UTC creation time and `pending` state. Queue a merchant alert and a transactional buyer receipt stating no hold. Use a local mail recorder for tests. Return `202` with the reference only after durable storage; identical retries return the same result, conflicting reuse returns `409`. Use `400` for malformed input, `403` for denied origin or bot checks, `409` for unavailable pieces, `429` for throttling and `503` for disabled or unavailable dependencies. No public lookup by email or reference. No PII, private links or floors in logs, analytics, errors or public responses. Document data access and cleanup.

**Acceptance:** Exercise the route with injected Shopify and mail fixtures. Reopen the database and find the pending offer. Concurrent identical submissions produce one record and one notification per recipient. A mail failure remains retryable without losing or duplicating the offer. Test malformed, tampered, throttled, sold, ineligible, non-USD, stale-price and disabled cases with no unintended writes. Offers above and below the floor have indistinguishable submission behavior.

### Phase 2 — Let the merchant decide and the buyer respond

#### Task 2.1: Deliver a usable owner-only workflow

Provide a local operator CLI under `scripts/` to list pending and overdue offers, inspect one, accept, counter in integer cents, decline, and retry failed notifications. Restrict access through the operator's local environment; no public admin route or action-on-GET email links. Document exact commands using the Phase 1 fixture. Record decision history and timestamps. On accept or counter, refresh eligibility, availability, currency, price and floor. Block stale decisions for review; a counter must exceed the offer and be below list. Atomically allow only one active quote per variant and one decision per pending offer.

#### Task 2.2: Issue and redeem a private quote

Accept at the submitted amount or counter at the merchant's amount. Send a transactional decline or a private expiring quote to the submitted email only. Use an opaque high-entropy bearer token, store only its digest for verification and protect any queued delivery payload. Keep tokens out of logs and query strings. Document how a future UI passes the token to a deliberate `POST /api/offers/redeem`; email previews and GETs must not redeem. No public price override. Recheck inventory and quote validity on redemption. Return a single checkout destination from a **local fake checkout provider** for now. Repeated requests must not mint additional checkouts. Keep `quoted`, `expired`, `unavailable`, `declined` and `paid` distinct; a checkout link is not payment.

**Acceptance:** Run the $225 example through the route, CLI, recorded email and redemption handler. Test acceptance, decline, two competing offers, conflicting merchant actions, invalid tokens, repeat redemption, changed floor, sale at full price and expiry exactly at 24 hours with an injected clock. A rejected action cannot send a quote. Restarting the process must preserve decisions and expiration. No real mail or checkout is used.

### Phase 3 — Connect the checkout boundary to Shopify

#### Task 3.1: Implement the verified Shopify path or explicitly block it

Check current first-party [Shopify Admin GraphQL draft order documentation](https://shopify.dev/docs/api/admin-graphql/latest/mutations/draftOrderCreate) for a supported version. Evaluate a variant-backed draft order with a line-specific adjustment and private invoice URL. Do not assume a draft reserves stock, prevents overselling, blocks codes or expires a previously issued URL. Document the exact fields, scopes, order correlation, supported markets and limitations. Use a dedicated least-privilege app only after approval. No reusable public discount code, custom item detached from inventory, or separate payment processor.

If supported, implement the server-only adapter against mocked GraphQL responses. Verify variant, quantity, currency and negotiated merchandise subtotal before releasing a URL. Reconcile ambiguous creation timeouts before retrying. Implement authenticated, idempotent payment reconciliation against Shopify order data; match the offer, order, amount and payment status. Close competing offers when sold. Ensure outstanding checkout links are invalidated on expiry or sale, not just the Rozaya token. If Shopify cannot enforce a required guarantee, keep issuance disabled and present the specific tradeoff to the owner rather than silently changing terms.

**Acceptance:** With mocked provider responses, test success, GraphQL and user errors, wrong subtotal, timeout after creation, duplicate or out-of-order payment notifications, mismatched orders and an already-issued URL after expiry or sale. Only verified paid orders count as paid. Document what mocks cannot establish. If the provider path is blocked, demonstrate that no real checkout URL can be released and identify the unresolved requirement.

## Before enabling anything live

Obtain owner decisions on the pilot list, floors, markets, response and expiry terms, data retention, merchant access, shared persistence, reliable notification retries, rate limits and scheduled reconciliation. Confirm operational credentials and permissions separately. With explicit approval, validate in an isolated Shopify test store using test payments only: ordinary full-price purchase versus an outstanding quote, simultaneous attempts on the last unit, stock decrement exactly once, forwarded or expired invoice links, discount stacking, taxes, shipping and payment reconciliation. Confirm the normal cart and subscription still work. Do not promise production readiness based on mocks.

Finish the implementation conversation with a runnable local demo, test results, disabled-by-default configuration, remaining launch blockers and the frontend contract. Keep the Pinterest cadence paused and leave campaign execution for a separate request.
