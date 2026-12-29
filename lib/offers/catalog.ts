import { readFileSync } from "node:fs";
import type { OfferCatalogConfig } from "./config";
import type { Catalog, Variant } from "./store";

export function parsePrice(value: string) {
  const match = /^(\d+)(?:\.(\d{1,2})0*)?$/.exec(value);
  if (!match) return 0;
  const cents =
    Number(match[1]) * 100 + Number((match[2] ?? "").padEnd(2, "0"));
  return Number.isSafeInteger(cents) ? cents : 0;
}

export const fixtureId = "gid://shopify/ProductVariant/1001";
export const fixtures: Variant[] = [
  {
    id: fixtureId,
    title: "Vintage Oval Ring",
    price: 22500,
    currency: "USD",
    available: true,
    floor: 19000,
  },
  {
    id: "gid://shopify/ProductVariant/1002",
    title: "Sample Earrings",
    price: 35050,
    currency: "USD",
    available: true,
    floor: 27500,
  },
];

// Local files are private, and re-read on every check, including CLI decisions.
export function localCatalog(
  dir: string,
  config: OfferCatalogConfig | null = {},
  fetchImpl = fetch,
): Catalog {
  if (!config) throw new Error("Incomplete test catalog configuration");
  const { shop, access } = config;
  return async (id) => {
    if (!access && (!shop || fixtures.some((item) => item.id === id))) {
      const items: Variant[] = JSON.parse(
        readFileSync(`${dir}/fixtures.json`, "utf8"),
      );
      return items.find((item) => item.id === id) ?? null;
    }
    // Normal storefront products use Shopify's tokenless public catalog.
    const headers: Record<string, string> = {
      "content-type": "application/json",
    };
    if (access) headers["X-Shopify-Storefront-Access-Token"] = access;
    const response = await fetchImpl(
      `https://${shop}/api/2026-10/graphql.json`,
      {
        method: "POST",
        cache: "no-store",
        redirect: "error",
        signal: AbortSignal.timeout(8000),
        headers,
        body: JSON.stringify({
          query: `query OfferVariant($id: ID!) {
        node(id: $id) { ... on ProductVariant { id title availableForSale currentlyNotInStock product { title } price { amount currencyCode } } }
      }`,
          variables: { id },
        }),
      },
    );
    if (!response.ok) throw new Error("Catalog unavailable");
    const result = await response.json();
    if (result.errors || !result.data || !("node" in result.data))
      throw new Error("Incomplete catalog response");
    const v = result.data.node;
    if (!v || v.id !== id) return null;
    const floors = JSON.parse(readFileSync(`${dir}/floors.json`, "utf8"));
    return {
      id: v.id,
      title:
        v.title && v.title !== "Default Title"
          ? `${v.product.title} · ${v.title}`
          : v.product.title,
      available: v.availableForSale === true && v.currentlyNotInStock === false,
      price: parsePrice(v.price.amount),
      currency: v.price.currencyCode,
      floor: floors[id],
    };
  };
}
