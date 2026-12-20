import type { MerchantProduct } from "./feed";

export type MerchantShopifyConfig = {
  shopDomain: string;
  storefrontAccessToken: string;
};

type CatalogPage = {
  nodes: MerchantProduct[];
  pageInfo: { hasNextPage: boolean; endCursor: string | null };
};

type CatalogSelection = {
  pageSize?: number;
  productFields?: string;
  variantFields?: string;
};

// Supplemental selections are supplied only by the local audit, never the route.
function merchantProductsQuery({
  pageSize = 100,
  productFields = "",
  variantFields = "",
}: CatalogSelection) {
  return /* GraphQL */ `
  query MerchantProducts($after: String) @inContext(country: US, language: EN) {
    products(first: ${pageSize}, after: $after, sortKey: ID) {
      pageInfo {
        hasNextPage
        endCursor
      }
      nodes {
        id
        handle
        title
        description
        productType
        tags
        featuredImage {
          url
        }
        images(first: 11) {
          nodes { url }
          pageInfo { hasNextPage }
        }
        metal: metafield(namespace: "custom", key: "metal") { value }
        primary_stone: metafield(namespace: "custom", key: "primary_stone") { value }
        colorPattern: metafield(namespace: "shopify", key: "color-pattern") {
          references(first: 2) {
            nodes { ... on Metaobject { label: field(key: "label") { value } } }
          }
        }
        ${productFields}
        variants(first: 2) {
          pageInfo {
            hasNextPage
          }
          nodes {
            id
            availableForSale
            weight
            weightUnit
            price {
              amount
              currencyCode
            }
            ${variantFields}
          }
        }
      }
    }
  }
`;
}

export async function getMerchantProducts(
  config: MerchantShopifyConfig,
  fetcher: typeof fetch = fetch,
  selection: CatalogSelection = {},
): Promise<MerchantProduct[]> {
  const shopDomain = config.shopDomain
    .replace(/^https:\/\//, "")
    .replace(/\/$/, "");
  const validDomain = /^[a-z0-9][a-z0-9-]*\.myshopify\.com$/i.test(shopDomain);
  const validToken = /^[a-f0-9]{32}$/i.test(config.storefrontAccessToken);
  if (!validDomain || !validToken) {
    throw new Error(
      "Merchant Center Storefront configuration is missing or invalid.",
    );
  }
  const endpoint = `https://${shopDomain}/api/2026-10/graphql.json`;
  const query = merchantProductsQuery(selection);
  const products: MerchantProduct[] = [];
  const cursors = new Set<string>();
  const productIds = new Set<string>();
  const signal = AbortSignal.timeout(45000);
  let after: string | null = null;
  while (true) {
    const response = await fetcher(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Shopify-Storefront-Access-Token": config.storefrontAccessToken,
      },
      body: JSON.stringify({
        query,
        variables: { after },
      }),
      cache: "no-store",
      redirect: "error",
      signal,
    });
    if (!response.ok) {
      throw new Error(
        `Merchant Center catalog request failed (${response.status}).`,
      );
    }
    const body: { data?: { products?: CatalogPage }; errors?: unknown[] } =
      await response.json();
    const page = body.data?.products;
    if (
      body.errors?.length ||
      !Array.isArray(page?.nodes) ||
      typeof page.pageInfo?.hasNextPage !== "boolean"
    ) {
      throw new Error(
        "Merchant Center catalog returned an incomplete GraphQL response.",
      );
    }
    if ((page.pageInfo.hasNextPage || after !== null) && !page.nodes.length) {
      throw new Error("Merchant Center catalog pagination did not advance.");
    }
    if (page.pageInfo.hasNextPage) {
      const nextCursor = page.pageInfo.endCursor;
      if (
        typeof nextCursor !== "string" ||
        !nextCursor ||
        cursors.has(nextCursor)
      ) {
        throw new Error("Merchant Center catalog pagination did not advance.");
      }
      cursors.add(nextCursor);
      after = nextCursor;
    }
    for (const product of page.nodes) {
      if (
        !product?.id ||
        !Array.isArray(product.variants?.nodes) ||
        typeof product.variants.pageInfo?.hasNextPage !== "boolean"
      ) {
        throw new Error(
          "Merchant Center catalog returned an incomplete product.",
        );
      }
      if (productIds.has(product.id)) {
        throw new Error("Duplicate product ID in Merchant Center catalog.");
      }
      productIds.add(product.id);
    }
    products.push(...page.nodes);
    if (!page.pageInfo.hasNextPage) {
      return products;
    }
  }
}
