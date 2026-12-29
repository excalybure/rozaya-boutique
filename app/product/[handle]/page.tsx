import { GridTileImage } from "components/grid/tile";
import { Gallery } from "components/product/gallery";
import { ProductDescription } from "components/product/product-description";
import { SpecTable } from "components/product/spec-table";
import { HIDDEN_PRODUCT_TAG } from "lib/constants";
import { getProductCondition } from "lib/merchant/feed";
import { productBreadcrumbs } from "lib/product-breadcrumbs";
import {
  catalogTitle,
  getCanonicalUrl,
  getProductMetadataTitle,
} from "lib/seo";
import { getProduct, getProductRecommendations } from "lib/shopify";
import type { Image } from "lib/shopify/types";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";

const CONDITION_SCHEMA_URLS = {
  new: "https://schema.org/NewCondition",
  used: "https://schema.org/UsedCondition",
  refurbished: "https://schema.org/RefurbishedCondition",
};

function getProductCanonicalUrl(handle: string) {
  return getCanonicalUrl(`/product/${encodeURIComponent(handle)}`);
}

export async function generateMetadata(props: {
  params: Promise<{ handle: string }>;
}): Promise<Metadata> {
  const params = await props.params;
  const product = await getProduct(params.handle);

  if (!product) return notFound();

  const { url, width, height, altText: alt } = product.featuredImage || {};
  const indexable = !product.tags.includes(HIDDEN_PRODUCT_TAG);
  const canonical = getProductCanonicalUrl(product.handle);

  return {
    title: catalogTitle(
      getProductMetadataTitle(product.title, product.seo.title),
    ),
    description: product.seo.description || product.description,
    alternates: { canonical },
    robots: {
      index: indexable,
      follow: indexable,
      googleBot: {
        index: indexable,
        follow: indexable,
      },
    },
    openGraph: url
      ? {
          url: canonical,
          images: [
            {
              url,
              width,
              height,
              alt,
            },
          ],
        }
      : null,
  };
}

export default async function ProductPage(props: {
  params: Promise<{ handle: string }>;
}) {
  const params = await props.params;
  const product = await getProduct(params.handle);

  if (!product) return notFound();

  const condition = getProductCondition(product.tags);
  const crumbs = product.tags.includes(HIDDEN_PRODUCT_TAG)
    ? []
    : productBreadcrumbs(product.collections?.nodes ?? []);
  const trail = [
    ...crumbs,
    { name: product.title, href: `/product/${product.handle}` },
  ];
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map(({ name, href }, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      item: getCanonicalUrl(href),
    })),
  };
  const variant = product.variants.length === 1 ? product.variants[0] : null;
  const availability =
    (variant?.availableForSale ?? product.availableForSale)
      ? "https://schema.org/InStock"
      : "https://schema.org/OutOfStock";
  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    description: product.description,
    image: product.featuredImage.url,
    offers: {
      ...(variant
        ? {
            "@type": "Offer",
            url: getProductCanonicalUrl(product.handle),
            price: variant.price.amount,
            priceCurrency: variant.price.currencyCode,
          }
        : {
            "@type": "AggregateOffer",
            priceCurrency: product.priceRange.minVariantPrice.currencyCode,
            highPrice: product.priceRange.maxVariantPrice.amount,
            lowPrice: product.priceRange.minVariantPrice.amount,
          }),
      availability,
      ...(condition ? { itemCondition: CONDITION_SCHEMA_URLS[condition] } : {}),
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(productJsonLd),
        }}
      />
      <div className="mx-auto max-w-(--breakpoint-2xl) px-4">
        {crumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-2 text-sm text-burgundy">
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{
                __html: JSON.stringify(breadcrumbJsonLd).replace(
                  /</g,
                  "\\u003c",
                ),
              }}
            />
            <ol className="flex flex-wrap items-center gap-x-2 sm:gap-x-3">
              {crumbs.map(({ href, name }, index) => (
                <li key={href} className="flex items-center gap-2 sm:gap-3">
                  {index > 0 && (
                    <span aria-hidden="true" className="text-gold-dark">
                      ›
                    </span>
                  )}
                  <Link
                    href={href}
                    prefetch={false}
                    className={`py-3 hover:underline ${index === crumbs.length - 1 ? "font-semibold" : ""}`}
                  >
                    {name}
                  </Link>
                </li>
              ))}
              <li
                aria-current="page"
                className="hidden min-w-0 flex-1 items-center gap-3 text-charcoal/75 lg:flex"
              >
                <span aria-hidden="true" className="text-gold-dark">
                  ›
                </span>
                <span className="truncate">{product.title}</span>
              </li>
            </ol>
          </nav>
        )}
        <div className="flex flex-col border border-burgundy/10 bg-cream px-6 py-8 sm:px-8 md:py-12 lg:flex-row lg:gap-14">
          <div className="h-full w-full basis-full lg:basis-4/6">
            <Suspense
              fallback={
                <div className="relative aspect-square h-full max-h-[550px] w-full overflow-hidden" />
              }
            >
              <Gallery
                images={product.images.map((image: Image) => ({
                  src: image.url,
                  altText: image.altText,
                  width: image.width,
                  height: image.height,
                }))}
              />
            </Suspense>
          </div>

          <div className="basis-full lg:basis-2/6">
            <Suspense fallback={null}>
              <ProductDescription product={product}>
                <SpecTable metafields={product.metafields} />
              </ProductDescription>
            </Suspense>
          </div>
        </div>
        <RelatedProducts id={product.id} />
      </div>
    </>
  );
}

async function RelatedProducts({ id }: { id: string }) {
  const relatedProducts = await getProductRecommendations(id);

  if (!relatedProducts.length) return null;

  return (
    <div className="py-8">
      <h2 className="mb-5 font-heading text-3xl text-burgundy">
        Related pieces
      </h2>
      <ul className="flex w-full gap-4 overflow-x-auto pt-1">
        {relatedProducts.map((product) => (
          <li
            key={product.handle}
            className="aspect-square w-full flex-none min-[475px]:w-1/2 sm:w-1/3 md:w-1/4 lg:w-1/5"
          >
            <Link
              className="relative h-full w-full"
              href={`/product/${product.handle}`}
              prefetch={true}
            >
              <GridTileImage
                alt={product.title}
                label={{
                  title: product.title,
                  amount: product.priceRange.maxVariantPrice.amount,
                  currencyCode: product.priceRange.maxVariantPrice.currencyCode,
                }}
                src={product.featuredImage?.url}
                fill
                sizes="(min-width: 1024px) 20vw, (min-width: 768px) 25vw, (min-width: 640px) 33vw, (min-width: 475px) 50vw, 100vw"
                product={product}
              />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
