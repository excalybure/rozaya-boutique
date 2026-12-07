import "server-only";
import type { SubscriberServiceConfig } from "./service";

const VALID_SHOP_DOMAIN = /^[a-z0-9][a-z0-9-]{0,62}\.myshopify\.com$/i;

function normalizeShopDomain(raw: string | undefined): string {
  return (raw ?? "")
    .trim()
    .replace(/^https?:\/\//i, "")
    .replace(/\/+$/, "")
    .toLowerCase();
}

export function getTurnstileSiteKey(): string | null {
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim() ?? "";
  const secretKey = process.env.TURNSTILE_SECRET_KEY?.trim() ?? "";
  // Only expose the widget to browsers when server verification is also active.
  if (!siteKey || !secretKey) {
    return null;
  }
  return siteKey;
}

export type SubscriberUiConfig = {
  enabled: boolean;
  turnstileSiteKey: string | null;
};

export function getSubscriberUiConfig(): SubscriberUiConfig {
  const serviceConfig = getSubscriberServiceConfig();
  if (!serviceConfig) {
    return { enabled: false, turnstileSiteKey: null };
  }
  return {
    enabled: true,
    turnstileSiteKey: getTurnstileSiteKey(),
  };
}

export function getSubscriberServiceConfig(): SubscriberServiceConfig | null {
  const shopDomain = normalizeShopDomain(process.env.SHOPIFY_STORE_DOMAIN);
  // Use strictly the dedicated least-privilege subscriber app (read_customers,
  // write_customers). Never fall back to local catalog maintenance credentials.
  const clientId = process.env.SHOPIFY_SUBSCRIBERS_CLIENT_ID?.trim() ?? "";
  const clientSecret =
    process.env.SHOPIFY_SUBSCRIBERS_CLIENT_SECRET?.trim() ?? "";

  if (!VALID_SHOP_DOMAIN.test(shopDomain) || !clientId || !clientSecret) {
    return null;
  }

  const turnstileSecretKey = process.env.TURNSTILE_SECRET_KEY?.trim() || null;

  return {
    shopDomain,
    clientId,
    clientSecret,
    turnstileSecretKey,
  };
}
