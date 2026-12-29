// Explicit loopback opt-in. Neither Vercel nor a production build may use
// SQLite, the local mailbox or a simulated checkout.
export function offerOrigin() {
  const value = process.env.OFFERS_LOCAL_ORIGIN;
  if (
    process.env.VERCEL ||
    process.env.NODE_ENV === "production" ||
    !value ||
    !/^http:\/\/localhost:[1-9]\d{0,4}$/.test(value)
  )
    return null;
  try {
    return new URL(value).origin === value ? value : null;
  } catch {
    return null;
  }
}

export type OfferCatalogConfig = { shop?: string; access?: string };

export function offerCatalogConfig(
  domain = process.env.SHOPIFY_STORE_DOMAIN,
): OfferCatalogConfig | null {
  const shop = process.env.OFFERS_TEST_SHOP;
  const access = process.env.OFFERS_TEST_STOREFRONT_TOKEN;
  const valid = /^[-a-z0-9]+\.myshopify\.com$/;
  // Never fall back to another shop on partial test-store configuration.
  if (shop || access)
    return shop && access && valid.test(shop) ? { shop, access } : null;
  const storefront = domain?.replace(/^https:\/\//, "").replace(/\/$/, "");
  return storefront && valid.test(storefront) ? { shop: storefront } : {};
}
