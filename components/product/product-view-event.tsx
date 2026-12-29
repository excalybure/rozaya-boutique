"use client";

import { usePrivacy } from "components/privacy/provider";
import { getProductEvent, trackEvent } from "lib/privacy/google-analytics";
import type { Product, ProductVariant } from "lib/shopify/types";
import { useEffect, useRef } from "react";

export function ProductViewEvent({
  title,
  variant,
}: {
  title: Product["title"];
  variant: ProductVariant;
}) {
  const { analyticsReady } = usePrivacy();
  const latest = useRef({ title, variant });
  latest.current = { title, variant };

  // Keyed by ID: cart updates refresh the page's props without a new view.
  useEffect(() => {
    if (!analyticsReady) return;
    const { title, variant } = latest.current;
    trackEvent("view_item", getProductEvent({ title }, variant));
  }, [analyticsReady, variant.id]);

  return null;
}
