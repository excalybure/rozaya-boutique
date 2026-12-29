import type { CartItem, Product, ProductVariant } from "lib/shopify/types";
import type { CustomerPrivacy } from "./customer-privacy";

const measurementId = "G-TRN9M05P8C";
const scriptId = "rozaya-google-analytics";

export type AnalyticsItem = {
  item_id: string;
  item_name: string;
  item_variant?: string;
  price: number;
  quantity: number;
};

type AnalyticsEvents = {
  view_item: { currency: string; value: number; items: AnalyticsItem[] };
  add_to_cart: { currency: string; value: number; items: AnalyticsItem[] };
  begin_checkout: { currency: string; value: number; items: AnalyticsItem[] };
  generate_lead: { lead_source: string };
};

let activePrivacy: CustomerPrivacy | null = null;

// Google's tag only accepts commands queued as an arguments object.
function gtag(..._command: unknown[]) {
  const host = window as Window & { dataLayer?: unknown[] };
  (host.dataLayer ??= []).push(arguments);
}

/** Returns whether the tag is installed and events may be sent. */
export function syncGoogleAnalytics(privacy: CustomerPrivacy): boolean {
  activePrivacy = privacy;
  const installed = document.getElementById(scriptId);
  if (!privacy.analyticsProcessingAllowed()) {
    // Removing the script would leave its navigation listeners running.
    if (installed) window.location.reload();
    return false;
  }
  if (installed) return true;

  gtag("consent", "default", {
    analytics_storage: "granted",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
  gtag("js", new Date());
  gtag("config", measurementId);
  const script = document.createElement("script");
  script.id = scriptId;
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
  document.head.appendChild(script);
  return true;
}

/** Drops the event, without queueing it, unless analytics is allowed now. */
export function trackEvent<Name extends keyof AnalyticsEvents>(
  name: Name,
  params: AnalyticsEvents[Name],
) {
  if (
    !activePrivacy?.analyticsProcessingAllowed() ||
    !document.getElementById(scriptId)
  ) {
    return;
  }
  gtag("event", name, params);
}

// Matches the Merchant Center feed's item IDs (lib/merchant/feed.ts).
function getItemId(variantId: string) {
  return `shopify_${variantId.split("/").pop()}`;
}

function getItemVariant(title: string) {
  return title === "Default Title" ? {} : { item_variant: title };
}

export function getProductEvent(
  product: Pick<Product, "title">,
  variant: ProductVariant,
) {
  const price = Number(variant.price.amount);
  return {
    currency: variant.price.currencyCode,
    value: price,
    items: [
      {
        item_id: getItemId(variant.id),
        item_name: product.title,
        ...getItemVariant(variant.title),
        price,
        quantity: 1,
      },
    ],
  };
}

export function getCheckoutEvent(lines: CartItem[]) {
  return {
    currency: lines[0]?.cost.totalAmount.currencyCode ?? "USD",
    value: lines.reduce(
      (sum, line) => sum + Number(line.cost.totalAmount.amount),
      0,
    ),
    items: lines.map((line) => ({
      item_id: getItemId(line.merchandise.id),
      item_name: line.merchandise.product.title,
      ...getItemVariant(line.merchandise.title),
      price: Number(line.cost.totalAmount.amount) / line.quantity,
      quantity: line.quantity,
    })),
  };
}
