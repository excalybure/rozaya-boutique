# Shopify catalog maintenance

This local tool reads the Shopify Admin catalog, not just products available on the storefront. It has no edit, publish, archive, or delete command, even when the installed app has `write_products`.

## Connect the installed app

In the Shopify Dev Dashboard, open **Rozaya Catalog Maintenance → Settings** to find the **Client ID** and **Client secret**. The app and store must belong to the same Shopify organization for [client credentials authentication](https://shopify.dev/docs/apps/build/authentication-authorization/access-tokens/client-credentials-grant).

Use a local editor to create `.env.shopify-admin.local` at the repository root, using your own values in place of these placeholders:

```dotenv
SHOPIFY_ADMIN_SHOP_DOMAIN=your-store.myshopify.com
SHOPIFY_ADMIN_CLIENT_ID=your-client-id
SHOPIFY_ADMIN_CLIENT_SECRET=your-client-secret
```

Use the `myshopify.com` hostname without `https://`, not `rozaya-boutique.com` or the `admin.shopify.com` URL. Git ignores this file. Keep it private: don't paste credentials into chat, log them, commit the file, or add these variables to Vercel or the storefront's `.env.local`. If you already use a local secret manager, you can supply the same variables through the process environment instead and omit `--env-file` below. The tool requests a short-lived Admin token from Shopify and keeps it in memory; you don't need to copy a token yourself.

## Run the first audit

From the repository root, with Node.js 22 or later:

```sh
node --env-file=.env.shopify-admin.local scripts/shopify-catalog-audit.mjs
```

Each successful run prints the path of a new, Git-ignored directory under `shopify-admin-reports/`:

- `catalog.json` contains the product-level snapshot, including drafts and archived listings, counts by status, and handles with blank, over-target, or body-prefix SEO descriptions. A prefix match is a review signal, not proof that the text was auto-generated or needs replacing.
- `preview.json` compares [the first batch of SEO drafts](product-seo-drafts.md) with Shopify Admin by handle. `blank_in_admin` marks an active product with a currently blank field. `already_has_description`, `not_active`, and `not_found` need review before any change. The preview is not an import file or an approval to apply changes.

No customer or order data is requested. Keep the reports private because product data can include unpublished listings. If Shopify rejects the token exchange, confirm the app is installed on the matching `myshopify.com` store, the app and store belong to the same organization, and the Client ID and secret are from that app. The Shopify installation should grant `write_products` or `read_products`.

## Preserve SEO titles when changing descriptions

The audit command is read-only. For a separately approved Shopify Admin GraphQL update, pass the existing `seo.title` unchanged alongside the new `seo.description`. On the 2026-10 API, a live pilot confirmed that `productUpdate` with only `seo.description` cleared the existing SEO title. Sending the original title alongside the new description restored it. Pilot any batch on one listing, then reread both SEO fields before proceeding. Keep descriptions at 160 characters or fewer.

The storefront removes trailing brand suffixes such as `- Rozaya Boutique` from product titles before the site layout adds `· Rozaya Boutique`. Existing Shopify SEO titles can stay as stored.
