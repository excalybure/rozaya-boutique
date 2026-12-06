# Catalog & Operations Runbook

Day-to-day workflow for adding, auditing, and maintaining Rozaya Boutique
inventory in Shopify so products display cleanly on `rozaya-boutique.com` and
stay eligible for Google Search and Google Merchant Center.

## 1. New Product Publishing Checklist

Run through this checklist whenever new products are created in Shopify or
imported from Etsy:

1. **Check photography quality first.**
   - Every live listing must have clear, real photos of the actual piece. Hold
     back items whose photos need reshooting (for example, product
     `15345897472075` was intentionally skipped from publishing until reshot).
   - Make the cleanest hero shot the **featured (first) image**—Google Merchant
     Center ingests the featured image only.
   - If backgrounds are digitally replaced/cleaned with AI, compare edited
     photos against originals to confirm prongs, filigree, chains, stone colors,
     and wear were not altered. Do not strip embedded AI-edit metadata.
   - Adding one unedited scale/hand/ruler photo helps buyer trust on
     higher-value pieces.
2. **Publish to sales channels.**
   - Auto-publishing is off on Shopify channels, so newly added products often
     start at **Channels: 0** and will not appear on `rozaya-boutique.com`,
     `sitemap.xml`, or `/feeds/google.xml`.
   - Publish ready listings to all four store channels (**Rozaya Boutique
     Headless**, **Online Store**, **Shop**, **Point of Sale**) or, if testing a
     pilot, to **Rozaya Boutique Headless** first.
3. **Verify tags (`docs/tag-taxonomy.md`).**
   - Include universal `jewelry` + at least one category tag (`ring`,
     `necklace`, `bracelet`, `earrings`, `brooch`, `pendant`, `bangle`, `chain`,
     etc.).
   - Add verified `metal:*`, `stone:*`, `era:*`, `style:*`, and `condition:*`
     tags (lowercase, hyphenated).
   - **Collection-specific tags/categories:**
     - **Signed Costume Jewelry:** requires both `costume-jewelry` and `signed`.
     - **Jewelry Sets:** assign Shopify's **Jewelry Sets** product category
       (`aa-6-7`, not just product type) and keep the product in `all-jewelry`
       (or in the `jewelry-sets` collection if published).
   - **Exclusion tags:** `nextjs-frontend-hidden` hides from both storefront and
     Google feed; `google-shopping-exclude` hides from Google feed only.
4. **Populate storefront Specs metafields (`custom.*`).**
   - The product page's **Details** table (`components/product/spec-table.tsx`)
     reads seven Shopify custom metafields: `custom.metal`,
     `custom.primary_stone`, `custom.carat_total`, `custom.era`, `custom.circa`,
     `custom.maker`, and `custom.provenance`.
   - Fill only fields verified by the listing, hallmarks, testing, or inventory
     records. Leave unverifiable fields blank (the table hides automatically
     when all seven are empty).
   - **Critical accuracy traps:**
     - Never set `custom.primary_stone = diamond` or tag `stone:diamond` for
       `diamond-cut` or `diamond-etched` metal textures.
     - Never label gold-plated, gold-filled, or gold-tone items simply as `14K`
       or solid `Gold`.
     - Qualify lab-created, simulated, or imitation stones explicitly rather
       than entering an unqualified natural gemstone.
   - Also check Shopify's standard **Category metafields** (e.g., Gemstone /
     Jewelry material), since Shopify can forward them to connected channels.
5. **Verify pricing and Compare-at price.**
   - Leave **Compare-at price** blank on regular vintage listings to avoid
     misleading sale/markdown signals in Google Merchant Center. (If Shopify's
     admin UI resists clearing it to blank, clear it via Bulk Edit or Admin API
     rather than entering `$0.00`.)
6. **Set jewelry-only weight.**
   - Enter the verified item weight (in grams, excluding packaging) in Shopify's
     variant weight field whenever known from measurements or listing copy.
   - Do not guess weights. Leave unweighed items at `0` and flag them for
     weighing.
   - The Merchant Center feed (`lib/merchant/feed.ts`) automatically adds **3
     oz** for Rozaya's standard prepared empty package.
7. **Review SEO page title and meta description.**
   - Always provide an explicit Shopify **SEO page title** (avoid blank
     fallbacks). Retain hallmarks (`925`, `S925`, `14K`, `585`) and core terms
     (maker, metal, stone, era, jewelry type). Do **not** append `- Rozaya
Boutique`; the storefront appends `· Rozaya Boutique` automatically.
   - Write a complete-sentence **SEO meta description** of **≤ 160 characters**
     including high-value specifics (such as ring size, length, or maker).
   - Avoid body copy that repeats the title verbatim, ends mid-sentence, or
     contains raw `Keywords:` blocks.
   - **API safeguard:** Whenever updating `seo.description` via Shopify Admin
     GraphQL `productUpdate`, always send the existing `seo.title` alongside it
     or Shopify will clear the SEO title (see
     [docs/shopify-catalog-maintenance.md](shopify-catalog-maintenance.md)).
8. **Spot-check live output.**
   - Open `https://rozaya-boutique.com/product/<handle>` and verify the Details
     table, gallery photos (up to 20), title suffix, and price/availability.
   - Confirm inclusion and expected `condition` / `shipping_weight` in
     `https://rozaya-boutique.com/feeds/google.xml`.

## 2. Sold-Item Workflow

Rozaya keeps sold one-of-a-kind items visible rather than deleting or unlisting
them:

- Keep sold products **Active**, published to **Rozaya Boutique Headless**, and
  in their collections.
- Leave **Continue selling when out of stock** turned **off** for tracked
  variants, and avoid collection rules requiring inventory > 0.
- The storefront shows a **Sold** badge on product cards and detail pages and
  blocks cart additions with a live server-side availability check.
- Shopify's `inventory_levels/update` webhook hits
  `/api/revalidate?secret=...` to refresh storefront pages promptly after a
  sale.

## 3. Shopify Admin App & Local Audit Tool

- **Installed app:** **Rozaya Catalog Maintenance** (configured in Shopify Dev
  Dashboard; credentials stored locally in gitignored `.env.shopify-admin.local`
  using client-credentials authentication).
- **Current scopes:** `write_products`, `read_publications` (narrow on purpose—
  no customer, order, or billing scopes).
- **Adding scopes later:** Create and release a new app version in Shopify Dev
  Dashboard, then approve the **New access requested** prompt in **Shopify Admin
  → Settings → Apps and sales channels → Rozaya Catalog Maintenance**.
- **Read-only catalog audit:**

  ```sh
  node --env-file=.env.shopify-admin.local scripts/shopify-catalog-audit.mjs
  ```

  Outputs a timestamped private report under gitignored `shopify-admin-reports/`.
  Always pilot any approved write script on one listing and reread the saved
  record before running a batch.

## 4. Photography Notes (Hardware & Shooting)

Findings from owner camera testing (Canon R100 vs. smartphones):

- **Why phones beat entry APS-C cameras for fast listings:** Large APS-C sensors
  have razor-thin depth of field (1–3 mm) at close distances unless you tripod
  and focus-stack 10–30 frames. Small phone sensors yield deep depth of field in
  a single shot.
- **Specs that matter when choosing a photography phone:**
  1. **Autofocus ultrawide macro** (48–50 MP, not fixed-focus or 2 MP filler)
     for tiny ring hallmarks and maker's stamps with deep focus.
  2. **3×–5× optical telephoto** (short minimum focus distance) for flat,
     distortion-free shots from 1–2 feet away without casting phone shadows.
  3. **Manual focus / focus peaking (Pro mode)** so shiny metal does not trick
     autofocus.
- Top evaluated Android upgrades over the Galaxy S22 (filtering for Cricket
  Wireless compatibility where applicable): **Samsung Galaxy S24 Ultra**,
  **Google Pixel 10 Pro / 9 Pro / 8 Pro**, and **OnePlus 13 / 12**.

## 5. Bulk Etsy Migration (`D:\cod\rozaya-tools`)

Bulk imports from Etsy live in the companion repository
`D:\cod\rozaya-tools\etsy-migration` (`rozaya-migrate` Python CLI):

- Reads Etsy's _Currently for Sale Listings_ CSV export, runs deterministic
  jewelry enrichment rules plus optional Coda CLI LLM fallback, generates a
  Shopify import CSV and static HTML preview report, and validates structure
  (plus opt-in image URL reachability).
- It **never uploads to Shopify directly**. After importing the generated CSV in
  Shopify Admin, run the **New Product Publishing Checklist** above (especially
  sales channels, weights, diamond-cut/plating checks, and SEO fields).
