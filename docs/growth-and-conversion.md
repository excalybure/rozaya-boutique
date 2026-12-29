# Growth, Traffic & Conversion Playbook

This document frames Rozaya Boutique's current traffic measurement, completed
SEO/trust/conversion improvements, open blockers, and prioritized next steps to
attract new customers and convert visits into sales.

## 1. Operating Principles

- **Prioritize buyer intent over vanity traffic.** Rozaya carries ~350+ curated,
  mostly one-of-a-kind vintage and fine jewelry pieces. High-intent shoppers
  searching for a specific maker, stone, metal, or era convert far better than
  broad social clicks.
- **Follow the sequence:** Measure cleanly → remove discovery & trust blockers →
  compound free/organic channels → run small, margin-bounded paid tests.
- **Judge spend by unit economics, not clicks.** Before any paid test, set a
  break-even cost per order from actual contribution margin (selling price minus
  item cost, payment/platform fees, packaging, and covered shipping).
- **Promote collections as well as individual pieces.** One-of-a-kind items sell
  out; linking external promotions (Pinterest, email, social) to collection
  pages keeps links productive over time. Sold items remain live with a **Sold**
  badge so inbound links do not dead-end.

## 2. Measurement Stack & Known Blind Spots

| Tool                                    | What it measures                                             | Current state & caveats                                                                                                                                                                                                                                                         |
| --------------------------------------- | ------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Google Analytics 4** (`G-TRN9M05P8C`) | Storefront visitors, landing pages, referrers, UTM campaigns | Installed via `lib/privacy/google-analytics.ts` (replaced earlier `GTM-NSQCMF95` container). Loads only after Shopify analytics consent; ad storage/personalization remain denied. Google consent warnings about denied ad signals are expected and do not stop visit counting. |
| **Google Search Console**               | Organic Google Search impressions, queries, clicks, indexing | Domain verified and `https://rozaya-boutique.com/sitemap.xml` submitted. Non-brand queries can still include team searches for specific products.                                                                                                                               |
| **Bing Webmaster Tools**                | Organic Bing/Yahoo/DuckDuckGo discovery                      | Imported from Google Search Console.                                                                                                                                                                                                                                            |
| **Google Merchant Center**              | Free-listing eligibility, product impressions, clicks        | Scheduled feed: `https://rozaya-boutique.com/feeds/google.xml` (label `ROZAYA-USD`).                                                                                                                                                                                            |
| **Shopify Analytics**                   | Checkout & order metrics only                                | **Shows 0 storefront sessions by design** because the public Next.js storefront on Vercel does not automatically report page views to Shopify. Zero there means uninstrumented storefront, not zero visitors.                                                                   |
| **Vercel Observability**                | Raw CDN HTTP requests                                        | Includes bots, images, and scripts—not human visitors. Vercel Web Analytics UTM reporting requires a paid tier, so GA4 is the primary free tool.                                                                                                                                |

### Measurement Blind Spots to Keep in Mind

1. **Checkout gap in GA4:** The storefront GA4 tag covers `rozaya-boutique.com`
   pages only, up to
   [checkout start](../marketing/measurement/README.md#shopping-events); it does
   **not** run on Shopify-hosted checkout. Verify end-to-end
   purchase conversion tracking on Shopify before funding paid acquisition.
2. **Internal team traffic:** On low baselines, owner/developer visits skew GA4.
   Use Vercel preview URLs for routine QA and configure a GA4 internal-traffic
   filter (tested first in Testing mode) for stable home/office IPs.
3. **Do not sum Search Console + Merchant Center clicks:** Their click counts
   can overlap across Google surfaces.

### Keeping storefront tests separate from discovery

- Use direct URLs and Search Console URL Inspection, not public Google searches
  or clicks on listings. Private browsing does not exclude test clicks.
- For routine QA, use local or preview URLs. The GA4 tag is consent-gated, not
  hostname-gated. Limit GA4 reports to the production hostname and decline
  analytics in a dedicated QA profile when not testing consent or analytics.
- For necessary production QA, note the date, time zone, pages and test actions
  without personal identifiers. For consented tests from a stable network,
  verify any approved internal traffic rule in GA4 Testing mode against a
  control visit before considering an active filter. Active exclusions discard
  matching events going forward; they do not clean historical reports or affect
  Search Console or Merchant Center.
- Compare equal complete periods, annotate test windows and report small counts
  as observed, not as unique shoppers. Do not subtract guessed test clicks or
  infer designer demand from isolated visits. Check for repeat non-brand
  exposure across pages and corroborate with non-test Shopify orders.

## 3. Foundations Already Completed

### Technical SEO & Feed Hygiene

- Canonical origin enforced at `https://rozaya-boutique.com` with 308 redirects
  from `www` and `rozayaboutique.com` aliases (`lib/seo.ts`, `next.config.ts`).
- Full-catalog pagination (30 products/page) and full-catalog `sitemap.xml`
  (removed the earlier 100-product Storefront API cutoff).
- Product metadata strips saved shop suffixes. Product and collection titles
  use `· Rozaya Boutique` only when the result fits within 70 characters;
  longer titles retain all listing details. Merchant feed titles are separate.
- `/contact` redirects permanently to the existing `/policies/contact-information`
  form and is omitted from the sitemap.
- Single-variant Schema.org `Offer` JSON-LD on product pages (`app/product/[handle]/page.tsx`) matching the Merchant Center feed's canonical URL, price,
  currency, availability, and condition.
- Feed condition mapping (`lib/merchant/feed.ts`): pre-owned grades
  (`condition:excellent`, `condition:very-good`, `condition:good`) and ungraded
  items default to Google's `used` condition; `condition:new` and
  `condition:refurbished` map directly.
- Legacy `/search/under-500` route removed; retired `/search/diamond` and
  `/search/gold-jewelry` redirect to Shop all.

### Catalog & Trust Cleanup (Post–Merchant Center Misrepresentation Audit)

- Removed false `Primary Stone: Diamond` metafield/tag values from diamond-cut
  and diamond-etched metal pieces.
- Filled all blank Shopify SEO page titles (retaining hallmarks like
  `925`/`S925`) and rewrote blank/truncated SEO meta descriptions to ≤160
  characters.
- Cleared unintended `Compare-at` prices across listings.
- Populated Specs metafields (`custom.*`) and published previously 0-channel
  products across Shopify channels.
- Populated verified Shopify gram weights for ~137+ items from listing
  descriptions (127 in bulk pass + 10 in subsequent publish pass).
- Published authentic `/about` page covering San Diego sourcing, hand
  inspection, acid/Presidium testing, and honest condition disclosure.
- Fixed Legal Notice placeholders, corrected support email to
  `support@rozaya-boutique.com`, added disclosure for digitally edited photo
  backgrounds, and aligned the **no change-of-mind returns** policy (with 7-day
  issue reporting + 30-day independent-appraisal guarantee) across Shopify
  policies, `/about`, and pre-checkout `ReturnPolicyNotice`.

### Storefront Conversion UX

- Sold items stay visible with a clear **Sold** badge and server-verified cart
  blocking, keeping search/social/Pinterest links alive and reinforcing
  scarcity.
- Product gallery supports up to 20 photos with a clean single-row thumbnail bar
  and a click-to-zoom lightbox including **Actual size (1:1)** for inspecting
  hallmarks, prongs, and condition.
- Homepage features a balanced 3×4 category grid plus a Collections directory
  menu so shoppers can jump straight to niche collections (Signed Costume
  Jewelry, Semi-Precious Gemstones, Vintage Bakelite, Art Deco, Victorian, Under
  $100, Jewelry Sets).

## 4. Open Blockers & Gaps

| Priority | Gap                                               | Why it matters for traffic/sales                                                                                                                                                                                                                                                                                                   |
| -------- | ------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **P1**   | **Google Merchant Center approval & feed health** | Confirm the Misrepresentation review cleared and track **eligible for free listings** vs. **not approved** items weekly. Free product placements are the highest-intent $0 channel for specific jewelry pieces.                                                                                                                    |
| **P1**   | **Remaining ~200+ zero-weight Shopify products**  | The feed adds 3 oz packaging to Shopify weight; items still at `0` emit `3.000 oz` (packaging only). Weigh remaining items (or verify matched weights) before relying on weight-based shipping rates or Google shipping diagnostics.                                                                                               |
| **P1**   | **Checkout conversion tracking**                  | GA4 currently measures storefront visits only. Verify order/purchase attribution across Shopify checkout before running paid ads.                                                                                                                                                                                                  |
| **P2**   | **Social proof & Google Customer Reviews**        | No reviews or Google Store Rating badge are live yet. Google Customer Reviews requires real post-purchase order details on Shopify's checkout confirmation flow (never paste placeholder snippets onto storefront pages). Linking established marketplace profiles (e.g., Etsy/eBay feedback) can also reinforce trust if desired. |
| **P2**   | **Unauthored image alt text**                     | ~2,000+ product images rely on fallback title/filename alt text. Writing descriptive alt text for cover photos and hallmark/detail shots improves Google Images discovery and accessibility.                                                                                                                                       |
| **P2**   | **Remaining listing polish**                      | Audit flagged ~22 short descriptions (<160 chars), repeated titles in body text, raw `Keywords:` blocks, and inconsistent singular/plural Shopify product types. Tightening high-value listings improves both SEO and buyer confidence.                                                                                            |
| **P3**   | **Missing-product soft-404 signal (Next.js PPR)** | Unpublished/invalid product URLs render `app/not-found.tsx` with `noindex` but can stream HTTP 200 under PPR. Monitor Search Console for soft-404 noise.                                                                                                                                                                           |

## 5. Prioritized Growth Playbook

### Phase 1 — Free, High-Leverage Execution (Current Focus)

1. **Weekly 15-minute metrics pulse:** Record:
   - Merchant Center: approved/eligible items, free-listing impressions, clicks,
     top products.
   - Search Console: indexed pages, non-brand queries with impressions/clicks,
     top landing pages.
   - GA4: users, landing pages, traffic sources / UTM campaigns.
2. **Upgrade the top 20 listings first (not all 350 at once):** Pick in-stock,
   higher-margin pieces (or pieces already earning impressions in Search
   Console/Merchant Center). Ensure:
   - Search-friendly title with metal, purity/hallmark (`925`, `14K`), stone,
     era/maker, and jewelry type.
   - Complete Specs table (`custom.*` metafields), verified weight, exact
     dimensions/ring size, clasp/closure details, and honest condition notes.
   - Clear cover photo + at least one scale or hallmark detail shot with
     authored alt text.
3. **One free weekly distribution push with UTM links:**
   - **Pinterest (top free fit for vintage jewelry):** Turn existing product
     photos into pins linking directly to high-intent collection pages (e.g.,
     `/search/signed-costume-jewelry`, `/search/art-deco`,
     `/search/semi-precious-gemstones`, `/search/vintage-bakelite`,
     `/search/under-100`) or standout pieces with UTMs such as
     `?utm_source=pinterest&utm_medium=social&utm_campaign=signed-costume`.
   - **Opted-in email / social bio:** Share a concise "3 new finds" spotlight
     pointing to collection URLs with UTMs, measured by GA4 **Traffic
     acquisition** and landing-page engagement—not likes.
4. **Product-page conversion audit:** Verify that shoppers landing directly on a
   product page from Google immediately see trust anchors (tested materials,
   actual item photographed, clear shipping/return & 30-day appraisal promise,
   easy path to browse the parent collection if the piece is sold or not their
   size).

### Phase 2 — First Paid Test (Only After Eligibility + Checkout Tracking)

- **Channel:** Google Shopping on **10–20 approved, in-stock, higher-margin
  pieces** (favoring categories that can be replenished or that lead buyers into
  deep collections).
- **Guardrails:** Small fixed test budget (e.g., $5–$10/day for 14 days;
  $70–$140 total) with an explicit break-even CPA calculated from net margin.
- **Decision rule:** If relevant clicks produce no add-to-carts, fix pricing,
  photos, shipping clarity, or landing-page trust before increasing spend.
