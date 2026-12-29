import Filters from "components/layout/search/filters";
import Grid from "components/grid";
import ProductGridItems from "components/layout/product-grid-items";
import CatalogPagination from "components/layout/search/pagination";
import {
  allJewelry,
  categories,
  idLinkedCollections,
  jewelrySets,
  renamedCollections,
  under100,
} from "lib/categories";
import {
  getCatalogPage,
  getCatalogPageUrl,
  type CatalogSearchParams,
} from "lib/catalog-pagination";
import { getCatalogSort } from "lib/constants";
import { catalogTitle, getCatalogCanonicalUrl } from "lib/seo";
import {
  getCollection,
  getCollectionProductsWithFilters,
  isShopifyConfigured,
} from "lib/shopify";
import { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";

type CategoryPageProps = {
  params: Promise<{ collection: string }>;
  searchParams?: Promise<CatalogSearchParams>;
};

function getSearchParamValues(value: string | string[] | undefined) {
  if (!value) return [];

  return Array.isArray(value) ? value : [value];
}

function getProductFilters(searchParams: CatalogSearchParams) {
  const filters: Record<string, unknown>[] = [];

  for (const [key, value] of Object.entries(searchParams)) {
    const values = getSearchParamValues(value).filter(Boolean);

    if (!key.startsWith("filter.")) continue;

    for (const currentValue of values) {
      if (key === "filter.p.tag") {
        filters.push({ tag: currentValue });
        continue;
      }

      if (key === "filter.p.product_type") {
        filters.push({ productType: currentValue });
        continue;
      }

      if (key === "filter.p.vendor") {
        filters.push({ vendor: currentValue });
        continue;
      }

      if (key.startsWith("filter.p.m.")) {
        const [, , , namespace, metafieldKey] = key.split(".");

        if (namespace && metafieldKey) {
          filters.push({
            productMetafield: {
              namespace,
              key: metafieldKey,
              value: currentValue,
            },
          });
        }
      }
    }
  }

  return filters;
}

function titleFromHandle(handle: string) {
  const renamed = renamedCollections.find((entry) => entry.handle === handle);
  if (renamed) return renamed.title;

  return handle
    .split("-")
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

const collectionIntros = new Map([
  [
    allJewelry.handle,
    "Explore jewelry by shape, color and scale. Start with a piece you wear often and compare its proportions with the measurements in each listing.",
  ],
  [
    "art-deco",
    "Look for the geometry of Art Deco in stepped edges, repeated shapes and contrasting colors. Check each listing for details about the piece’s age.",
  ],
  [
    "bracelets",
    "For a cuff bracelet, check the opening as well as the inside width. For a slip-on bangle, compare the inside diameter with one that slides comfortably over your hand.",
  ],
  [
    "earrings",
    "For a close fit, start with studs or small hoops. For movement, compare the length of drop and dangle earrings. Check the fastening for clip-on or pierced styles.",
  ],
  [
    jewelrySets.handle,
    "Compare the shapes and colors that tie a jewelry set together. Check the listing for which pieces are included and how each one fastens.",
  ],
  [
    "rings",
    "Start with your ring size, then consider the width of the band. A wide band can feel snugger than a narrow one in the same size.",
  ],
  [
    under100.handle,
    "Looking for a jewelry gift under $100? Start with a style they wear often, like a pair of hoops. For a pendant, check whether a chain is included.",
  ],
  [
    "necklaces",
    "Compare pearl strands and pendant necklaces with a necklace you already wear. To see where a pendant will sit, allow for its drop and check whether the chain is included.",
  ],
  [
    "semi-precious-gemstones",
    "Explore semi-precious gemstone jewelry by color and cut. Look closely at the photos to compare subtle variations in tone, banding and pattern.",
  ],
  [
    "signed-costume-jewelry",
    "Explore signed costume jewelry. When comparing maker’s marks, look for initials, logos or names on the clasp, the back of a piece or a small hanging tag.",
  ],
]);

const collectionSeo = new Map([
  ["art-deco", { title: "Art Deco Jewelry | Pendants & Earrings" }],
  [
    "hoop-earrings",
    { title: "Hoop Earrings | Sterling Silver & 14K Gold Styles" },
  ],
  [
    "heart-necklaces-and-pendants",
    { title: "Heart Necklaces & Pendants | Silver & Gemstones" },
  ],
  [
    "rings",
    {
      title: "Rings | Vintage, Sterling Silver & Gemstone",
      description:
        "Shop one-of-a-kind rings in sterling silver and gold, with amethyst, lapis and garnet. Check the ring size and band width in each listing.",
    },
  ],
  [
    "necklaces",
    {
      title: "Necklaces | Sterling Silver, 14K Gold & Pearl",
      description:
        "Shop pre-owned necklaces in sterling silver, 14K gold, pearl and gemstone beads. Compare lengths, pendant sizes and hallmarks.",
    },
  ],
  [
    "earrings",
    {
      title: "Earrings | Studs, Hoops, Drops & Clip-Ons",
      description:
        "Shop earrings for pierced ears and clip-on styles. Compare vintage studs, hoops and dangle earrings by size, shape and fastening.",
    },
  ],
  [
    "bracelets",
    {
      title: "Bracelets | Sterling Silver Cuffs, Bangles & Links",
      description:
        "Shop pre-owned sterling silver cuffs, bangles and link bracelets, including Taxco pieces. Compare inside width, opening and clasp.",
    },
  ],
  [
    under100.handle,
    {
      title: "Jewelry Under $100 | Necklaces, Earrings & Bracelets",
      description:
        "Shop jewelry under $100, including pendant necklaces, earrings and bracelets. Find a gift by comparing styles, colors and sizes.",
    },
  ],
]);

const relatedCollections = new Map([
  [allJewelry.handle, "necklaces"],
  ["necklaces", "semi-precious-gemstones"],
  ["pendant-necklaces", "necklaces"],
  ["clip-on-earrings", "earrings"],
  ["drop-and-dangle-earrings", "earrings"],
  ["cuff-bracelets", "bracelets"],
  ["heart-necklaces-and-pendants", "necklaces"],
  ["hoop-earrings", "earrings"],
  ["semi-precious-gemstones", "rings"],
  ["rings", "bracelets"],
  ["bracelets", "signed-costume-jewelry"],
  ["signed-costume-jewelry", "art-deco"],
  ["art-deco", "earrings"],
  ["earrings", jewelrySets.handle],
  [jewelrySets.handle, "necklaces"],
  [under100.handle, "earrings"],
]);

const budgetLink = { href: under100.href, title: "Jewelry Under $100" };
const hoopLink = { href: "/search/hoop-earrings", title: "Hoop Earrings" };
const clipLink = {
  href: "/search/clip-on-earrings",
  title: "Clip-On Earrings",
};
const heartLink = {
  href: "/search/heart-necklaces-and-pendants",
  title: "Heart Necklaces & Pendants",
};
const featuredLinks = new Map([
  [
    "earrings",
    [
      hoopLink,
      {
        href: "/search/drop-and-dangle-earrings",
        title: "Drop & Dangle Earrings",
      },
      clipLink,
      budgetLink,
    ],
  ],
  ["drop-and-dangle-earrings", [hoopLink, clipLink]],
  ["hoop-earrings", [clipLink]],
  ["clip-on-earrings", [hoopLink]],
  [
    "rings",
    categories.filter(({ handle }) => handle === "semi-precious-gemstones"),
  ],
  [
    "bracelets",
    [{ href: "/search/cuff-bracelets", title: "Cuff Bracelets" }, budgetLink],
  ],
  [
    "cuff-bracelets",
    categories.filter(({ handle }) => handle === "signed-costume-jewelry"),
  ],
  ["pendant-necklaces", [heartLink, budgetLink]],
  [
    under100.handle,
    categories.filter(
      ({ handle }) => handle === "necklaces" || handle === "bracelets",
    ),
  ],
  [
    "necklaces",
    [
      heartLink,
      { href: "/search/pendant-necklaces", title: "Pendant Necklaces" },
      budgetLink,
    ],
  ],
]);

async function getCategory(handle: string) {
  // Keep the old handle for Shopify lookups, not as a public price category.
  if (handle === under100.legacyHandle) {
    notFound();
  }

  const collection = await getCollection(handle);
  const linked = idLinkedCollections.find((entry) => entry.handle === handle);
  if (
    !collection &&
    !linked &&
    handle !== jewelrySets.handle &&
    isShopifyConfigured
  ) {
    notFound();
  }

  return {
    collection,
    description: collection?.description || collectionIntros.get(handle),
    title: collection?.title || linked?.title || titleFromHandle(handle),
    pathname: collection?.path ?? `/search/${encodeURIComponent(handle)}`,
    unavailable: Boolean(linked && !collection),
  };
}

export async function generateMetadata(
  props: CategoryPageProps,
): Promise<Metadata> {
  const params = await props.params;
  const searchParams = (await props.searchParams) ?? {};
  const { collection, description, title, pathname, unavailable } =
    await getCategory(params.collection);
  const seo = collectionSeo.get(params.collection);
  const savedTitle = collection?.seo?.title?.trim();
  const customTitle = savedTitle !== title ? savedTitle : undefined;
  const canonicalPage =
    getCatalogSort(searchParams.sort).slug ||
    getProductFilters(searchParams).length
      ? 1
      : getCatalogPage(searchParams.page);

  return {
    title: catalogTitle(customTitle || seo?.title || title),
    ...(unavailable && { robots: { index: false } }),
    alternates: {
      canonical: getCatalogCanonicalUrl(pathname, canonicalPage),
    },
    description:
      collection?.seo?.description ||
      collection?.description ||
      seo?.description ||
      description ||
      `Explore ${title.toLowerCase()} at Rozaya Boutique.`,
  };
}

export default async function CategoryPage(props: CategoryPageProps) {
  const searchParams = (await props.searchParams) ?? {};
  const params = await props.params;
  const { collection, description, title, pathname, unavailable } =
    await getCategory(params.collection);
  const page = getCatalogPage(searchParams.page);

  if (unavailable) {
    if (page > 1) redirect(getCatalogPageUrl(pathname, searchParams, 1));
    return (
      <section className="py-4 lg:py-0">
        <h1 className="font-heading text-4xl tracking-[-0.03em] text-burgundy sm:text-5xl">
          {title}
        </h1>
        <p className="mt-4 font-sans text-sm leading-7 text-charcoal/70">
          This collection is not available to shop yet.
        </p>
        <Link
          href="/search"
          className="mt-6 inline-block font-sans text-sm text-burgundy underline underline-offset-4"
        >
          Browse all jewelry
        </Link>
      </section>
    );
  }

  const useSetsTaxonomy =
    !collection && params.collection === jewelrySets.handle;
  const { sortKey, reverse } = getCatalogSort(searchParams.sort);
  const productFilters = getProductFilters(searchParams);
  if (useSetsTaxonomy) {
    // Shopify's Storefront category filter takes the short taxonomy ID, not a GID.
    productFilters.push({ category: { id: jewelrySets.taxonomyId } });
  }
  const result = await getCollectionProductsWithFilters({
    collection: useSetsTaxonomy
      ? allJewelry.handle
      : (collection?.handle ?? params.collection),
    filters: productFilters,
    page,
    sortKey,
    reverse,
  });
  if (!result) redirect(getCatalogPageUrl(pathname, searchParams, 1));
  const { products, filters, hasNextPage } = result;
  const relatedHandle = relatedCollections.get(params.collection);
  const related = categories.find(({ handle }) => handle === relatedHandle);
  const links = [...(featuredLinks.get(params.collection) ?? []), related];

  return (
    <section className="py-4 lg:py-0">
      <header className="mb-10 border-b border-burgundy/15 pb-8 sm:mb-12 sm:pb-10">
        <p className="mb-3 font-sans text-[10px] font-semibold uppercase tracking-[0.26em] text-gold-dark">
          Shop by category
        </p>
        <h1 className="font-heading text-4xl tracking-[-0.03em] text-burgundy sm:text-5xl">
          {title}
        </h1>
        {description ? (
          <p className="mt-4 max-w-2xl font-sans text-sm leading-7 text-charcoal/70">
            {description}
            {products.length > 0 && page === 1 && !productFilters.length
              ? links.map((link) =>
                  link ? (
                    <Link
                      key={link.href}
                      href={link.href}
                      prefetch={false}
                      className="ml-1 text-burgundy underline underline-offset-4"
                    >
                      Explore {link.title}
                    </Link>
                  ) : null,
                )
              : null}
          </p>
        ) : null}
      </header>

      <div className="flex flex-col gap-8 md:flex-row">
        {products.length ? <Filters filters={filters} /> : null}
        <div className="min-w-0 flex-1">
          {products.length ? (
            <Grid>
              <ProductGridItems products={products} />
            </Grid>
          ) : page === 1 && !hasNextPage ? (
            <div className="max-w-xl py-6">
              <h2 className="font-heading text-2xl text-burgundy">
                The collection is being prepared.
              </h2>
              <p className="mt-3 font-sans text-sm leading-7 text-charcoal/70">
                Browse the full collection or come back soon to discover what
                has been selected.
              </p>
              <Link
                href="/search"
                className="mt-6 inline-flex min-h-11 items-center bg-burgundy px-6 font-sans text-[10px] font-semibold uppercase tracking-[0.16em] text-cream transition-colors hover:bg-burgundy-light"
              >
                Shop all jewelry
              </Link>
            </div>
          ) : (
            <p className="font-sans text-sm text-charcoal/70">
              No pieces to display on this page.
            </p>
          )}
          <CatalogPagination
            pathname={pathname}
            searchParams={searchParams}
            page={page}
            hasNextPage={hasNextPage}
          />
        </div>
      </div>
    </section>
  );
}
