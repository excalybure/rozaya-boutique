# Brand Identity & Storefront Conventions

Reference for Rozaya Boutique's voice, policy posture, collection routing, and
established UI decisions across the custom Next.js storefront.

## 1. Brand Positioning & Voice

- **Who we are:** An independent fine, vintage, and collectible jewelry boutique
  operated as a sole proprietorship based in **San Diego, California**.
- **Taglines:** _"Fine · Vintage · Collectible"_ and _"Made to be found. Chosen
  to be kept."_
- **Origin & sourcing (`app/about/page.tsx`):** Rooted in a personal passion
  sparked by a grandmother's jewelry box; pieces are sourced from Southern
  California estate sales, auctions, flea markets, and European flea markets.
  Everything sold is pre-owned, and most items are one of a kind.
- **Verification promise:** Every piece is examined by hand before listing—
  hallmarks and maker's marks read under magnification, gold and silver
  acid-tested, stones screened with an electronic diamond/gemstone tester, and
  wear/repairs disclosed honestly in copy and photos. When an attribute cannot
  be identified with confidence, state that explicitly rather than guessing.
- **Editorial tone:** Warm, knowledgeable, restrained, and transparent. Avoid
  dropshipping hype, countdown urgency, exaggerated markdowns, or internal
  engineering-note phrasing in customer-facing text.
- **Public business identity:** Identify as _"Rozaya Boutique, a sole
  proprietorship based in San Diego, California"_ with
  `support@rozaya-boutique.com` and the business postal address. Do not publish
  a personal full name or personal phone number on the storefront (Merchant
  Center phone verification remains private).

## 2. Policies & Legal Posture

- **Single source of truth:** Footer policy routes
  (`/policies/privacy-policy`, `/policies/refund-policy`,
  `/policies/shipping-policy`, `/policies/terms-of-service`,
  `/policies/legal-notice`, `/policies/contact-information`) render Shopify's
  written policies from **Shopify Admin → Settings → Policies → Written
  policies** (not Online Store Pages). Saving edits in Shopify updates the live
  storefront without a code deploy.
- **Return policy alignment:**
  - **No change-of-mind returns**, except where required by law (e.g.,
    applicable EU/UK withdrawal rights for international orders).
  - Customers are asked to email `support@rozaya-boutique.com` within **7 days
    of delivery** for damaged, defective, incorrect, or materially misdescribed
    items (keeping the Rozaya tag attached if possible).
  - Separate **30-day written independent-appraisal** refund promise (Legal
    Notice section 10).
  - Disclosed before checkout via `components/return-policy-notice.tsx` and on
    `/about`. Keep Shopify written policies, `/about`, and pre-checkout notices
    consistent whenever terms change.
- **Legal drafts:** Local Markdown/HTML drafts and token generation live under
  `docs/legal/` (see [docs/legal/README.md](legal/README.md)). Empty or
  unfinished Shopify policies render an unavailable notice on the storefront
  instead of invented legal text.

## 3. Visual System & Branding Assets

- **Palette:** Warm cream backgrounds (`cream`, `cream-dark`), deep burgundy
  accents (`burgundy`, `burgundy-light`), antique gold highlights (`gold`,
  `gold-dark`), charcoal body copy (`charcoal`), and taupe secondary labels
  (`taupe`).
- **Typography (`app/layout.tsx`):** `Playfair Display` (headings), `Cormorant
Garamond` (serif details), `Inter` (UI/sans).
- **Logo & icons:**
  - Simplified gold **RB** monogram on burgundy (`public/brand/rb-monogram-header.png` optically centered for the header, `public/brand/rb-monogram.png` for
    generated link previews, `app/favicon.ico`, `app/apple-icon.png`).
  - Vector Rozaya wordmark matching the monogram.
  - Note: Shopify-hosted checkout and Shopify notification emails have separate
    branding settings in Shopify Admin.

## 4. Collection & Navigation Map (`lib/categories.ts`)

The homepage renders a **3×4 desktop category grid** (12 tiles, no orphan row)
paired with a right-hand **Collections** menu (collapsible on mobile), plus an
optional **"Pieces to keep close"** section when Shopify collection
`hidden-homepage-featured-items` has at least four Headless-visible products
with images.

| Storefront URL                                                                                | Title                   | Shopify lookup behavior                                                                                                                                                       |
| --------------------------------------------------------------------------------------------- | ----------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/search/rings`, `necklaces`, `bracelets`, `earrings`, `art-deco`, `victorian`, `all-jewelry` | Core categories & eras  | Direct Shopify collection handle                                                                                                                                              |
| `/search/hoop-earrings`, `/search/heart-necklaces-and-pendants`                               | Featured styles         | Manual Shopify collections by handle, linked from Earrings and Necklaces respectively. Maintain membership when adding inventory.                                             |
| `/search/pendant-necklaces`, `/search/drop-and-dangle-earrings`, `/search/cuff-bracelets`     | Featured styles         | Manual collections linked from Necklaces, Earrings and Bracelets. Include complete pendant necklaces, not loose pendants; exclude closed slip-on bangles from cuffs.          |
| `/search/clip-on-earrings`                                                                    | Clip-On Earrings        | Manual Headless collection: confirmed non-pierced pairs in Earrings only. Exclude sets and pierced posts with clip backs. Fastening takes priority over shape in breadcrumbs. |
| `/search/semi-precious-gemstones`                                                             | Semi-Precious Gemstones | Collection ID `gid://shopify/Collection/514904391755` (survives handle edits)                                                                                                 |
| `/search/vintage-bakelite`                                                                    | Vintage Bakelite        | Collection ID `gid://shopify/Collection/514908553291` (survives handle edits)                                                                                                 |
| `/search/under-100`                                                                           | Under $100              | Handle `under-100`, falling back to legacy Shopify handle `under-500` (`/search/under-500` route is removed)                                                                  |
| `/search/signed-costume-jewelry`                                                              | Signed Costume Jewelry  | Handle `signed-costume-jewelry`, falling back to legacy Shopify handle `under-2000` (match tags `costume-jewelry` + `signed`)                                                 |
| `/search/jewelry-sets`                                                                        | Jewelry Sets            | Uses `jewelry-sets` collection if published to Headless; otherwise filters `all-jewelry` by Shopify taxonomy ID `aa-6-7` (**Jewelry Sets**)                                   |
| `/search/diamond`, `/search/gold-jewelry`                                                     | _(Retired)_             | Redirect to Shop all                                                                                                                                                          |

Product breadcrumbs and `BreadcrumbList` share one path based on published
Shopify memberships (`lib/product-breadcrumbs.ts`). Both parent and style must
match. Heart necklaces precede pendant necklaces; hoops precede drops. Without
a matching style use a core category or All Jewelry if present. Hidden products
and products with no matching path omit both. Below desktop width the trail
ends visually at the collection, leaving the product name to the heading.

Rings, Necklaces, Earrings, Bracelets and Under $100 use storefront SEO defaults
in `app/search/[collection]/page.tsx`. Shopify SEO fields take precedence, and a
Shopify collection description overrides the default introduction and fallback
meta description. Necklaces, Earrings, Bracelets and Under $100 link between the
price and category collections on populated first pages without product filters;
Rings links to Semi-Precious Gemstones and Bracelets. Category links from Under
$100 open the full collections, not price-filtered results.

## 5. Storefront UI & Engineering Conventions

- **Mock before implementing major UI changes:** Present standalone HTML or
  image mockups (with options when exploring) before modifying production layout
  or visual identity.
- **Direct Shopify CDN images:** Product photos load directly from
  `cdn.shopify.com` at responsive widths (`components/shopify-image.tsx`),
  bypassing Vercel's image optimizer. Homepage editorial AVIF/WebP assets also
  bypass the optimizer and load from `public/images`.
- **Product gallery & lightbox (`components/product/gallery.tsx`,
  `photo-lightbox.tsx`):**
  - Displays up to 20 Shopify product images.
  - Navigation chevrons sit beside the single-row thumbnail strip—never overlaid
    on top of the main product image—with 5 thumbnails on narrow screens and 6
    at `sm` (≥640px) and no horizontal scrollbar overflow.
  - Clicking the main image opens the full-resolution lightbox with fit-to-screen
    mode, **Actual size (1:1)** pixel inspection, arrow-key switching, and
    `Escape` to close.
- **Pagination (`lib/catalog-pagination.ts`):** Catalog and collection listings
  paginate full Shopify inventory at **30 products per page** (never reintroduce
  a 100-item limit). Changing search query or sort resets to page 1; filter
  selections persist across pages.
- **Hydration:** `suppressHydrationWarning` is intentionally scoped to `<html>`
  only in `app/layout.tsx` (to tolerate browser extensions like LanguageTool).
  Keep hydration warnings active across the rest of the tree.
