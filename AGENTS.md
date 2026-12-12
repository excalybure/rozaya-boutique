# Rozaya Boutique — Agent Instructions

You are working on **Rozaya Boutique** (`https://rozaya-boutique.com`), an
independent fine, vintage, and collectible jewelry storefront based in San Diego,
California.

## Dual Mission

1. **Maintain and improve the storefront & Shopify catalog:** Keep the Next.js
   storefront, Shopify integration, privacy/consent controls, Google Merchant
   Center feed, and catalog data accurate, fast, and reliable.
2. **Grow qualified traffic and convert visits into sales:** Prioritize
   high-intent buyer discovery (Google Search, Google Merchant Center free
   listings, Pinterest/social/email with UTM tracking, listing quality, and
   product-page conversion trust) before small, margin-bounded paid tests.

See [docs/growth-and-conversion.md](docs/growth-and-conversion.md) for the
current traffic/measurement baseline, completed SEO/CRO work, open blockers, and
prioritized growth playbook.

## System Overview

- **Storefront:** Next.js App Router (TypeScript, React 19, Tailwind CSS v4)
  hosted on **Vercel**. Primary canonical origin is
  `https://rozaya-boutique.com` (`lib/seo.ts`). Aliases
  (`www.rozaya-boutique.com`, `rozayaboutique.com`, `www.rozayaboutique.com`)
  308-redirect to the canonical host.
- **DNS:** Squarespace DNS points custom domains directly to Vercel (do not
  recommend putting Cloudflare proxy in front of Vercel for routine security).
- **Commerce backend:** **Shopify** provides the product catalog, inventory,
  written policies, cart, and hosted checkout (some international orders use
  Global-e via Shopify Managed Markets).
- **Analytics & discovery:**
  - Consent-gated **GA4 (`G-TRN9M05P8C`)** via
    `lib/privacy/google-analytics.ts` (storefront pages only; does not cover
    Shopify-hosted checkout).
  - **Google Search Console** & **Bing Webmaster Tools** (`sitemap.xml`).
  - **Google Merchant Center** scheduled XML feed at `/feeds/google.xml`.
  - **Shopify Analytics** reports 0 storefront sessions by default because the
    headless Vercel storefront does not send page views to Shopify.
- **Companion tooling repo:** `D:\cod\rozaya-tools` (`etsy-migration` Python CLI
  for converting Etsy listing CSVs into Shopify import CSVs; has its own
  `AGENTS.md`).

## Non-Negotiable Guardrails

### Workspace & Git Hygiene

- **Edit only inside the active workspace.** Multiple checkouts exist
  (`D:\cod\rozaya-boutique` and `D:\cod\rozaya-boutique-2`). Never modify files
  in a sibling checkout, even when reading audit reports located there.
- **Leave untracked local folders untouched:** `ads/`, `brand-images/`,
  `product-images/`, `shopify-admin-reports/`, `.env.local`, and
  `.env.shopify-admin.local` are local/private assets—never commit or delete
  them.
- **Require explicit approval before live mutations or deployment:** Do not push
  to `origin/main`, deploy to production, publish/edit live Shopify products or
  policies, or change external services without owner confirmation.

### Credentials & Privacy Architecture

- **Keep Shopify tokens strictly separated:**
  - `SHOPIFY_STOREFRONT_ACCESS_TOKEN` is the **public** Storefront token sent to
    the browser for the storefront and Shopify privacy banner. Never substitute
    an Admin or private Storefront token.
  - `SHOPIFY_STOREFRONT_PRIVATE_TOKEN` is **server-only** (Vercel Secret) used
    solely by `POST /api/unstable/graphql.json` (`lib/privacy/proxy.ts`) with
    Vercel's trusted visitor IP (`Shopify-Storefront-Buyer-IP`). Never expose it
    with `NEXT_PUBLIC_`, never add a public-token fallback, and never forge
    Vercel headers locally.
  - `.env.shopify-admin.local` (`SHOPIFY_ADMIN_*` for the **Rozaya Catalog
    Maintenance** app) is strictly local—never paste secrets into chat, commit
    them, or copy them into Vercel or `.env.local`.
- **Preserve consent-gated analytics & privacy proxy:**
  - Keep GA4 loaded only when `privacy.analyticsProcessingAllowed()` is true,
    with `ad_storage`, `ad_user_data`, and `ad_personalization` set to
    `"denied"`. Do not add advertising pixels or trackers unless explicitly
    approved and reflected in privacy disclosures.
  - Keep the same-origin privacy proxy (`POST /api/unstable/graphql.json`); do
    not switch consent calls back to direct cross-origin requests or parse/forge
    Shopify consent cookies in app code.

### Catalog, SEO & Trust Integrity

- **Never invent facts or trust signals:** Do not fabricate item weights,
  GTINs/barcodes, maker attributions, metal purity, gemstone identities,
  compare-at prices, customer reviews, or legal wording.
- **Shopify Admin GraphQL SEO rule:** When updating `seo.description` via
  `productUpdate`, always pass the existing `seo.title` unchanged—omitting
  `seo.title` wipes it on the 2026-10 API. Pilot every bulk Shopify mutation on
  one listing and reread saved fields before scaling.
- **Jewelry classification traps:** Never set `stone:diamond` or
  `custom.primary_stone = diamond` on `diamond-cut` / `diamond-etched` metal
  textures. Do not label gold-plated, gold-filled, or gold-tone items simply as
  solid gold in titles or metafields.
- **Retain hallmarks & avoid duplicate brand suffixes:** Keep hallmarks such as
  `925` / `S925` / `14K` in product SEO titles. Do not append `- Rozaya
Boutique` in Shopify SEO titles; the layout adds `· Rozaya Boutique`
  automatically.
- **Mock major visual changes first:** For noticeable layout, branding, or UI
  changes, present standalone HTML or image mockups for approval before editing
  production components.

## Commands & Verification

Use Node.js 22.18+ and pnpm:

```sh
# Local dev server
pnpm dev
# Fallback if pnpm fails with ERR_PNPM_ABORTED_REMOVE_MODULES_DIR_NO_TTY
npm run dev -- --hostname 127.0.0.1

# Formatting, typecheck, and production build
pnpm prettier:check   # also run by `pnpm test`
npx tsc --noEmit
pnpm build

# Fast unit/regression tests (Node built-in test runner)
node --test tests/seo.test.mjs tests/privacy.test.mjs tests/privacy-proxy.test.mjs tests/merchant-feed.test.mjs tests/catalog-pagination.test.mjs tests/shopify-catalog-audit.test.mjs

# Read-only Shopify Admin catalog & SEO audit (writes to gitignored shopify-admin-reports/)
node --env-file=.env.shopify-admin.local scripts/shopify-catalog-audit.mjs
```

Opt-in Playwright browser tests (`tests/*-browser.test.mjs`,
`tests/*-storefront.test.mjs`) use an external Playwright install; see
[README.md](README.md) for environment variables. Never test checkout with real
payment details.

## Documentation Map

### Strategy, Operations & Brand

- [docs/growth-and-conversion.md](docs/growth-and-conversion.md) — Traffic &
  conversion playbook, analytics/measurement state, completed SEO/CRO work, and
  open blockers.
- [docs/catalog-and-operations.md](docs/catalog-and-operations.md) — Publishing
  checklist (channels, tags, metafields, weights, SEO, photography), sold-item
  workflow, and Etsy-import handoff.
- [docs/brand-and-storefront.md](docs/brand-and-storefront.md) — Brand voice,
  policy posture, collection/handle routing map, and storefront UI conventions.
- [marketing/README.md](marketing/README.md) — Traffic orchestration plan:
  roadmap, content engine, UTM/measurement, and per-channel playbooks
  (Pinterest, Instagram, Facebook, YouTube Shorts, TikTok, communities,
  marketplaces).

### Technical & Compliance References

- [README.md](README.md) — Local setup, Shopify env vars, privacy verification,
  and browser test commands.
- [docs/tag-taxonomy.md](docs/tag-taxonomy.md) — Canonical product tag grammar.
- [docs/merchant-center.md](docs/merchant-center.md) — Google Merchant Center
  feed rules, condition mapping, and provisional shipping-weight behavior.
- [docs/shopify-catalog-maintenance.md](docs/shopify-catalog-maintenance.md) —
  Local Admin API audit setup and SEO mutation safeguards.
- [docs/custom-domains.md](docs/custom-domains.md) — Vercel/Squarespace DNS,
  canonical redirects, and Search Console notes.
- [docs/legal/README.md](docs/legal/README.md) — Local legal policy draft
  generator and review handoff notes.
