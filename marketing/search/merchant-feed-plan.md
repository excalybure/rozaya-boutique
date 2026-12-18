# Rozaya US free listings — feed improvement plan

Run one numbered phase per change. Follow AGENTS.md; Node 22.18+, pnpm. Local implementation and read-only verification only. No push, deployment, live edits, imports, tracking, paid ads or automatic scheduling. Preserve unrelated work and private files. Use existing configured Storefront access only; never log secrets. Missing access means fixture-only results and an explicit outstanding live check, not invented coverage. Across all phases, fixtures verify local behavior only. Record unavailable catalog, production-size query and landing-page checks as pending release gates, never passed. Leave mappings without catalog or taxonomy evidence unchanged and document why.

Each phase: update docs/merchant-center.md with behavior and reproduction steps; run node --test tests/merchant-feed.test.mjs plus affected tests, pnpm prettier:check, npx tsc --noEmit and pnpm build. Report failures, before/after counts and outstanding decisions. Preserve eligibility, IDs, prices, stock, condition, canonical URLs, packaging, complete ordered pagination and cursor safeguards (batch size may change). Compare old/new output on identical inputs, not a fixed inventory count. Stop on regressions. Validate mappings against https://support.google.com/merchants/answer/7052112 and current linked attribute rules. Omit unsupported facts; a documented no-change result is valid.

### Phase 1 — Reproducible catalog coverage report

#### Task 1.1: Build a read-only local audit

Reuse lib/merchant/catalog.ts and lib/merchant/feed.ts buildMerchantFeed selection. Add a local script and synthetic tests for paginated results, exclusions, missing/conflicting fields and incomplete requests. Count eligible products with usable tags per docs/tag-taxonomy.md, storefront-visible documented metafields, gallery images, maker, demographics, sizes, identifiers and weight. Separate unavailable sources from empty values. Inspect pre-selection weights and retain exclusion reasons. Use gallery pageInfo.hasNextPage to distinguish truncated from complete samples; test both. Keep additional audit queries out of production. Output aggregate coverage and local review handles only; no raw dumps in git.

#### Task 1.2: Establish baseline

GET https://rozaya-boutique.com/feeds/google.xml and parse RSS items with Google namespace. Compare counts, unique IDs, field coverage, joined Measurements headings and zero-weight header to local results. Historical checks: 344 items, 184 joined headings, 206 packaging-only weights. Record dated aggregate results, sources and conflicts for later phases. Fail visibly on partial pagination.

### Phase 2 — Categories and readable descriptions

#### Task 2.1: Normalize classification and spacing

In renderItem normalize known singular/plural jewelry types and supply only exact verified Google taxonomy matches from https://www.google.com/basepages/producttype/taxonomy-with-ids.en-US.txt. Retain unknown product types without forced classification. Trace Shopify description to plainText; repair joined Measurements headings before truncation without changing facts or SEO text. Test all observed types, ambiguous chains/pendants, whitespace, XML escaping, Unicode and length limits. Parse generated XML; ensure known spacing defects disappear and no item loss.

### Phase 3 — Gallery photography

#### Task 3.1: Supply additional images

Extend MERCHANT_PRODUCTS_QUERY and MerchantProduct for up to 11 gallery nodes (coverage limited to the first 11 candidates, not the full gallery). Preserve featured image, reuse getImageUrl validation, deduplicate including primary and emit at most ten valid additional_image_link elements in source order. Test absent, duplicate, invalid, oversized and escaped galleries. Verify query works at production page size; reduce page size if needed and prove complete pagination. Report usable coverage and spot-check public image responses when available.

### Phase 4 — Evidence-backed jewelry attributes

#### Task 4.1: Map verified structured data

Use phase 1 source coverage to extend query and typed mapping only for supported fields: material, color, gender, age_group, verified brand, applicable ring size and product_detail for confirmed specifications. Check pattern and highlights only where explicitly supported. Follow Google formats and category rules. Flag missing required attributes locally rather than guessing or dropping items. Never default demographics or infer maker from vendor, purity from color, or diamond from diamond-cut. Preserve plated, filled and tone qualifiers. Do not emit GTIN, MPN or identifier_exists without verified manufacturer evidence. Test positive and ambiguous cases per mapping, including conflicting sources and XML limits; report coverage by attribute and compare samples with landing pages.

### Phase 5 — Catalog exceptions and measurement workflow

#### Task 5.1: Generate actionable review queues

Extend local audit to produce separate handle queues for eligible stored-zero packaging-only items and excluded missing, invalid or unsupported weights. Test both against pre-selection inputs and reconcile with feed counts. List identifier uncertainties and description gaps by handle. Support optional local CSV inputs with documented ID or canonical URL columns for Merchant Center recommendations and discovered URLs. Match deterministically; separate duplicates, unavailable, unknown and unmatched rows. Test malformed inputs and collisions. Historical 96 earrings and 15 discovered items are not substitutes for actual exports. If unavailable document export steps and leave reconciliation pending. Never auto-add items. Document weight verification against measured packed weight and checkout quotes, and evidence needed for each correction.

#### Task 5.2: Add rollout scorecard

Update marketing/search/README.md with owner approval checkpoints for release and separate catalog corrections, rollback on feed failures or eligibility losses, and a reusable day 7/14/28 comparison table. Reproduce via Merchant Center Data sources, Products status and Analytics > Products vs Summary. Historical 28 days: 344 approved at snapshot, 24 product impressions, 0 product clicks, 31 store clicks. Refresh at release; compare equal periods and track inventory differences. Include manual checks for account issues, returns, support validation and purchase tracking. Verify links and calculations on fixtures. Future observations require later runs; do not wait or claim improvement.
