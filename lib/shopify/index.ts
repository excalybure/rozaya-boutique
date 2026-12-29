import {
  CATALOG_PAGE_SIZE,
  getCatalogPageStart,
  SHOPIFY_CONNECTION_LIMIT,
} from "lib/catalog-pagination";
import {
  idLinkedCollections,
  renamedCollections,
  retiredCollectionHandles,
} from "lib/categories";
import {
  HIDDEN_PRODUCT_TAG,
  SHOPIFY_GRAPHQL_API_ENDPOINT,
  TAGS,
} from "lib/constants";
import { isShopifyError } from "lib/type-guards";
import { ensureStartsWith } from "lib/utils";
import {
  unstable_cacheLife as cacheLife,
  unstable_cacheTag as cacheTag,
  revalidateTag,
} from "next/cache";
import { cookies, headers } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import {
  addToCartMutation,
  createCartMutation,
  editCartItemsMutation,
  removeFromCartMutation,
} from "./mutations/cart";
import { getCartQuery } from "./queries/cart";
import {
  getCollectionProductsQuery,
  getCollectionQuery,
  getCollectionsQuery,
} from "./queries/collection";
import { getMenuQuery } from "./queries/menu";
import { getPageQuery, getPagesQuery } from "./queries/page";
import {
  getProductQuery,
  getProductRecommendationsQuery,
  getProductsQuery,
  getSitemapProductsQuery,
  getVariantAvailabilityQuery,
  searchProductsQuery,
} from "./queries/product";
import {
  Cart,
  Collection,
  CollectionProductsResult,
  Connection,
  Image,
  Menu,
  Page,
  Product,
  ProductPageResult,
  ShopifyAddToCartOperation,
  ShopifyCart,
  ShopifyCartOperation,
  ShopifyCollection,
  ShopifyCollectionOperation,
  ShopifyCollectionProductsOperation,
  ShopifyCollectionsOperation,
  ShopifyCreateCartOperation,
  ShopifyMenuOperation,
  ShopifyPageOperation,
  ShopifyPagesOperation,
  ShopifyProduct,
  ShopifyProductOperation,
  ShopifyProductRecommendationsOperation,
  ShopifyProductsOperation,
  ShopifyRemoveFromCartOperation,
  ShopifySitemapProductsOperation,
  ShopifyUpdateCartOperation,
  ShopifyVariantAvailabilityOperation,
} from "./types";

const domain = process.env.SHOPIFY_STORE_DOMAIN
  ? ensureStartsWith(process.env.SHOPIFY_STORE_DOMAIN, "https://")
  : "";
const endpoint = domain ? `${domain}${SHOPIFY_GRAPHQL_API_ENDPOINT}` : "";
const key = process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN!;
export const isShopifyConfigured = Boolean(endpoint && key);

type ExtractVariables<T> = T extends { variables: object }
  ? T["variables"]
  : never;

export async function shopifyFetch<T>({
  apiVersion,
  cache,
  headers,
  query,
  variables,
}: {
  apiVersion?: string;
  cache?: RequestCache;
  headers?: HeadersInit;
  query: string;
  variables?: ExtractVariables<T>;
}): Promise<{ status: number; body: T } | never> {
  try {
    if (!endpoint) {
      throw new Error("SHOPIFY_STORE_DOMAIN environment variable is not set");
    }

    const requestEndpoint = apiVersion
      ? `${domain}/api/${apiVersion}/graphql.json`
      : endpoint;
    const result = await fetch(requestEndpoint, {
      method: "POST",
      cache,
      headers: {
        "Content-Type": "application/json",
        "X-Shopify-Storefront-Access-Token": key,
        ...headers,
      },
      body: JSON.stringify({
        ...(query && { query }),
        ...(variables && { variables }),
      }),
    });

    const body = await result.json();

    if (body.errors) {
      throw body.errors[0];
    }

    return {
      status: result.status,
      body,
    };
  } catch (e) {
    if (isShopifyError(e)) {
      throw {
        cause: e.cause?.toString() || "unknown",
        status: e.status || 500,
        message: e.message,
        query,
      };
    }

    throw {
      error: e,
      query,
    };
  }
}

const removeEdgesAndNodes = <T>(array: Connection<T>): T[] => {
  return array.edges.map((edge) => edge?.node);
};

const reshapeCart = (cart: ShopifyCart): Cart => {
  if (!cart.cost?.totalTaxAmount) {
    cart.cost.totalTaxAmount = {
      amount: "0.0",
      currencyCode: cart.cost.totalAmount.currencyCode,
    };
  }

  return {
    ...cart,
    lines: removeEdgesAndNodes(cart.lines),
  };
};

const reshapeCollection = (
  collection: ShopifyCollection | null,
): Collection | undefined => {
  if (!collection) return undefined;

  const { id, ...details } = collection;
  const linked = idLinkedCollections.find(({ shopifyId }) => shopifyId === id);
  if (!linked && retiredCollectionHandles.includes(collection.handle)) {
    return undefined;
  }
  const renamed = renamedCollections.find(
    ({ legacyHandle }) => legacyHandle === collection.handle,
  );
  return {
    ...details,
    title: linked?.title ?? collection.title,
    path: linked?.href ?? renamed?.href ?? `/search/${collection.handle}`,
  };
};

const reshapeCollections = (collections: ShopifyCollection[]) => {
  const reshapedCollections = [];

  for (const collection of collections) {
    if (collection) {
      const reshapedCollection = reshapeCollection(collection);

      if (reshapedCollection) {
        reshapedCollections.push(reshapedCollection);
      }
    }
  }

  return reshapedCollections;
};

const reshapeImages = (images: Connection<Image>, productTitle: string) => {
  const flattened = removeEdgesAndNodes(images);

  return flattened.map((image) => {
    const filename = image.url.match(/.*\/(.*)\..*/)?.[1];
    return {
      ...image,
      altText: image.altText || `${productTitle} - ${filename}`,
    };
  });
};

const reshapeProduct = (
  product: ShopifyProduct,
  filterHiddenProducts: boolean = true,
) => {
  if (
    !product ||
    (filterHiddenProducts && product.tags.includes(HIDDEN_PRODUCT_TAG))
  ) {
    return undefined;
  }

  const { images, variants, ...rest } = product;

  return {
    ...rest,
    images: reshapeImages(images, product.title),
    variants: removeEdgesAndNodes(variants),
  };
};

const reshapeProducts = (products: ShopifyProduct[]) => {
  const reshapedProducts = [];

  for (const product of products) {
    if (product) {
      const reshapedProduct = reshapeProduct(product);

      if (reshapedProduct) {
        reshapedProducts.push(reshapedProduct);
      }
    }
  }

  return reshapedProducts;
};

export async function createCart(): Promise<Cart> {
  const res = await shopifyFetch<ShopifyCreateCartOperation>({
    query: createCartMutation,
  });

  return reshapeCart(res.body.data.cartCreate.cart);
}

export class CartItemUnavailableError extends Error {}

export async function assertVariantsAvailableForSale(ids: string[]) {
  const res = await shopifyFetch<ShopifyVariantAvailabilityOperation>({
    query: getVariantAvailabilityQuery,
    variables: { ids },
    cache: "no-store",
  });
  const availableIds = new Set(
    res.body.data.nodes
      .filter((node) => node?.availableForSale === true)
      .map((node) => node?.id),
  );

  if (ids.some((id) => !availableIds.has(id))) {
    throw new CartItemUnavailableError("This item is no longer available.");
  }
}

export async function addToCart(
  lines: { merchandiseId: string; quantity: number }[],
): Promise<Cart> {
  await assertVariantsAvailableForSale(lines.map((line) => line.merchandiseId));

  const cartId = (await cookies()).get("cartId")?.value!;
  const res = await shopifyFetch<ShopifyAddToCartOperation>({
    query: addToCartMutation,
    variables: {
      cartId,
      lines,
    },
  });
  const { cart, userErrors } = res.body.data.cartLinesAdd;
  if (!cart || userErrors.length) {
    throw new Error(userErrors[0]?.message ?? "Shopify did not return a cart.");
  }
  return reshapeCart(cart);
}

export async function removeFromCart(lineIds: string[]): Promise<Cart> {
  const cartId = (await cookies()).get("cartId")?.value!;
  const res = await shopifyFetch<ShopifyRemoveFromCartOperation>({
    query: removeFromCartMutation,
    variables: {
      cartId,
      lineIds,
    },
  });

  return reshapeCart(res.body.data.cartLinesRemove.cart);
}

export async function updateCart(
  lines: { id: string; merchandiseId: string; quantity: number }[],
): Promise<Cart> {
  const cartId = (await cookies()).get("cartId")?.value!;
  const res = await shopifyFetch<ShopifyUpdateCartOperation>({
    query: editCartItemsMutation,
    variables: {
      cartId,
      lines,
    },
  });

  const { cart, userErrors } = res.body.data.cartLinesUpdate;
  if (!cart || userErrors.length) {
    throw new Error(userErrors[0]?.message ?? "Shopify did not return a cart.");
  }
  return reshapeCart(cart);
}

export async function getCart(): Promise<Cart | undefined> {
  "use cache: private";
  cacheTag(TAGS.cart);
  cacheLife("seconds");

  if (!isShopifyConfigured) {
    return undefined;
  }

  const cartId = (await cookies()).get("cartId")?.value;

  if (!cartId) {
    return undefined;
  }

  const res = await shopifyFetch<ShopifyCartOperation>({
    query: getCartQuery,
    variables: { cartId },
  });

  // Old carts becomes `null` when you checkout.
  if (!res.body.data.cart) {
    return undefined;
  }

  return reshapeCart(res.body.data.cart);
}

export async function getCollection(
  handle: string,
): Promise<Collection | undefined> {
  "use cache";
  cacheTag(TAGS.collections);
  cacheLife("days");

  if (!isShopifyConfigured) {
    return undefined;
  }

  async function fetchCollection(
    variables: ShopifyCollectionOperation["variables"],
  ) {
    const res = await shopifyFetch<ShopifyCollectionOperation>({
      query: getCollectionQuery,
      variables,
    });
    return res.body.data.collection;
  }

  const linked = idLinkedCollections.find((entry) => entry.handle === handle);
  let collection = await fetchCollection(
    linked ? { id: linked.shopifyId } : { handle },
  );
  if (linked && !collection) {
    // Pick up a newly published collection without caching its notice for days.
    cacheLife("minutes");
    return undefined;
  }
  if (!collection) {
    // Shopify can keep the old handle when the merchant changes the title.
    const renamed = renamedCollections.find((entry) => entry.handle === handle);
    if (renamed)
      collection = await fetchCollection({ handle: renamed.legacyHandle });
  }

  return reshapeCollection(collection);
}

export async function getCollectionProducts({
  collection,
  filters,
  reverse,
  sortKey,
}: {
  collection: string;
  filters?: Record<string, unknown>[];
  reverse?: boolean;
  sortKey?: string;
}): Promise<Product[]> {
  const result = await getCollectionProductsWithFilters({
    collection,
    filters,
    reverse,
    sortKey,
    pageSize: 100,
  });

  return result?.products ?? [];
}

export async function getCollectionProductsWithFilters({
  collection,
  filters,
  page = 1,
  pageSize = CATALOG_PAGE_SIZE,
  reverse,
  sortKey,
}: {
  collection: string;
  filters?: Record<string, unknown>[];
  page?: number;
  pageSize?: number;
  reverse?: boolean;
  sortKey?: string;
}): Promise<CollectionProductsResult | null> {
  "use cache";
  cacheTag(TAGS.collections, TAGS.products);
  if (collection === "hidden-homepage-featured-items") {
    cacheLife("minutes");
  } else {
    cacheLife("days");
  }

  if (!isShopifyConfigured) {
    console.log(
      `Skipping getCollectionProducts for '${collection}' - Shopify not configured`,
    );
    return page === 1
      ? { products: [], filters: [], hasNextPage: false }
      : null;
  }

  async function fetchProducts(
    first: number,
    after?: string,
    includeProducts = true,
  ) {
    const res = await shopifyFetch<ShopifyCollectionProductsOperation>({
      query: getCollectionProductsQuery,
      variables: {
        handle: collection,
        filters,
        reverse,
        sortKey: sortKey === "CREATED_AT" ? "CREATED" : sortKey,
        first,
        after,
        includeProducts,
      },
    });
    return res.body.data.collection?.products;
  }

  const start = await getCatalogPageStart(
    page,
    pageSize,
    async (first, after) =>
      (await fetchProducts(first, after, false))?.pageInfo,
  );
  if (!start) return null;

  const productConnection = await fetchProducts(pageSize, start.after);
  if (!productConnection) {
    console.log(`No collection found for \`${collection}\``);
    return page === 1
      ? { products: [], filters: [], hasNextPage: false }
      : null;
  }
  const { edges, pageInfo } = productConnection;
  if (!edges)
    throw new Error("Shopify did not return collection product edges.");
  if (page > 1 && !edges.length) return null;

  return {
    products: reshapeProducts(removeEdgesAndNodes({ edges })),
    filters: productConnection.filters ?? [],
    hasNextPage: pageInfo.hasNextPage,
  };
}

export async function getCollections(): Promise<Collection[]> {
  "use cache";
  cacheTag(TAGS.collections);
  cacheLife("days");

  if (!isShopifyConfigured) {
    console.log("Skipping getCollections - Shopify not configured");
    return [
      {
        handle: "",
        title: "All",
        description: "All products",
        seo: {
          title: "All",
          description: "All products",
        },
        path: "/search",
        updatedAt: new Date().toISOString(),
      },
    ];
  }

  const res = await shopifyFetch<ShopifyCollectionsOperation>({
    query: getCollectionsQuery,
  });
  const shopifyCollections = removeEdgesAndNodes(res.body?.data?.collections);
  const collections = [
    {
      handle: "",
      title: "All",
      description: "All products",
      seo: {
        title: "All",
        description: "All products",
      },
      path: "/search",
      updatedAt: new Date().toISOString(),
    },
    // Keep internal and homepage collections out of the shopping navigation.
    ...reshapeCollections(shopifyCollections).filter(
      (collection) =>
        !collection.handle.startsWith("hidden") &&
        collection.handle !== "frontpage",
    ),
  ];

  return collections;
}

export async function getMenu(handle: string): Promise<Menu[]> {
  "use cache";
  cacheTag(TAGS.collections);
  cacheLife("days");

  if (!isShopifyConfigured) {
    console.log(`Skipping getMenu for '${handle}' - Shopify not configured`);
    return [];
  }

  const res = await shopifyFetch<ShopifyMenuOperation>({
    query: getMenuQuery,
    variables: {
      handle,
    },
  });

  return (
    res.body?.data?.menu?.items.map((item: { title: string; url: string }) => ({
      title: item.title,
      path: item.url
        .replace(domain, "")
        .replace("/collections", "/search")
        .replace("/pages", ""),
    })) || []
  );
}

export async function getPage(handle: string): Promise<Page | undefined> {
  if (!isShopifyConfigured) {
    return undefined;
  }

  const res = await shopifyFetch<ShopifyPageOperation>({
    query: getPageQuery,
    variables: { handle },
  });

  return res.body.data.pageByHandle;
}

export async function getPages(): Promise<Page[]> {
  if (!isShopifyConfigured) {
    return [];
  }

  const res = await shopifyFetch<ShopifyPagesOperation>({
    query: getPagesQuery,
  });

  return removeEdgesAndNodes(res.body.data.pages);
}

export async function getProduct(handle: string): Promise<Product | undefined> {
  "use cache";
  cacheTag(TAGS.products, TAGS.collections);
  cacheLife("days");

  if (!isShopifyConfigured) {
    console.log(`Skipping getProduct for '${handle}' - Shopify not configured`);
    return undefined;
  }

  const res = await shopifyFetch<ShopifyProductOperation>({
    query: getProductQuery,
    variables: {
      handle,
    },
  });

  return reshapeProduct(res.body.data.product, false);
}

export async function getProductRecommendations(
  productId: string,
): Promise<Product[]> {
  "use cache";
  cacheTag(TAGS.products);
  cacheLife("days");

  if (!isShopifyConfigured) {
    return [];
  }

  const res = await shopifyFetch<ShopifyProductRecommendationsOperation>({
    query: getProductRecommendationsQuery,
    variables: {
      productId,
    },
  });

  return reshapeProducts(res.body.data.productRecommendations);
}

export async function getProductPage({
  page,
  query,
  reverse,
  sortKey,
}: {
  page: number;
  query?: string;
  reverse?: boolean;
  sortKey?: string;
}): Promise<ProductPageResult | null> {
  "use cache";
  cacheTag(TAGS.products);
  cacheLife("days");

  if (!isShopifyConfigured) {
    return page === 1 ? { products: [], hasNextPage: false } : null;
  }

  const relevance = sortKey === "RELEVANCE";
  const searchByRelevance = relevance && Boolean(query);
  // The products connection's relevance cursors can skip or repeat entries.
  // Use a stable catalog order unless there is a keyword to rank against.
  async function fetchProducts(
    first: number,
    after?: string,
    includeProducts = true,
  ) {
    const paging = { first, after, includeProducts };
    const res = await shopifyFetch<ShopifyProductsOperation>({
      query: searchByRelevance ? searchProductsQuery : getProductsQuery,
      variables: searchByRelevance
        ? { ...paging, query }
        : { ...paging, query, reverse, sortKey: relevance ? "ID" : sortKey },
    });
    return res.body.data.products;
  }

  const start = await getCatalogPageStart(
    page,
    CATALOG_PAGE_SIZE,
    async (first, after) => (await fetchProducts(first, after, false)).pageInfo,
    // Search ranking can vary with batch size, so match the displayed page size.
    searchByRelevance ? CATALOG_PAGE_SIZE : SHOPIFY_CONNECTION_LIMIT,
  );
  if (!start) return null;

  const { edges, pageInfo } = await fetchProducts(
    CATALOG_PAGE_SIZE,
    start.after,
  );
  if (!edges) throw new Error("Shopify did not return product edges.");
  if (page > 1 && !edges.length) return null;

  return {
    products: reshapeProducts(removeEdgesAndNodes({ edges })),
    hasNextPage: pageInfo.hasNextPage,
  };
}

export async function getSitemapProducts(): Promise<
  Pick<Product, "handle" | "updatedAt">[]
> {
  "use cache";
  cacheTag(TAGS.products);
  cacheLife("days");

  if (!isShopifyConfigured) return [];

  const products: Pick<Product, "handle" | "updatedAt">[] = [];
  const seenCursors = new Set<string>();
  let after: string | undefined;
  while (true) {
    const res = await shopifyFetch<ShopifySitemapProductsOperation>({
      query: getSitemapProductsQuery,
      variables: { first: SHOPIFY_CONNECTION_LIMIT, after },
    });
    const { nodes, pageInfo } = res.body.data.products;
    for (const { handle, updatedAt, tags } of nodes) {
      if (!tags.includes(HIDDEN_PRODUCT_TAG))
        products.push({ handle, updatedAt });
    }
    if (!pageInfo.hasNextPage) return products;
    if (
      !pageInfo.endCursor ||
      seenCursors.has(pageInfo.endCursor) ||
      !nodes.length
    ) {
      throw new Error("Shopify sitemap pagination did not advance.");
    }
    after = pageInfo.endCursor;
    seenCursors.add(after);
  }
}

// This is called from `app/api/revalidate.ts` so providers can control revalidation logic.
export async function revalidate(req: NextRequest): Promise<NextResponse> {
  // We always need to respond with a 200 status code to Shopify,
  // otherwise it will continue to retry the request.
  const collectionWebhooks = [
    "collections/create",
    "collections/delete",
    "collections/update",
  ];
  const productWebhooks = [
    "products/create",
    "products/delete",
    "products/update",
    "inventory_levels/update",
  ];
  const topic = (await headers()).get("x-shopify-topic") || "unknown";
  const secret = req.nextUrl.searchParams.get("secret");
  const isCollectionUpdate = collectionWebhooks.includes(topic);
  const isProductUpdate = productWebhooks.includes(topic);

  if (!secret || secret !== process.env.SHOPIFY_REVALIDATION_SECRET) {
    console.error("Invalid revalidation secret.");
    return NextResponse.json({ status: 401 });
  }

  if (!isCollectionUpdate && !isProductUpdate) {
    // We don't need to revalidate anything for any other topics.
    return NextResponse.json({ status: 200 });
  }

  if (isCollectionUpdate) {
    revalidateTag(TAGS.collections, "seconds");
  }

  if (isProductUpdate) {
    revalidateTag(TAGS.products, "seconds");
  }

  return NextResponse.json({ status: 200, revalidated: true, now: Date.now() });
}
