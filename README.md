# Rozaya Boutique

A jewelry storefront for fine, vintage and collectible pieces. The site is built
with Next.js App Router and uses Shopify as its product catalog, cart and
checkout provider.

## Run locally

Use Node.js and pnpm, then install the dependencies:

```sh
pnpm install
```

Copy `.env.example` to `.env.local` and add the Shopify Storefront API
credentials. The branded homepage and empty catalog states render without those
credentials; product listings, product details, cart and checkout need a
configured Shopify store.

```sh
pnpm dev
```

Leave that terminal running and open `http://localhost:3000` in your browser.
Stop the server with `Ctrl+C`.

### Contact and product inquiries

Open `/policies/contact-information` or choose **Ask about this piece** below
the cart button on a product. Development mode validates submissions but never
sends email. Try a blank message, then a valid one and check the preview notice.
Run `node --test tests/contact.test.mjs` for mocked delivery tests.

For live email, verify a sending domain with Resend. Set `CONTACT_FROM_EMAIL`
to an address on that domain, `RESEND_API_KEY` to a sending key, and
`CONTACT_DELIVERY=live` in Vercel **Production only** before deployment.
Without those settings production shows direct contact details instead.
Messages go to support@rozaya-boutique.com with the visitor as Reply-To;
product inquiries include the Shopify title and canonical storefront URL.
The form does not subscribe visitors. It has a honeypot and a per-instance
limit of five attempts per IP per ten minutes. Set both Turnstile keys below
for additional bot protection. Review privacy disclosures before enabling delivery.

If dependencies are already installed but `pnpm dev` fails with
`ERR_PNPM_ABORTED_REMOVE_MODULES_DIR_NO_TTY`, start the same development script
without pnpm's dependency checks:

```sh
npm run dev -- --hostname 127.0.0.1
```

This uses the existing dependencies; it does not require `npm install` or a new
lockfile. If port 3000 is occupied, Next.js may choose another port; use the
**Local** URL printed in the terminal.

Open `/about` to review the About page, or select **Our story** in the main
navigation. Its **Returns and Refunds policy** link opens
`/policies/refund-policy`, which displays the policy saved in Shopify when
store credentials are configured and the policy is available.

### Check the current storefront

With the server running and Shopify configured:

1. Open `/#collections` and check the three rows of four tiles on desktop and the
   collapsible Collections menu on mobile. Open Jewelry Sets from both the tile
   and the right-hand menu to see the matching Shopify products.
2. Open `/search` and try Next and Previous (up to 30 products per page).
   Search or change the sort to start again on the first page.
3. Open a category such as `/search/rings` and try filtering it. Next and Previous
   retain the filters. Then open a product detail page.
4. For an available product, select any required options, add it to the cart,
   and check quantity changes and removal.
5. Find a sold product in the catalog. Its card and detail page should say
   **Sold**, and it should not be possible to add it to the cart.

Local development uses the Shopify store configured in `.env.local`, not a
separate test catalog. Do not complete checkout with real payment details when
testing; confirm Shopify's payment test mode before testing an order. Rendering
the storefront alone does not verify payment, shipping or tax configuration.

### Storefront branding

The shared header uses `public/brand/rb-monogram-header.png`, adjusted for
optical centering at navigation sizes. Generated link previews use
`public/brand/rb-monogram.png`.
The browser tab uses `app/favicon.ico`: gold RB on a burgundy background in
both light and dark browser themes.
The Apple home-screen icon (`app/apple-icon.png`) is separate. Product previews
still use the featured product photo.
Shopify-hosted checkout and Shopify notification emails have their own branding
settings in Shopify Admin.

## Shopify setup

Add these values to `.env.local` and to the deployment environment:

- `SHOPIFY_STORE_DOMAIN`: the shop's `*.myshopify.com` domain
- `SHOPIFY_STOREFRONT_ACCESS_TOKEN`: a Storefront API access token
- `SHOPIFY_REVALIDATION_SECRET`: a secret used by the revalidation endpoint
- `SITE_NAME` and `COMPANY_NAME`: both default to Rozaya Boutique

For the private Admin API catalog audit and SEO preview, use the separate
[Shopify catalog maintenance tool](docs/shopify-catalog-maintenance.md).
Its credentials are not part of the storefront or its deployment.

### Collector's List email signup (`/api/subscribe`)

The storefront includes an email-only **Collector's List** signup (footer band,
sold-item product page card, and a dismissible delayed corner slide-in) backed
by `POST /api/subscribe`. Subscribers are stored directly in **Shopify
Customers** with `emailMarketingConsent = SUBSCRIBED` and tagged
`collector-list` plus `source:footer` / `source:sold-product` /
`source:slide-in`.

To activate the signup placements and endpoint, configure a **separate**,
least-privilege Shopify custom app (`read_customers` and `write_customers`
only—never reuse the local catalog maintenance app):

- `SHOPIFY_SUBSCRIBERS_CLIENT_ID`: server-only client ID
- `SHOPIFY_SUBSCRIBERS_CLIENT_SECRET`: server-only client secret (store as a
  Vercel Secret; never `NEXT_PUBLIC_`)
- Optional bot protection via **Cloudflare Turnstile** (recommended for
  production; both variables must be set together):
  - `NEXT_PUBLIC_TURNSTILE_SITE_KEY`: public Turnstile site key
  - `TURNSTILE_SECRET_KEY`: server-only Turnstile secret key

When `SHOPIFY_SUBSCRIBERS_CLIENT_ID` or `SHOPIFY_SUBSCRIBERS_CLIENT_SECRET` is
unset, the UI placements remain hidden and `/api/subscribe` returns `503`. To
adjust the displayed offer percentage or wording, edit `lib/subscribers/offer.ts`
and keep the Shopify discount code and Welcome email in sync.

The homepage shows "Pieces to keep close" automatically when the Shopify
collection `hidden-homepage-featured-items` contains at least four products
with images that are visible to the Headless sales channel. Add or remove
products in Shopify Admin under Products > Collections; the section refreshes
after the storefront cache updates. Category navigation expects collections with
the handles `rings`, `necklaces`, `bracelets`, `earrings`, `art-deco`,
`victorian`, and `all-jewelry`. Publish these collections to the Headless sales
channel.

**Semi-Precious Gemstones** (`/search/semi-precious-gemstones`) and **Vintage
Bakelite** (`/search/vintage-bakelite`) use Shopify collection IDs `514904391755`
and `514908553291`, respectively, so their Shopify handles can change. Publish
both collections and their products to the storefront's **Headless** sales
channel. Until a collection is visible, its page shows an availability notice,
not products from another collection. The retired `/search/diamond` and
`/search/gold-jewelry` URLs redirect to Shop all.

**Under $100** is at `/search/under-100`. Shopify kept its original handle,
`under-500`, when the title changed. The storefront supports that handle for
Shopify lookups only; `/search/under-500` no longer serves a collection or redirects.

**Signed Costume Jewelry** loads products from its published Shopify collection at
`/search/signed-costume-jewelry`. The storefront also supports the collection's
original Shopify handle, `under-2000`. In Shopify, set the collection to match
both product tags, `costume-jewelry` and `signed` (all conditions).

`/search/jewelry-sets` uses the `jewelry-sets` collection if it is published to
the Headless sales channel. Otherwise it filters `all-jewelry` to
the Shopify **Jewelry Sets** product category, so no separate collection is
required. Set the product category (not the product type) and make sure the
product is visible to Headless and included in `all-jewelry` for it to appear
on the fallback page.

### Sold products

Keep sold products active, published to the Headless sales channel, and in their
collections. Remove any collection rules that require positive inventory, and
leave **Continue selling when out of stock** turned off for tracked variants.
When Shopify reports that no variants are available, the storefront keeps the
product visible with a **Sold** badge and disables purchasing. Products tagged
`nextjs-frontend-hidden` are still excluded from listings.

For timely badge updates when inventory changes, send Shopify's
`inventory_levels/update` webhook to the storefront's existing
`/api/revalidate?secret=...` endpoint. Cart adds check availability with Shopify
even if a shopper still has an older product page open.

To run the read-only browser regression, set `SOLD_TEST_BASE_URL`,
`SOLD_TEST_PRODUCT_PATH` (a sold item's `/product/...` URL path), and
`SOLD_TEST_PLAYWRIGHT_MODULE` (an external Playwright `index.mjs`). Set
`SOLD_TEST_LISTING_PATH` if that item is not on the first `/search` page.
Run `node --test tests/sold-products-storefront.test.mjs`.

### Product images

Shopify product images load directly from `cdn.shopify.com` at responsive widths,
including gallery photos, thumbnails, product cards, and the cart. Vercel's image
optimizer is not used for these images. The homepage's precompressed hero AVIF
and WebP images for the category tiles and Point of View section also bypass the
optimizer and load directly from `public/images`.

For products with multiple photos, the gallery shows up to five thumbnails in a
single row with previous and next chevrons on either side. The row fits narrow
screens without its own scrollbar. Click the main photo to open a lightbox that
loads the original Shopify image. Use **Actual size (1:1)** to view its original
pixels, then scroll to inspect detail. In fit-to-screen mode, the left and right
arrow keys switch photos; Escape closes the lightbox.

To check real image loads and gallery navigation against a running app, set
`SHOPIFY_IMAGES_PLAYWRIGHT_MODULE` to an external Playwright `index.mjs` and run
`node --test tests/shopify-images-browser.test.mjs`. The test defaults to
`http://localhost:3015`; set `SHOPIFY_IMAGES_TEST_BASE_URL` for a different origin.
Use `SHOPIFY_IMAGES_TEST_PRODUCT_PATH` to test a different multi-photo product or
`SHOPIFY_IMAGES_BROWSER_EXECUTABLE` to use a specific Chromium executable.

## Custom domains

See [Custom domain setup](docs/custom-domains.md) for the recorded Vercel DNS
values, Squarespace configuration steps, and verification instructions for
`rozaya-boutique.com` and `rozayaboutique.com`.

The primary origin is **`https://rozaya-boutique.com`**, defined in `lib/seo.ts`.
The three custom aliases receive permanent, method-preserving redirects with
their paths and query values retained. Localhost, preview deployments, the
production `*.vercel.app` hostname and Shopify checkout are not redirected.
Page canonicals, metadata and the sitemap consistently use the chosen origin,
not Vercel's automatically selected production hostname. Search text (`q`) is
retained in search canonicals, and default-order catalog pages use their own page
number in the canonical URL. Sort/filter variations use the underlying listing
canonical. The sitemap includes all visible Shopify product URLs, not just the
first catalog page. Existing noindex rules are unchanged.

```sh
node --test tests/seo.test.mjs tests/privacy.test.mjs tests/privacy-proxy.test.mjs
```

With a running app and configured Shopify catalog, opt-in browser regressions
use an externally installed Playwright module, like the privacy tests below.
Set `SEO_PLAYWRIGHT_MODULE` to its `index.mjs`, `SEO_BROWSER_EXECUTABLE` to the
browser executable, and `SEO_TEST_BASE_URL` to the local app (default
`http://localhost:3015`) or an approved production/test origin. Then run
`node --test tests/seo-browser.test.mjs`. These tests inspect rendered metadata,
the sitemap and real Next.js redirects without ordering or modifying products.

## Google Merchant Center product feed

The public, scheduled-fetch XML feed is
**`https://rozaya-boutique.com/feeds/google.xml`**. See
[Merchant Center setup and feed rules](docs/merchant-center.md) before submitting
it. Each request reads the full Headless-channel catalog from Shopify without
the storefront's product cache; it does not submit products to Google or create
advertising campaigns. It uses the existing public Storefront credentials on
the server, not the private privacy-session token or an Admin API token.

```sh
node --test tests/merchant-feed.test.mjs
```

## Legal review drafts

The [revised Terms of Service](docs/legal/drafts/terms-of-service.md) and
[counsel handoff](docs/legal/terms-review-notes.md) are review documents, not
published policies or legal approval. Resolve their publication gates and
business-detail tokens before using the text in Shopify or the storefront.

The [privacy policy draft](docs/legal/drafts/privacy-policy.md) and
[privacy implementation/review notes](docs/legal/privacy-review-notes.md) cover
the custom storefront, Shopify Enhanced Services, privacy controls, and remaining
verification/publication gates. They are not published by the app.

See the [legal document workflow](docs/legal/README.md) for the shared token
mapping and PowerShell generator. It fills today's effective date and produces
Markdown, Shopify-ready HTML, and browser previews locally; it never publishes.

### Storefront policy and privacy controls

The footer links to Shopify's saved policies at `/policies/privacy-policy`,
`/policies/refund-policy`, `/policies/shipping-policy`,
`/policies/terms-of-service`, `/policies/legal-notice`, and
`/policies/contact-information`. These use Shopify policy objects, not Online
Store Pages. Edit the Legal Notice in Shopify Admin under **Settings > Policies**
to update the disclaimer. Empty policies and detected unfinished drafts show
an unavailable notice instead of invented legal text.
This does not remove incomplete policies from Shopify checkout: correct them
in Admin only after an approved publication decision.

`/privacy-choices` reopens Shopify's cookie preferences and provides a separate
browser sale/sharing opt-out. The Shopify-hosted banner uses the shop's regional
settings and handles applicable GPC signals. Existing `SHOPIFY_STORE_DOMAIN`
and the **public** `SHOPIFY_STOREFRONT_ACCESS_TOKEN` configure it. The public
token is intentionally sent to the browser; Admin and private Storefront tokens
are rejected. Do not replace this with private credentials.

The storefront loads Google Analytics 4 directly (`G-TRN9M05P8C`) only when
Shopify allows analytics. Withdrawing analytics permission reloads the page
without the tag. No Tag Manager container is needed. After deployment, verify
a permitted visit in GA4 Realtime.

With the same permission it also sends `view_item`, `add_to_cart` (after Shopify
accepts the item), `begin_checkout` and `generate_lead` (email signup, with its
placement only). Events never include an email address, and activity before
permission is dropped rather than saved for later. See
[what each event means](marketing/measurement/README.md#shopping-events).

`node --test tests/google-analytics.test.mjs` covers the consent rules. For the
browser test, run a production build locally, set `ANALYTICS_PLAYWRIGHT_MODULE`
to an external Playwright `index.mjs` and run
`node --test tests/google-analytics-browser.test.mjs`. It defaults to
`http://localhost:3015` (`ANALYTICS_TEST_BASE_URL`); use
`ANALYTICS_BROWSER_EXECUTABLE` for a specific browser. It sends nothing to
Google and does not open checkout, but does create unpaid Shopify carts.

The SDK uses Shopify's session-backed headless configuration and the same-origin
`POST /api/unstable/graphql.json` transport. The proxy targets only the configured
shop with a separate **server-only** `SHOPIFY_STOREFRONT_PRIVATE_TOKEN` credential.
Save that variable as a Vercel Secret, initially scoped to the testing Preview
environment only. Never use a `NEXT_PUBLIC_` name or replace the browser's public
token with it. The private credential is sent only in Shopify's private-token
header; Vercel's trusted visitor IP is sent in `Shopify-Storefront-Buyer-IP`.
There is no public-token fallback. Missing credentials, invalid/missing visitor
IP, or a non-Vercel runtime fail with an error instead of using the server's
region. Do not forge Vercel headers to enable local browser integration tests.

The proxy forwards opaque session cookies and GPC, and returns Shopify's separate
`Set-Cookie` and `Server-Timing` headers without caching.
No consent cookie values are interpreted or constructed by application code.
Do not switch the banner back to direct cross-origin requests: omitted consent
purposes can reset when Shopify does not receive the existing visitor session.
Both the native cookie panel and the separate opt-out need the same transport.

Test privacy behavior on HTTPS for every launch domain and checkout; localhost
success alone does not establish checkout continuity or account-level opt-outs.
See the review notes for the verification matrix and known limitations.

Focused regression tests use Node's built-in test runner and native TypeScript
support (Node 22.18+; verified on Node 24):

```sh
node --test tests/privacy.test.mjs tests/privacy-proxy.test.mjs
```

Real-SDK browser regressions are opt-in and use isolated browser contexts. They
contact the configured Shopify shop but do not change merchant settings, create
orders, or install trackers. Run from a configured data-sale opt-out region for
the GPC assertion. Use an approved Vercel preview with its private secret and
normal trusted visitor-IP header. Browser tests also compare its region and
default processing permissions to a direct Shopify request from the same browser.
This comparison is required: the earlier public-token proxy passed interaction
tests but geolocated the server instead of the visitor and was rolled back.

Install Playwright outside the repository and use an existing Edge installation
(or supply another browser executable). Set the preview URL and the shop's real
hostname below. The suite skips explicitly when `PRIVACY_PLAYWRIGHT_MODULE` is
not set. Preview deployment protection may require owner-assisted access; do not
disable it or commit access credentials just to run tests.

```powershell
$testTools = Join-Path $env:TEMP ('rozaya-privacy-' + [guid]::NewGuid().ToString('N'))
try {
  npm.cmd install --prefix $testTools --no-package-lock --no-audit --no-fund playwright@1.58.2
  if ($LASTEXITCODE -ne 0) { throw 'Playwright installation failed.' }
  $env:PRIVACY_PLAYWRIGHT_MODULE = Join-Path $testTools 'node_modules\playwright\index.mjs'
  $env:PRIVACY_BROWSER_EXECUTABLE = 'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe'
  $env:PRIVACY_TEST_BASE_URL = 'https://YOUR-APPROVED-PREVIEW.vercel.app'
  $env:PRIVACY_TEST_SHOP_DOMAIN = 'YOUR-SHOP.myshopify.com'
  node --test tests/privacy-browser.test.mjs
  if ($LASTEXITCODE -ne 0) { throw 'Privacy browser tests failed.' }
} finally {
  Remove-Item Env:PRIVACY_PLAYWRIGHT_MODULE, Env:PRIVACY_BROWSER_EXECUTABLE, Env:PRIVACY_TEST_BASE_URL, Env:PRIVACY_TEST_SHOP_DOMAIN -ErrorAction SilentlyContinue
  if (Test-Path -LiteralPath $testTools) { Remove-Item -LiteralPath $testTools -Recurse -Force }
}
```

Do not promote this branch or copy its secret to Production until the preview
passes both geolocation and interaction tests. Preview success is not checkout,
all-region, or account-level verification.

## Image credits

The following editorial photos in `public/images` are from Unsplash and are used
under the Unsplash License:

- Hero necklace: [Patrick Nguyen](https://unsplash.com/photos/woman-wearing-a-gold-necklace-with-interlocking-rings-eQsh5E5ZTzc)
- Vintage jewelry box: [Aliona Zahrai](https://unsplash.com/photos/collection-of-gold-and-pearl-vintage-earrings-in-jewelry-box-lgiku9zKFP8)
- Bracelet: [Mahbod Akhzami](https://unsplash.com/photos/a-womans-hand-with-a-bracelet-on-it-_UzP7G2f-_I)
- Pearl earrings: [Stephan Koning](https://unsplash.com/photos/a-pair-of-black-and-gold-earrings-with-a-pearl-0twGcvn-i0E)
- Gold necklace: [Process AG](https://unsplash.com/photos/gold-colored-necklace-OEuo7nx97fM)
- Ring: [MR O.K](https://unsplash.com/photos/person-showing-gold-colored-ring--ePHy6jg_7c)

The Semi-Precious Gemstones and Vintage Bakelite tiles use photos supplied by
Rozaya Boutique. The original Diamond and Under $100 category images were
generated for this project with OpenAI ImageGen.
