# Google Merchant Center

## Microsoft Merchant Center compatibility

Use `https://rozaya-boutique.com/feeds/bing.xml` for Microsoft's daily URL
download. It shares Google's catalog and reviewed title text but always emits
`g:title`. Keep Google on `/feeds/google.xml` for its structured title disclosures.
Before switching, compare IDs and title text across both feeds. After a new
download, check Microsoft Diagnostics for missing titles and compare active
offers against the current catalog, not a historical inventory count.

## Scheduled product feed

In Merchant Center, select **Add products from a file → Enter a link to your
file**, and use:

```text
https://rozaya-boutique.com/feeds/google.xml
```

The feed is public product data and requires no username or password. Daily
scheduled fetching is a starting point, not real-time stock synchronization.
The route queries Shopify anew on each request with `no-store` on both upstream
requests and the response. Google still needs to fetch and process changes.
One-of-a-kind inventory can sell between fetches; review Merchant Center's
automatic item updates and diagnostics, and consider more frequent updates or a
Merchant API integration if the scheduled delay is unacceptable.

The route is independent of the SEO sitemap. It paginates the full Shopify
Storefront catalog instead of using the existing 100-product storefront query.
On November 16, 2026, the owner confirmed that all 323 storefront-accessible
products were real inventory intended for Google listings. That confirmation
does not certify Google's product-policy eligibility, identifiers, image quality,
shipping settings, or international restrictions.

## Data and inclusion rules

- Only products accessible through the configured Shopify Storefront/Headless
  channel are read. Draft/unpublished products outside that channel are not
  exposed by this feed.
- The existing `nextjs-frontend-hidden` tag excludes a product. Add the explicit
  `google-shopping-exclude` tag to hide a product from this feed without hiding
  it from the storefront. An intentionally empty catalog can produce an empty
  feed; a wholly invalid catalog fails instead.
- The current storefront displays the maximum product price, not the selected
  variant's price. Until that landing-page behavior is revised and verified,
  products with multiple variants are excluded with a diagnostic reason. All
  323 products inspected at implementation had exactly one variant.
- Stable item IDs are `shopify_` followed by the Shopify variant's numeric ID.
  They do not change when titles or SKUs change.
- Landing links use `https://rozaya-boutique.com/product/<encoded-handle>`.
  Preview hosts and Shopify's theme URLs never become product landing links.
- Product title, plain-text description, featured image, product type, variant
  price and sale availability come from Shopify. Out-of-stock items remain in
  the feed with `out_of_stock`; they are not relabeled as available.
- The featured image remains the required `image_link`. The first 11 Shopify
  gallery candidates can supply up to ten `additional_image_link` elements in
  source order. The feed skips invalid URLs, the featured URL and later
  duplicates after URL normalization. No usable gallery link means the
  attribute is omitted, not that the item is excluded.
- Known singular/plural jewelry product types share one plural feed label.
  Exact Shopify types determine category unless a reviewed offer corrects it
  (e.g. Jewelry Sets, category 6463). No automatic title keyword matching.
- `lib/merchant/listing-reviews.mjs` contains feed-only exceptions keyed by
  variant digits. Only use explicit listing evidence for the maker, material,
  type, fit and other details. Keep component and plating qualifiers. Never
  treat a crystal supplier, hallmark alone or store vendor as the maker.
  After reviewing the current `getMerchantProducts` record, use `reviewSource`
  from `feed.ts` for its source fingerprint. Copy, type, metal or stone changes
  invalidate the exception until re-reviewed; inventory and prices stay live.
  AI-edited titles use [structured_title](https://support.google.com/merchants/answer/6324415)
  instead of `title`, with `trained_algorithmic_media`. Reconcile both formats.
- A product page with exactly one variant publishes a single Schema.org `Offer`
  with its canonical product URL and the variant's price, currency and
  availability. The feed is unchanged by this markup.
- The feed explicitly requests US/English Shopify context and requires positive
  USD prices with at most two decimal places. It does not round another
  currency or invent a country-specific price.
- The catalog is pre-owned, so a product without a recognized condition tag is
  sent to Google as `used`. The grades `condition:excellent`,
  `condition:very-good`, and `condition:good` also map to `used`.
  `condition:new`, `condition:used`, and `condition:refurbished` map directly.
  Unrecognized tags don't override a recognized tag. Recognized tags that map
  to different conditions still exclude the item from the feed. Product pages
  use the same condition for their label and offer structured data.
- No brand, GTIN, MPN, `identifier_exists=no`, shipping rate, tax amount, gender,
  age group, material or Google product category is invented. The current
  catalog has no barcodes, all vendor values are the reseller's name, and maker
  fields require review. In particular, absence of a barcode does not establish
  that an identifier was never assigned. Google may flag missing attributes or
  limit visibility; review actual manufacturer identifiers before adding them.
- Eligible jewelry can emit `material` or nested `product_detail` from the
  storefront's verified metal and primary-stone specifications. Conflicting
  sources suppress the affected fact only; local diagnostics do not exclude an
  otherwise eligible item. See the Phase 4 mapping below.
- A reviewed Shopify description can end with a single specifications paragraph,
  e.g. `Specifications: Material: Sterling Silver · Color: Red.` Use a single
  `Color` field with one to three approved color names, primary first, separated
  by `/`. Omit uncertain values. Never infer from styling suggestions, patterns,
  stone identities or metal alone. Keep this paragraph current when editing an
  item: its color supplies `g:color`. The original red coral pilot retains its
  verified fallback until a specifications paragraph is present. Compare the
  processed attribute and the description recommendation separately by offer ID.
- Text is XML-escaped and limited to Google's title/description lengths. XML
  control characters and unpaired surrogates are removed. No AI-generated text
  is introduced by the feed; merchants must still accurately label any
  AI-generated source assets as required by Google.

## Shipping weights: provisional until inventory weights are corrected

The owner confirmed the standard prepared empty package weighs **3 oz** and
that Shopify product weights should represent jewelry alone. Both the
Storefront API and Shopify Admin currently report **zero weight for all 323
variants**. The owner explicitly chose to defer weighing and use these stored
values provisionally. These are not verified packed shipment weights.

The feed now emits `shipping_weight` as **stored Shopify item weight + 3 oz**.
It converts Shopify grams, kilograms, ounces and pounds to ounces, rounds upward
to 0.001 oz, and enforces Google's imperial 2,000 lb limit. It does not change
Shopify product weights, package settings or checkout rates. A corrected Shopify
weight will appear in the next feed fetch without another code deployment.

A stored zero produces **3.000 oz**, which represents packaging only and can
understate actual shipment weight. `X-Merchant-Feed-Zero-Weights` and server
warnings count included items with zero stored weight. Missing, negative,
non-finite or unsupported weights are excluded with diagnostics rather than
silently treated as zero. Do not describe carrier rates based on these values
as validated, or assume Google's shipping-policy acceptance guarantees their
accuracy. Correct the item weights and recheck checkout/Google rates later.

The standard-package assumption must be reviewed for products or combined
orders needing different packaging. No unverified dimensions, carrier service,
dispatch ZIP, shipping fee or discount is introduced by this calculation.

Missing required attributes, invalid images/prices/IDs and unsupported variants
produce explicit exclusion diagnostics. HTTP response headers
`X-Merchant-Feed-Items` and `X-Merchant-Feed-Excluded` expose the counts; server
logs list excluded product IDs and reasons. Unexpected errors, configuration
failures, upstream HTTP/GraphQL failures, stalled pagination and duplicate IDs
fail the request with HTTP 503 rather than returning a partial or invalid empty
feed. Credentials and upstream error details are not returned in the response.

## Merchant Center setup still required

Deploying this endpoint does **not** verify or claim a Merchant Center website,
submit a data source, configure shipping/returns, approve products, or enable an
advertising campaign.

1. Confirm Merchant Center has verified and claimed `rozaya-boutique.com`.
2. Submit the feed URL without authentication. Use English and a stable feed
   label (for example, `ROZAYA-USD`). Do not replace an existing source without
   reviewing duplicate-item and account-linking effects.
3. Choose intended destination countries. The owner intends worldwide shipping,
   but each selected market still needs accurate shipping costs, handling and
   transit times, return settings and product eligibility. The onboarding screen
   initially selected Canada, the United Kingdom and the United States; that is
   not evidence that those settings have been validated.
4. Set up free listings. Do not start paid campaigns or add ads billing merely to
   complete free-listing setup. "All marketing methods" on a data source does
   not itself create or fund a campaign.
5. Review Google's fetch results and product diagnostics. Feed validation is not
   Google approval, and approval does not guarantee impressions or ranking.

## Verification

```sh
node --test tests/merchant-feed.test.mjs tests/seo.test.mjs tests/privacy.test.mjs tests/privacy-proxy.test.mjs
node node_modules/next/dist/bin/next build --webpack
```

With the production-mode app running, fetch `/feeds/google.xml` and validate the
body with an XML parser, including the Google namespace, unique IDs, count,
required attributes, canonical landing links and current Shopify prices/stock.
Check HTTP 200, XML content type, `Cache-Control: no-store`, no credentials or
session cookies in the response, and no unexpected exclusions. Follow a sample
of landing/image links and verify visible prices and pre-owned condition. Also
verify an unconfigured or failing upstream responds with non-200 status, not a
successful empty catalog. No order, payment or Google submission is needed for
these checks.

Opt-in browser checks use externally installed Playwright, like the existing
SEO/privacy suites. Set `MERCHANT_PLAYWRIGHT_MODULE` to its `index.mjs`,
`MERCHANT_BROWSER_EXECUTABLE` to your browser executable and
`MERCHANT_TEST_BASE_URL` to the running app (default `http://localhost:3015`).
Optionally set `MERCHANT_EXPECTED_ITEMS` to the independently observed current
catalog count. `MERCHANT_EXPECTED_ZERO_WEIGHTS` and
`MERCHANT_EXPECTED_SHIPPING_WEIGHT` can check an explicitly expected provisional
snapshot (initially `323` and `3.000 oz`). Run
`node --test tests/merchant-feed-browser.test.mjs`. The tests
parse the actual XML, check all items, and compare sampled product pages and
their `Offer` markup with the feed (including both stock states when present).
They check image links without adding to cart or submitting anything to Google.
For each sampled item they check the primary and, when present, the first
additional image response.
For a publicly reachable deployment, check representative product URLs with
[Google's Rich Results Test](https://search.google.com/test/rich-results).

## Reproduce the local catalog coverage report

From the repository root with Node 22.18+ and `pnpm install` completed:

```sh
node --env-file-if-exists=.env.local scripts/merchant-coverage.mjs
node --test tests/merchant-feed.test.mjs tests/merchant-coverage.test.mjs
```

The audit GETs the public RSS feed and uses the existing public Storefront
configuration for a US/English, ID-ordered read-only GraphQL query. The query
pages at 50 products with audit-only metafields, barcodes and selected options.
The production query pages at 100 without those audit-only fields; both read
the same bounded gallery, metal and primary-stone metafields, and use
`buildMerchantFeed` for selection. The CLI prints JSON with aggregate counts
and local review handles/reasons only. Keep handle lists local; do not check in
reports, Shopify responses or RSS dumps. No Admin access, uploads or catalog
changes are needed.

- An unconfigured Storefront is reported as `not configured`; the public RSS
  may still be measured. An attempted source that fails is reported as `failed`
  and exits nonzero, without partial totals or upstream details. The fixture
  tests work offline and are not evidence of live coverage.
- Coverage uses eligible products except pre-selection weight counts, which
  use all sampled variants (up to two per product, with truncation counted).
  Exclusions retain the production reason even if a different weight issue is
  also observed. A stored zero with a supported unit is not a missing weight.
- Tags count exact documented values per dimension in [the tag taxonomy](tag-taxonomy.md).
  The seven [`custom.*` metafields](catalog-and-operations.md) distinguish
  nonblank, explicitly blank, unavailable response fields and Shopify `null`
  (unset or not Storefront-visible; the API does not distinguish them).
  Conflicts flag exact comparable tag/metafield disagreements or `no-stone`
  alongside a recognized stone tag. Flags need review: they do not prove which
  source is correct or establish purity, gem identity or manufacturer brand.
- Gallery counts valid, distinct URLs beyond the featured image in the first
  11 candidates. `pageInfo.hasNextPage` separates truncated from complete
  samples, including samples with no usable additional image. URL checks do not
  prove the images are fetchable or meet Google's image policies.
- Size coverage checks explicit `Size` or `Ring Size` selected options only.
  Barcode coverage checks presence and repetition, not verified GTINs. No
  structured demographic source, verified manufacturer GTIN/MPN, or measured
  packed weight is available to this audit. Maker presence is not verification;
  do not infer maker from vendor or measurements from free text.
- RSS counts nonempty direct Google-namespace attributes once per item. An
  omitted field has zero coverage. The joined-heading count is items whose
  description has `Measurements:` immediately after a non-whitespace character.
  The exact `3.000 oz` body count and the public stored-zero header are reported
  separately. ID-set differences are counts only. Requests are separate reads,
  not a transactional snapshot; compare dates and investigate differences.

### Phase 1 baseline — 2026-12-18 UTC

Sources: public `https://rozaya-boutique.com/feeds/google.xml` (HTTP 200), and
the configured Shopify Storefront read (7 audit pages). Both sources returned
**344 items, 344 unique IDs, 0 missing/duplicate IDs, 184 joined Measurements
headings and 206 `3.000 oz` weights**. No IDs occurred on only one side. The
public headers reported 344 items, 0 exclusions and 206 stored zeros. The local
report saw 344 products, no exclusions, 138 positive and 206 zero stored weights
both before and after selection, and no truncated variant samples. All ten
populated fields had 344 items on both sides: `id`, `title`, `description`,
`link`, `image_link`, `availability`, `price`, `condition`, `shipping_weight`,
and `product_type`. No other Google attributes were emitted.

| Eligible source                                                |          Observed coverage |
| -------------------------------------------------------------- | -------------------------: |
| Tags: jewelry / category (also jewelry + category)             |                  344 / 334 |
| Tags: metal / stone / era / style / condition                  | 273 / 158 / 178 / 34 / 326 |
| Nonblank metafields: metal / primary_stone / carat_total / era |        315 / 186 / 0 / 193 |
| Nonblank metafields: circa / maker / provenance                |                12 / 28 / 9 |
| Comparable conflicts: metal / primary_stone / era              |                 13 / 1 / 2 |
| Usable additional gallery candidate                            |                        344 |
| Gallery complete / truncated                                   |                    343 / 1 |
| Nonblank explicit size option / barcode                        |                      0 / 0 |

The remaining metafield results were Shopify `null`, not confirmed blank
values; no requested fields were omitted. The pre-change and Phase 1 feed
builders produced identical XML and diagnostics on the same live base inputs
(344 → 344; 0 exclusions, 206 zero weights). The unchanged base query completed
in four 100-product pages and rendered the same feed as the expanded query.

Reviewed the current Google data specification and its linked description,
classification, additional-image, jewelry attribute, identifier and
shipping-weight rules. Phase 1 deliberately makes no mapping changes. Later
phases must confirm exact taxonomy IDs, review conflicting source facts and
verify raw maker evidence before mapping brand. The expanded gallery query at
production page size, public landing-page and image spot checks, actual packed
weights and checkout quote verification remain release gates. The 50-product
audit query and the existing 100-product base query do not validate the proposed
production gallery query. None of these counts establishes Merchant Center
approval or listing performance.

### Phase 2 classification and description check — 2026-12-18 UTC

Google's [product data specification](https://support.google.com/merchants/answer/7052112)
and linked [category](https://support.google.com/merchants/answer/6324436),
[product type](https://support.google.com/merchants/answer/6324406), and
[description](https://support.google.com/merchants/answer/6324468) rules were
checked against the [en-US taxonomy](https://www.google.com/basepages/producttype/taxonomy-with-ids.en-US.txt)
(published version `2021-09-21`). Submit one numeric category ID for an exact
match. Match known types case-insensitively after whitespace cleanup; keep
unrecognized types as Shopify text (with the existing cleanup and 750-character
limit) without guessing a category.

| Observed Shopify types (count) | Feed `product_type` | Google taxonomy leaf and ID   | Items |
| ------------------------------ | ------------------- | ----------------------------- | ----: |
| Bracelet (80), Bracelets (8)   | Bracelets           | Bracelets (`191`)             |    88 |
| Brooch (7)                     | Brooches            | Brooches & Lapel Pins (`197`) |     7 |
| Chain (1)                      | Chains              | Omitted                       |     1 |
| Earrings (101)                 | Earrings            | Earrings (`194`)              |   101 |
| Necklace (99), Necklaces (14)  | Necklaces           | Necklaces (`196`)             |   113 |
| Pendant (13)                   | Pendants            | Charms & Pendants (`192`)     |    13 |
| Ring (17), Rings (4)           | Rings               | Rings (`200`)                 |    21 |

All listed leaves are under `Apparel & Accessories > Jewelry`. An explicit
`Pendant` matches Charms & Pendants, not Necklaces, even when both tags appear.
`Chain` has no exact jewelry leaf: the one observed example carried `chain`,
`necklace`, and `pendant` tags, so neither Necklaces nor Charms & Pendants was
assigned. Compound and unsupported types are not classified by substring.

The production query reads Shopify's plain-text `description`. In a read-only
comparison with `descriptionHtml`, all 184 fused `Measurements:` headings
followed a paragraph boundary (182) or a line break (2). The feed restores a
space before the joined heading, then runs `plainText` and applies the
5,000-character description limit. The repair does not rewrite measurements,
Shopify content, SEO metadata, or the HTML shown on the storefront.

To reproduce, run the coverage and fixture commands above. For a same-input
comparison, read the catalog once through `getMerchantProducts` at its default
page size, pass the same ordered array to the pre-Phase-2 and current
`buildMerchantFeed`, and parse both XML strings in namespace-aware mode. Compare
counts, exclusions, stored zeros, ordered IDs and all item fields except the
three attributes changed here; check that description changes only insert
heading separators (subject to the existing length limit). Keep inputs in
memory and report aggregates only.

The production-size query returned pages of 100 / 100 / 100 / 44. Parsed XML
had **344 → 344 items and unique IDs**, with unchanged ordered IDs and all other
fields, **0 exclusions**, and **206 stored zeros** on both sides. Joined headings
fell from **184 → 0** (184 descriptions changed only by inserted spaces);
category coverage rose from **0 → 343**. The public RSS feed still had 184
joined headings and matched the local ID set and stored-zero count. The local
production-mode route returned HTTP 200, XML, and `Cache-Control: no-store`
without a session cookie; its parsed counts matched the new builder. Seven
public product pages sampled across the type groups returned HTTP 200 with the
expected canonical URL; six matching repaired descriptions showed the heading
in the page HTML. This was a spot check, not an exhaustive browser audit.
Recheck public RSS after an approved release; Merchant Center acceptance and
the remaining gallery, weight and checkout gates are not established here.

### Phase 3 gallery photography check — 2026-12-18 UTC

Google's [product data specification](https://support.google.com/merchants/answer/7052112)
and [additional image link rules](https://support.google.com/merchants/answer/6324370)
allow up to ten additional images as repeated XML elements, each with a URL of
at most 2,000 characters. The feed applies the same URL validation as for the
primary image: absolute HTTP(S), no embedded credentials, and at most 2,000
characters after normalization. Shopify's gallery `pageInfo.hasNextPage`
identifies an incomplete sample; the feed does not fetch beyond 11 candidates.

The old and expanded queries both returned complete ID-ordered pages of
**100 / 100 / 100 / 44**, with exactly the same ordered product IDs. The page
size and cursor safeguards did not change. On the same expanded-query inputs,
the two builders produced **344 → 344 unique items in the same order**, with
**0 exclusions** and **206 stored zeros** on both sides. Removing only the new
elements made the XML byte-identical to the previous builder's output.

Usable additional-image coverage rose from **0/344 to 344/344**, with **1,653
links** emitted (1–10 per item; one item had ten). These are counts from the
first 11 candidates: 343 samples were complete and one was truncated. Eight
public additional-image URLs sampled across the ordered catalog returned HTTP
200 with `image/jpeg` on HEAD. This proves sample reachability, not exhaustive
reachability, visual quality, or Google acceptance. The public RSS still
contained no additional-image elements; recheck it after an approved release.

The local production route returned HTTP 200, XML, and `Cache-Control: no-store`
without a session cookie. Both opt-in browser tests passed on rerun; the first
run saw two identical canonical tags on one product page, which caused the
landing-page test's strict selector to fail. The gallery change does not edit
product-page metadata or feed landing links.

To reproduce, use the configured Storefront access and call
`getMerchantProducts` with its default selection; record response page sizes
and compare ordered product IDs to a read with the pre-Phase-3 query. Pass the
same expanded catalog to both feed builders in memory and compare XML after
removing only the new elements, as well as counts and exclusions. Parse the
new RSS in namespace-aware mode, count links per item, compare them to the
first 11 candidates, and sample public URLs with HEAD. The fixture and local
production-mode commands above verify XML behavior and route delivery; the
coverage audit reports truncated samples independently. Keep only aggregates.

### Phase 4 jewelry attribute check — 2026-12-18 UTC

Checked Google's [product data specification](https://support.google.com/merchants/answer/7052112)
and linked [material](https://support.google.com/merchants/answer/6324410),
[product detail](https://support.google.com/merchants/answer/9218260),
[color](https://support.google.com/merchants/answer/6324487),
[gender](https://support.google.com/merchants/answer/6324479),
[age group](https://support.google.com/merchants/answer/6324463),
[brand](https://support.google.com/merchants/answer/6324351),
[size](https://support.google.com/merchants/answer/6324492),
[pattern](https://support.google.com/merchants/answer/6324483), and
[product highlight](https://support.google.com/merchants/answer/9216100) rules.

| Attribute                          | Evidence and mapping                                                                                                                                                                                                                                                                                                                                                | Phase 3 → Phase 4 items |
| ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------: |
| `material`                         | Emit only observed, standalone `custom.metal` values approved by the mapping, including `Gold Plated` and `Gold Filled` as written. Do not invent a substrate, purity, or order of constituents. True multi-material values would require a confirmed primary and up to two secondary materials in one slash-delimited value; this phase does not infer that order. |                 0 → 239 |
| `product_detail`                   | Use visible `custom.primary_stone`, or qualified metal construction/finish not represented by `material` (e.g. `Stainless Steel (inner band)` or `Silver Tone`). Keep stone treatments and metal qualifiers; do not duplicate `material`.                                                                                                                           |   0 → 180 (185 details) |
| `color`                            | No verified storefront color field. Four undocumented color tags included three unspecified `two-tone` values. Do not derive colors from metal, gemstones, titles, or photos.                                                                                                                                                                                       |                   0 → 0 |
| `gender`, `age_group`              | No documented source. Do not default demographics.                                                                                                                                                                                                                                                                                                                  |              0 → 0 each |
| `brand`                            | The 28 maker values are not verified manufacturer brands; vendor is the reseller.                                                                                                                                                                                                                                                                                   |                   0 → 0 |
| `size`                             | No explicit size option was present; size is not a US free-listings requirement for these jewelry categories. Do not parse description measurements as a US ring size.                                                                                                                                                                                              |                   0 → 0 |
| `pattern`, `product_highlight`     | No supported explicit source and no applicable variant requirement; do not convert styles, names or prose. Other Specs (including era, circa and provenance) remain on the landing page; no carat-total values were present.                                                                                                                                        |              0 → 0 each |
| `gtin`, `mpn`, `identifier_exists` | No verified manufacturer identifiers; absence of a code does not establish that one was never assigned.                                                                                                                                                                                                                                                             |              0 → 0 each |

The mapping accepts visible Specs for exact jewelry types or items explicitly
tagged `jewelry`. Tags are never a source of facts: they only check the Specs.
When metal tags are present, all must agree with the cleaned, normalized metal
value. For stones, an exact matching tag may coexist with secondary stone tags,
but `stone:no-stone` alongside a gem claim suppresses the claim. A mismatched
qualifier is sent for review rather than silently reconciled. The same applies
to singular or plural diamond claims alongside diamond-cut or diamond-etched
wording. Unqualified gold or sterling silver claims are withheld for review
when the title or description indicates a finish or layered metal. Explicit
Gold Plated and Gold Filled values retain their qualifiers. The original local
mapping flagged 60 metal and 17 primary-stone discrepancies, including possible
component or synonym cases; these broader counts are not corrections or a
replacement for Phase 1's exact comparable-tag counts. Metal is limited to 200
characters; repeated XML details use Google-namespaced `section_name`,
`attribute_name`, and `attribute_value`, conservatively limited to 150 Unicode
characters for the logical detail. Oversized values are omitted, not truncated.

`coverage.missingRequired` and the local handle/reason list flag the three US
Apparel & Accessories free-listings gaps (`color`, `gender`, `age_group`: 344
each). The audit flags any new item without a verified brand (none in this
read), and flags non-new items with maker evidence for review rather than
assuming all used pieces have a brand. No feed items were dropped for these
gaps. Eligibility here is local selection, not Google approval.

To reproduce, run the coverage and fixture commands above. Call
`getMerchantProducts` with the default selection and with the pre-Phase-4
query (without the two Specs aliases). Both live reads completed in **100 /
100 / 100 / 44** with identical ordered product IDs. Pass the same expanded
array to both feed builders in memory; removing only `material` and
`product_detail` from the new XML made it byte-identical to Phase 3. Both had
**344 unique items, 0 exclusions, and 206 stored zeros**. The audit query
agreed on ordered item IDs and attribute coverage. Eight public landing-page
samples returned HTTP 200 and the expected canonical link; visible Details
matched the Shopify metal/stone data for plain, plated, filled, karat, tone,
component, dyed stone, and withheld-conflict examples. No landing markup was
changed. Published RSS still had zero coverage of both new fields. Recheck
public RSS and Merchant Center diagnostics after owner-approved release; the
owner still needs to verify missing attributes and manufacturer evidence.

### Phase 5 catalog review workflow

Run the local audit with existing public Storefront credentials:

```sh
node --env-file-if-exists=.env.local scripts/merchant-coverage.mjs
node --env-file-if-exists=.env.local scripts/merchant-coverage.mjs --recommendations /private/recommendations.csv --discovered /private/discovered.csv
node --test tests/merchant-feed.test.mjs tests/merchant-coverage.test.mjs
```

Use local paths outside the checkout for the exports and any saved reports.
Both flags are optional and independent. This reads the catalog and public RSS;
it does not change Shopify, Merchant Center or the feed. `storefront.queues`
contains ordered handle lists for owner review:

| Queue             | Meaning                                                                                                                                                                                                                   | Evidence for a separate, owner-approved correction                                                                                                                                                                                                                                                       |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `packagingOnly`   | Eligible products whose stored item weight is explicitly zero. Length must equal the builder's zero count; compare with the public header and the separately reported RSS body count.                                     | Weigh the item in the Shopify unit and weigh the fully packed shipment using the standard box and packing materials. Record both; Shopify stores the item weight, not the packed weight.                                                                                                                 |
| `weightExcluded`  | Products the builder actually excluded for weight, with the pre-selection status `missing`, `invalid`, `unsupportedUnit`, or `overLimit`. The queue length reconciles to the weight-specific exclusion count.             | Verify the intended variant, measured item and packed weights, unit and carrier limits. Don't replace missing or invalid values with zero. Other exclusion reasons remain in `review`, including products with suspect weights that failed an earlier eligibility check.                                 |
| `identifiers`     | Eligible handles with barcode availability (`present`, `empty`, `unavailable`) and repetition flags. No source verifies manufacturer IDs; even unique stored barcodes are unverified.                                     | Match the exact item to manufacturer packaging, catalog or documentation; confirm a GTIN belongs to the item or obtain the manufacturer-issued MPN and verified brand. Don't guess from vendor, reseller SKU, or a hallmark alone. Lack of a barcode does not establish that no identifier was assigned. |
| `descriptionGaps` | Blank source descriptions (before selection), and eligible descriptions without nonblank text after a `Measurements:` marker. This is a review heuristic, not a Google requirement or proof that measurements are absent. | Check the actual item, original listing/specs, photos and measurements with units; verify corrected facts on the landing page. Don't infer sizing, metal or stone from similar items.                                                                                                                    |

For both weight queues, compare measured packed weight against **item weight +
3 oz**; don't put packed weight into Shopify and add packaging a second time.
Compare configured Merchant Center shipping estimates with actual Shopify
checkout quotes for representative US destinations and services (including
rate boundaries). Record the packaging, destination, delivery service, quote
and date, without placing an order. If packaging variability or quote
mismatches remain, keep the exception open rather than declaring rates valid.
See Google's [shipping weight](https://support.google.com/merchants/answer/6324503),
[identifier](https://support.google.com/merchants/answer/160161), and
[description](https://support.google.com/merchants/answer/6324468) rules. No
attribute or eligibility mapping changes in Phase 5.

#### Merchant Center export reconciliation

In Merchant Center, select the US free-listings account. Open the relevant
recommendation (for example via Products → Needs attention) and download the
affected item list where offered. Separately open Products and select the
automatically discovered / “Found by Google” source (also visible under
Settings & tools → Data sources, where enabled); download the relevant list
where offered. If a view has no download, manually capture exact IDs or
canonical links from that view into a local sheet if available. Record the
capture date, view/filter and counts. Keep each original export private and
make a separate normalized UTF-8 comma-separated CSV:

- Use a header with `id`, `canonical_url`, or both. `id` is the exact emitted
  offer ID (`shopify_<variant digits>`, not a Shopify product ID, SKU or title).
  `canonical_url` is the absolute landing URL
  `https://rozaya-boutique.com/product/<encoded-handle>` without query, fragment
  or trailing slash. Other columns are ignored. Quoted cells, escaped quotes,
  LF/CRLF and a BOM are supported; preserve IDs as text in spreadsheets.
- Match exact IDs against sampled variants and canonical handles after decoding
  URL escapes once. If both keys are present they must resolve to the same
  single product. Nothing is fetched from the CSV URLs, fuzzy-matched, or added
  to the feed. Stage matches locally before making any correction decision.
- `matched` = eligible local product; `unavailable` rows = known local product
  not selected, with its exclusion reason; `duplicate` = later repeat of a
  normalized key pair or already resolved product in that export. `unknown` =
  no usable identity supplied (empty cells); `unmatched` = a supplied,
  well-formed key was not found in the sampled catalog; `ambiguous` = collision
  or conflicting keys. `malformed` rows have invalid column counts or invalid
  key formats. Results identify logical CSV record numbers (header = 1,
  embedded newlines don't advance the record number) and known handles only.
- Unreadable/omitted exports are `unavailable` sources, not zero-row matches.
  Broken encoding, quoting or headers make the entire file `malformed`. A
  supplied unreadable or malformed file gives a nonzero exit; row issues are
  listed in the report. A loaded export without a measured catalog is also
  `unavailable` for comparison and gives a nonzero exit. No raw CSV cells, IDs
  or file paths are echoed.

Reconciliation against real exports remains pending. The historical 96 earrings
and 15 discovered items are not current queues or a substitute for exports.
Use the [rollout scorecard](../marketing/search/README.md#free-listings-rollout-scorecard)
to record release approval, separate catalog corrections and follow-up checks.

#### Phase 5 read-only verification — 2026-12-18 UTC

Production pages (100 / 100 / 100 / 44) and audit pages (50 × 6 / 44) matched
in product ID order and rendered byte-identical XML with the unchanged feed
builder. Before and after this phase: **344 eligible items, 0 exclusions, 206
stored zeros**. The public RSS had the same ID set and zero-weight count;
earlier phases' description and attribute changes are still not in that feed.
Eight sampled public landing pages returned 200 with the expected canonical
URL. These checks do not establish Merchant Center approval.

The audit queued **206 packaging-only handles, 0 weight exclusions, 344
identifier reviews** (all barcodes empty), and **143 description reviews**
(no nonblank text after a `Measurements:` marker; no blank descriptions).
Synthetic inputs verify the weight-exclusion cases and CSV rules; no real
Merchant Center export was supplied. Packed weight and checkout quotes,
catalog evidence, release approval, processing acceptance and Day 7/14/28
observations remain pending.

## References

- [Google product data specification](https://support.google.com/merchants/answer/7052112)
- [Condition](https://support.google.com/merchants/answer/6324469)
- [Unique product identifiers](https://support.google.com/merchants/answer/160161)
- [Identifier exists](https://support.google.com/merchants/answer/6324478)
- [Shipping weight](https://support.google.com/merchants/answer/6324503)
