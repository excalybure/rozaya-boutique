import { AddToCart } from "components/cart/add-to-cart";
import Price from "components/price";
import Prose from "components/prose";
import { ReturnPolicyNotice } from "components/return-policy-notice";
import { SoldProductSignup } from "components/subscribers/sold-product-signup";
import { offerCatalogConfig, offerOrigin } from "lib/offers/config";
import { getProductCondition } from "lib/merchant/feed";
import { Product } from "lib/shopify/types";
import { getSubscriberUiConfig } from "lib/subscribers/config";
import Link from "next/link";
import type { ReactNode } from "react";
import { ProductOffer } from "./offer";
import { ProductViewEvent } from "./product-view-event";
import { SoldBadge } from "./sold-badge";
import { VariantSelector } from "./variant-selector";

const CONDITION_LABELS = {
  new: "New",
  used: "Pre-owned",
  refurbished: "Refurbished",
};

export function ProductDescription({
  children,
  product,
}: {
  children?: ReactNode;
  product: Product;
}) {
  const condition = getProductCondition(product.tags);
  const subscriberUi = !product.availableForSale
    ? getSubscriberUiConfig()
    : null;
  // The Merchant Center feed also identifies a product by its first variant.
  const viewedVariant = product.variants[0];
  return (
    <>
      {viewedVariant ? (
        <ProductViewEvent title={product.title} variant={viewedVariant} />
      ) : null}
      <div className="mb-6 flex flex-col border-b border-burgundy/15 pb-6">
        {!product.availableForSale ? (
          <div className="mb-3">
            <SoldBadge />
          </div>
        ) : null}
        <h1 className="mb-3 font-heading text-4xl leading-tight text-burgundy sm:text-5xl">
          {product.title}
        </h1>
        <div className="w-fit font-serif text-2xl text-burgundy">
          <Price
            amount={product.priceRange.maxVariantPrice.amount}
            currencyCode={product.priceRange.maxVariantPrice.currencyCode}
          />
        </div>
        {condition ? (
          <p className="mt-3 text-sm text-taupe">
            Condition: {CONDITION_LABELS[condition]}
          </p>
        ) : null}
      </div>
      {product.availableForSale ? (
        <VariantSelector
          options={product.options}
          variants={product.variants}
        />
      ) : null}
      {product.descriptionHtml ? (
        <Prose className="mb-6" html={product.descriptionHtml} />
      ) : null}
      {children}
      <div className="space-y-3">
        {product.availableForSale ? <ReturnPolicyNotice /> : null}
        <AddToCart product={product} />
        {product.availableForSale &&
        offerOrigin() &&
        offerCatalogConfig()?.shop ? (
          <ProductOffer
            variants={product.variants}
            title={product.title}
            site={process.env.OFFERS_TURNSTILE_SITE_KEY}
          />
        ) : null}
        <Link
          href={{
            pathname: "/policies/contact-information",
            query: { piece: product.handle },
          }}
          className="block py-2 text-center text-sm text-burgundy underline decoration-gold underline-offset-4"
        >
          Ask about this piece
        </Link>
        {!product.availableForSale && subscriberUi?.enabled ? (
          <SoldProductSignup turnstileSiteKey={subscriberUi.turnstileSiteKey} />
        ) : null}
      </div>
    </>
  );
}
