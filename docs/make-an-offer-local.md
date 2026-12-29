# Make an Offer — local runbook

This implementation supersedes the pilot limits in the [original proposal](make-an-offer-backend-handoff.md). **All available USD products**, one unit per offer. No allowlist or automatic acceptance. Owners may counter up to three times per conversation. The [HTML walkthrough](make-an-offer-preview.html) uses imaginary examples; the working operator interface is the local CLI, not a web admin.

## Try the $225 ring

Use Node 22.18+ from the repository root. The service is off unless explicitly enabled on loopback, and always off in production and on Vercel. Use only test addresses and simulated offers. No offer email or payment ever leaves the simulator.

```powershell
$env:OFFERS_LOCAL_ORIGIN='http://localhost:3217'
node scripts/offers.mjs init # once, will not overwrite an existing key
npm.cmd run dev -- --hostname 127.0.0.1 --port 3217
```

Use `localhost` exactly as configured, not the server's printed IP address. If already initialized, skip `init` to keep your data.

- **Existing products:** Open [Shop All](http://localhost:3217/search), then an available USD product. Select options if needed. **Make an offer** appears below **Add to Cart** on the product page, not on collection cards. Use `shopper@example.com` and an amount below list. Only the offer flow is simulated; don't use the normal cart to test payment.
- **Sample ring:** Visit [the demo](http://localhost:3217/offers/demo). Submit `$180` with `shopper@example.com`. Both initial and revised offers accept prices with or without a dollar sign, such as `180`, `$180.00` or `$1,250.50`. The following example amounts and minimum are for this fixture only.

Copy the reference. In a second private PowerShell window:

```powershell
$env:OFFERS_LOCAL_ORIGIN='http://localhost:3217'
$ref='PASTE_REFERENCE'
node scripts/offers.mjs list
node scripts/offers.mjs list overdue
node scripts/offers.mjs inspect $ref
node scripts/offers.mjs accept $ref 0 # blocked: below $190 minimum
node scripts/offers.mjs counter $ref 0 20000
node scripts/offers.mjs inbox $ref
```

`inbox` is the simulated customer mailbox and owner alert, displayed only in an interactive terminal. Do not record, forward or log the private links. Open the latest link in your browser. Choose checkout for $200 **or** raise to $185, which replaces the quote. For the latter path:

```powershell
node scripts/offers.mjs counter $ref 1 19800
node scripts/offers.mjs inbox $ref # open latest link; raise to $190
node scripts/offers.mjs counter $ref 2 19600
node scripts/offers.mjs inbox $ref # third counter: buy or pass only
# Click Continue to simulated checkout first. Then choose ONE outcome:
node scripts/offers.mjs simulate-paid $ref # or: simulate-sold $ref (full-price buyer wins)
node scripts/offers.mjs inspect $ref
node scripts/offers.mjs retry # retry failed local recordings
```

The number after the reference is the number of counters already sent, protecting against stale decisions. When pending, use `accept REF ROUND` at or above the current minimum or `decline REF ROUND`. Responses target 24 hours; overdue offers remain pending. A counter must be above the buyer’s amount and below list and any prior counter. Each private price lasts exactly 24 hours from issuance. A buyer may raise only between their last amount and a nonfinal counter and only before checkout. One active quote per variant, no reservation, no discount stacking. Simulated sales close competing offers. Expiration is checked on access, not by a background job.

If you counter at the minimum and the buyer replaces that quote with a lower offer, only decline remains available unless the minimum changes. A new counter cannot repeat the same price.

## Data and contract

`POST /api/offers` requires same-origin JSON (≤4096 bytes) with a fresh random `Idempotency-Key` (e.g. UUID, reuse for identical retries). Example:

```json
{
  "variantId": "gid://shopify/ProductVariant/1001",
  "email": "shopper@example.com",
  "amountCents": 18000,
  "currency": "USD"
}
```

`202 {reference}` after durable intake; 400 malformed, 403 origin or verification denied, 409 conflict/unavailable, 429 throttled, 503 disabled or dependency missing. Local limits: 60 requests per loopback client and five new conversations per recipient in ten minutes. Bot verification is optional locally; if explicitly testing it use a dedicated `OFFERS_TURNSTILE_SITE_KEY` and `OFFERS_TURNSTILE_SECRET` pair with `turnstileToken`. Do not use subscriber credentials. Leave unset for offline fixtures.

Private email links carry a fragment; the isolated page removes it and posts `{token}` to `/api/offers/view`. No lookup by email or reference. Only deliberate POSTs to `/api/offers/raise` (also `amountCents`) or `/api/offers/redeem` change the negotiation or start checkout. Redemption returns the same relative simulator destination on retry. Opening a link is not payment. Reopen the email after refreshing a private screen.

`.offers-local/` contains fixtures, private floors, SQLite (including addresses, price snapshots, decisions and timestamps in UTC milliseconds), sealed mail and the separate recorder key. Protect the directory with OS permissions; anyone with the directory has operator access. Never sync, publish or use it on a shared host. Stop the server and remove this disposable directory to reset **all** local data, then initialize again. A simulated sale stays sold until reset. No automatic retention policy. No real addresses or inventory for this demo.

The two demo IDs use `fixtures.json` offline. For regular products the API and CLI use the storefront's `SHOPIFY_STORE_DOMAIN` (`*.myshopify.com`, set in the environment or `.env.local`) to look up just the variant ID through Shopify's public, tokenless Storefront API. No buyer details or offer amount are sent to Shopify. Failure to confirm current stock, USD currency or price blocks the action. The local simulator does not change Shopify inventory.

For regular products, `node scripts/offers.mjs inspect $ref` shows the variant ID. Set its minimum in `.offers-local/floors.json` as a full variant ID mapped to integer USD cents. A missing minimum permits intake, never a quote. Neither the existing cart nor the Collector’s List is part of offers.

An optional **read-only test-store** override uses `OFFERS_TEST_SHOP` (`*.myshopify.com`) and a dedicated `OFFERS_TEST_STOREFRONT_TOKEN` in both shells, only after approval. Use the same test shop as the storefront. This replaces both default sources; the demo page is unavailable. Incomplete configuration disables offers.

## Shopify boundary — issuance blocked

Admin GraphQL [2026-10 draftOrderCreate](https://shopify.dev/docs/api/admin-graphql/2026-10/mutations/draftOrderCreate) requires `write_draft_orders` and draft management rights. A future dedicated app would also need `read_orders` for matching a verified paid order. Candidate [DraftOrderInput](https://shopify.dev/docs/api/admin-graphql/2026-10/input-objects/DraftOrderInput): one `lineItems` entry with `variantId`, `quantity: 1`, line `appliedDiscount` for the difference, `presentmentCurrencyCode: USD`, `allowDiscountCodesInCheckout: false`, `acceptAutomaticDiscounts: false`, no reservation. Correlate an opaque reference via `customAttributes`, persist draft ID, check currency, line identity, quantity and discounted subtotal before considering `invoiceUrl`. Reconcile ambiguous creation by reference before retrying and verify linked order ID, payment status and merchandise amount against Shopify, not the browser.

**No documented hard expiry of an already-open invoice on quote expiry, revision or competing sale was established.** No real invoice adapter or payment webhook ships here. Local simulation cannot establish these guarantees. No markets enabled. Before launch obtain owner approval for shared transactions, operator access, data retention, reliable mail, monitoring, trusted deployment IPs, reconciliation and credentials. In an isolated store prove link invalidation and forwarding behavior, last-unit races, exact discount and stock decrement, shipping/tax, failed/duplicate/out-of-order payments, normal cart and subscriptions. If unenforceable, keep checkout off until the owner explicitly changes terms.

Run `node --test tests/offers.test.mjs tests/subscribers.test.mjs tests/contact.test.mjs`, `npx tsc --noEmit`, `pnpm prettier:check` and `pnpm build`. If pnpm 11 attempts to reinstall dependencies, use `pnpm --config.verify-deps-before-run=false run <script>`.
