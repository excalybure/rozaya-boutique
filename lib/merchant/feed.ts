import { createHash } from "node:crypto";
import { listingReviews } from "./listing-reviews.mjs";

export type ProductCondition = "new" | "used" | "refurbished";

export type MerchantProduct = {
  id: string;
  handle: string;
  title: string;
  description: string;
  productType: string;
  tags: string[];
  metal?: { value: string } | null;
  primary_stone?: { value: string } | null;
  colorPattern?: {
    references: { nodes: { label?: { value: string } | null }[] } | null;
  } | null;
  featuredImage: { url: string } | null;
  images?: {
    nodes: { url: string }[];
    pageInfo: { hasNextPage: boolean };
  } | null;
  variants: {
    nodes: {
      id: string;
      availableForSale: boolean;
      weight: number | null;
      weightUnit: string | null;
      price: { amount: string; currencyCode: string };
    }[];
    pageInfo: { hasNextPage: boolean };
  };
};

export type FeedTarget = "google" | "bing";

type FeedOptions = {
  target?: FeedTarget;
  origin: string;
  hiddenProductTag: string;
};

type FeedResult = {
  xml: string;
  itemCount: number;
  zeroWeightItemCount: number;
  excluded: { id: string; reason: string }[];
};

type ItemResult =
  | { xml: string; reason?: never }
  | { xml?: never; reason: string };

// Owner-confirmed prepared packaging; Shopify variant weights exclude packaging.
const PACKAGING_WEIGHT_OZ = 3;
const OUNCES_PER_UNIT: Readonly<Record<string, number>> = {
  GRAMS: 1 / 28.349523125,
  KILOGRAMS: 1000 / 28.349523125,
  OUNCES: 1,
  POUNDS: 16,
};
const MAX_SHIPPING_WEIGHT_OZ = 2000 * 16;

// Exact Shopify type aliases only; IDs are from Google's en-US taxonomy.
const JEWELRY_TYPES = [
  { singular: "Bracelet", plural: "Bracelets", category: "191" },
  { singular: "Brooch", plural: "Brooches", category: "197" },
  { singular: "Chain", plural: "Chains" },
  { singular: "Earring", plural: "Earrings", category: "194" },
  { singular: "Necklace", plural: "Necklaces", category: "196" },
  { singular: "Pendant", plural: "Pendants", category: "192" },
  { singular: "Ring", plural: "Rings", category: "200" },
];

const CONDITION_TAGS: Readonly<Record<string, ProductCondition>> = {
  "condition:new": "new",
  "condition:used": "used",
  "condition:refurbished": "refurbished",
  // Owner-confirmed: these quality grades describe pre-owned inventory.
  "condition:excellent": "used",
  "condition:very-good": "used",
  "condition:good": "used",
};

export function getProductCondition(tags: string[]): ProductCondition | null {
  let condition: ProductCondition | undefined;
  for (const tag of tags) {
    if (!Object.hasOwn(CONDITION_TAGS, tag)) {
      continue;
    }
    const taggedCondition = CONDITION_TAGS[tag];
    if (condition !== undefined && condition !== taggedCondition) {
      return null;
    }
    condition = taggedCondition;
  }
  // Rozaya's inventory is pre-owned unless a recognized tag says otherwise.
  return condition ?? "used";
}

function plainText(value: string, maxLength: number): string {
  // XML 1.0 forbids control characters and unpaired UTF-16 surrogates.
  const clean = value
    .replace(
      /[^\u0009\u000A\u000D\u0020-\uD7FF\uE000-\uFFFD\u{10000}-\u{10FFFF}]/gu,
      "",
    )
    .replace(/\s+/g, " ")
    .trim();
  return Array.from(clean).slice(0, maxLength).join("");
}

function xmlText(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

// Whole-item metal descriptions observed in the storefront Specs. Do not
// split named finishes or promote a component (e.g. "14K Gold (ear wires)").
const MATERIALS = new Set([
  "sterling-silver",
  "gold-plated",
  "gold-filled",
  "10k-yellow-gold",
  "14k-yellow-gold",
  "14k-gold",
  "18k-yellow-gold",
  "18k-gold",
  "gold",
  "rose-gold",
  "brass",
  "copper",
]);

const factKey = (value: string) => value.toLowerCase().replace(/\s+/g, "-");

function verifiedText(value: unknown, limit: number) {
  if (typeof value !== "string") return null;
  // Reject, rather than truncate, so a distinguishing qualifier cannot be lost.
  const clean = plainText(value, limit + 1);
  return clean &&
    Array.from(clean).length <= limit &&
    !/^(?:unknown|n\/?a|none|unspecified|not (?:applicable|specified|known)|[-–—]+)$/i.test(
      clean,
    )
    ? clean
    : null;
}

function findJewelryType(type: string) {
  const key = type.toLowerCase();
  return JEWELRY_TYPES.find(
    ({ singular, plural }) =>
      key === singular.toLowerCase() || key === plural.toLowerCase(),
  );
}

// Fail closed on copy, classification or specification changes, not stock or price.
export function reviewSource(product: MerchantProduct) {
  return createHash("sha256")
    .update(
      JSON.stringify([
        product.title,
        product.description,
        product.productType,
        product.metal?.value,
        product.primary_stone?.value,
        product.tags.filter((tag) => /^(metal|stone):/.test(tag)).sort(),
      ]),
    )
    .digest("hex")
    .slice(0, 24);
}

export function getListingReview(product: MerchantProduct) {
  const id = product.variants.nodes[0]?.id.split("/").pop();
  const review = id ? listingReviews[id] : undefined;
  return review && review.source === reviewSource(product) ? review : undefined;
}

export function getJewelryAttributes(product: MerchantProduct) {
  const details: { name: string; value: string }[] = [];
  const issues: string[] = [];
  const isJewelry =
    Boolean(findJewelryType(plainText(product.productType, 750))) ||
    product.tags.includes("jewelry");
  let material: string | null = null;
  if (!isJewelry) return { isJewelry, material, details, issues };

  const addDetail = (name: string, value: string) => {
    // Apply the stricter 150-character linked rule to the entire logical detail.
    if (Array.from(`Jewelry:${name}:${value}`).length > 150) {
      issues.push(`Review ${name}: exceeds product detail length.`);
    } else {
      details.push({ name, value });
    }
  };
  const metal = verifiedText(product.metal?.value, 200);
  if (metal) {
    const key = factKey(metal);
    if (
      product.tags.some(
        (tag) => tag.startsWith("metal:") && tag !== `metal:${key}`,
      )
    ) {
      issues.push("Review metal: tag disagrees with storefront specification.");
    } else if (
      MATERIALS.has(key) &&
      (key === "sterling-silver" || key.endsWith("gold")) &&
      [product.title, product.description].some((text) =>
        /\b(?:gold|silver)[\s\u2010-\u2015-]*(?:plat(?:e[d]?|ing)|fill(?:ed)?|tone[d]?|overlay|vermeil)\b|\b(?:vermeil|\d+k(?:gf|gp|hge))\b/i.test(
          text,
        ),
      )
    ) {
      issues.push("Review metal: listing describes a finish or layered metal.");
    } else if (MATERIALS.has(key)) {
      material = metal;
    } else {
      addDetail(
        /\btone$/i.test(metal) ? "Metal finish" : "Metal construction",
        metal,
      );
    }
  } else if (product.metal?.value) {
    issues.push("Review metal: unsupported storefront specification.");
  }

  const stone = verifiedText(product.primary_stone?.value, 150);
  const stoneTags = product.tags.filter((tag) => tag.startsWith("stone:"));
  const noStone = stoneTags.includes("stone:no-stone");
  const stoneAbsent = stone !== null && /^no[- ]stone$/i.test(stone);
  if (
    (noStone &&
      ((stone && !stoneAbsent) ||
        stoneTags.some((tag) => tag !== "stone:no-stone"))) ||
    (stone &&
      stoneTags.length &&
      !stoneTags.includes(`stone:${factKey(stone)}`))
  ) {
    issues.push(
      "Review primary stone: tag disagrees with storefront specification.",
    );
  } else if (
    stone &&
    /\bdiamonds?\b/i.test(stone) &&
    /\bdiamond[\s\u2010-\u2015-]+(?:cut|etch(?:ed|ing)?)\b/i.test(
      `${stone} ${product.title} ${product.description}`,
    )
  ) {
    issues.push(
      "Review primary stone: diamond-cut or etched wording is not gem evidence.",
    );
  } else if (stone && !stoneAbsent) {
    addDetail("Primary stone", stone);
  } else if (!stone && product.primary_stone?.value) {
    issues.push("Review primary stone: unsupported storefront specification.");
  }
  const review = getListingReview(product);
  material ??= review?.material ?? null;
  for (const [name, value] of Object.entries(review?.details ?? {}))
    addDetail(name, value);
  return { isJewelry, material, details, issues };
}

export function getImageUrl(value: string): string | null {
  try {
    const url = new URL(value);
    const valid =
      (url.protocol === "https:" || url.protocol === "http:") &&
      !url.username &&
      !url.password &&
      url.href.length <= 2000;
    return valid ? url.href : null;
  } catch {
    return null;
  }
}

function shippingOunces(
  weight: number | null,
  unit: string | null,
): number | "missing" | "invalid" | "unsupportedUnit" | "overLimit" {
  // The owner explicitly chose to use stored zero weights provisionally. Do
  // not turn absent, negative or unsupported weights into that same fallback.
  if (weight == null) return "missing";
  if (typeof weight !== "number" || !Number.isFinite(weight) || weight < 0) {
    return "invalid";
  }
  if (!unit) return "missing";
  if (!Object.hasOwn(OUNCES_PER_UNIT, unit)) return "unsupportedUnit";
  const conversion = OUNCES_PER_UNIT[unit];
  if (conversion === undefined) {
    return "unsupportedUnit";
  }
  const ounces = weight * conversion + PACKAGING_WEIGHT_OZ;
  // Round upward to 0.001 oz rather than understating the calculated weight.
  const roundedOunces = Math.ceil(ounces * 1000) / 1000;
  if (
    !Number.isFinite(roundedOunces) ||
    roundedOunces > MAX_SHIPPING_WEIGHT_OZ
  ) {
    return "overLimit";
  }
  return roundedOunces;
}

export function getStoredWeightStatus(
  weight: number | null,
  unit: string | null,
) {
  const ounces = shippingOunces(weight, unit);
  return typeof ounces === "number"
    ? weight === 0
      ? "zero"
      : "positive"
    : ounces;
}

function formatShippingWeight(weight: number | null, unit: string | null) {
  const ounces = shippingOunces(weight, unit);
  return typeof ounces === "number" ? `${ounces.toFixed(3)} oz` : null;
}

// Only read a reviewed Color field, never color words in styling suggestions,
// gemstone names, metal specifications or Shopify's mixed pattern vocabulary.
const COLORS = new Set([
  "Black",
  "Blue",
  "Blue-green",
  "Brown",
  "Burgundy",
  "Cream",
  "Gold",
  "Gray",
  "Green",
  "Multicolor",
  "Orange",
  "Pink",
  "Purple",
  "Red",
  "Rose Gold",
  "Silver",
  "Teal",
  "Violet",
  "White",
  "Yellow",
]);

function specificationColor(description: string) {
  const footer = description.split("Specifications: ");
  if (footer.length !== 2 || !footer[1]?.endsWith(".")) return null;
  const fields = footer[1].slice(0, -1).split(" · ");
  const colors = fields.filter((field) => field.startsWith("Color: "));
  if (colors.length !== 1) return null;
  const value = colors[0]!.slice("Color: ".length);
  const parts = value.split("/");
  return parts.length <= 3 &&
    new Set(parts).size === parts.length &&
    parts.every((part) => COLORS.has(part))
    ? value
    : null;
}

function renderItem(
  product: MerchantProduct,
  origin: string,
  target: FeedTarget,
): ItemResult {
  const variant = product.variants.nodes[0];
  if (
    !variant ||
    product.variants.nodes.length !== 1 ||
    product.variants.pageInfo.hasNextPage
  ) {
    // The current landing page displays the maximum price, not a selected
    // variant's price. Do not advertise variants until that UI supports them.
    return {
      reason: "Multiple or missing variants require landing-page review.",
    };
  }
  const variantId = /^gid:\/\/shopify\/ProductVariant\/(\d+)$/.exec(
    variant.id,
  )?.[1];
  if (!variantId || variantId.length > 40 || !product.handle.trim()) {
    return { reason: "Missing stable variant ID or product handle." };
  }
  const review = getListingReview(product);
  const title = plainText(review?.title ?? product.title, 150);
  // Shopify's plain-text description can join a paragraph or line break to
  // this heading. Restore the boundary before applying Google's text limit.
  const description = plainText(
    product.description.replace(
      /(?<=\S)(?:Measurements|Specifications)\s*:/gu,
      " $&",
    ),
    5000,
  );
  if (!title || !description) {
    return { reason: "Missing product title or description." };
  }
  const condition = getProductCondition(product.tags);
  if (!condition) {
    return { reason: "Conflicting condition tags." };
  }
  const shippingWeight = formatShippingWeight(
    variant.weight,
    variant.weightUnit,
  );
  if (!shippingWeight) {
    return {
      reason: "Missing, invalid or unsupported Shopify product weight.",
    };
  }
  const { amount, currencyCode } = variant.price;
  const price = Number(amount);
  if (
    currencyCode !== "USD" ||
    !/^\d+(\.\d{1,2})?$/.test(amount) ||
    !Number.isFinite(price) ||
    price <= 0
  ) {
    return {
      reason:
        "A positive USD price with at most two decimal places is required.",
    };
  }
  const image = getImageUrl(product.featuredImage?.url ?? "");
  if (!image) {
    return { reason: "Missing or invalid product image URL." };
  }
  const link = new URL(
    `/product/${encodeURIComponent(product.handle)}`,
    origin,
  ).toString();
  const attributes: [string, string][] = [
    ["id", `shopify_${variantId}`],
    ["description", description],
    ["link", link],
    ["image_link", image],
    ["availability", variant.availableForSale ? "in_stock" : "out_of_stock"],
    ["price", `${price.toFixed(2)} USD`],
    ["condition", condition],
    ["shipping_weight", shippingWeight],
  ];
  // The first 11 gallery entries may include the featured image. Do not scan
  // beyond that sample or count duplicates/invalid URLs toward Google's cap.
  const imageUrls = new Set([image]);
  for (const candidate of product.images?.nodes?.slice(0, 11) ?? []) {
    const url = getImageUrl(candidate?.url ?? "");
    if (!url || imageUrls.has(url)) continue;
    imageUrls.add(url);
    attributes.push(["additional_image_link", url]);
    if (imageUrls.size === 11) break;
  }
  if (review?.brand) attributes.push(["brand", review.brand]);
  const productType = review?.type ?? plainText(product.productType, 750);
  const jewelryType =
    review?.type === "Jewelry Sets"
      ? { plural: "Jewelry Sets", category: "6463" }
      : findJewelryType(productType);
  if (productType) {
    attributes.push(["product_type", jewelryType?.plural ?? productType]);
  }
  if (jewelryType?.category) {
    attributes.push(["google_product_category", jewelryType.category]);
  }
  const { material, details, isJewelry } = getJewelryAttributes(product);
  if (material) attributes.push(["material", material]);
  const color = isJewelry && specificationColor(description);
  if (color) {
    attributes.push(["color", color]);
  } else if (
    !description.includes("Specifications:") &&
    variantId === "67502335164491" &&
    jewelryType?.plural === "Earrings" &&
    product.colorPattern?.references?.nodes.some(
      (node) => node.label?.value === "Red",
    ) &&
    /\bred sponge coral\b/i.test(description)
  ) {
    attributes.push(["color", "Red"]);
  }
  const detailXml = details.map(
    ({ name, value }) =>
      `<g:product_detail><g:section_name>Jewelry</g:section_name><g:attribute_name>${xmlText(name)}</g:attribute_name><g:attribute_value>${xmlText(value)}</g:attribute_value></g:product_detail>`,
  );
  // A reseller/vendor name is not necessarily a brand. Missing identifiers
  // also do not prove identifier_exists=no. Leave unverified UPIs unspecified.
  return {
    xml: `<item>\n${[
      target === "google" && review?.title
        ? `<g:structured_title><g:digital_source_type>trained_algorithmic_media</g:digital_source_type><g:content>${xmlText(title)}</g:content></g:structured_title>`
        : `<g:title>${xmlText(title)}</g:title>`,
      ...attributes.map(
        ([key, value]) => `<g:${key}>${xmlText(value)}</g:${key}>`,
      ),
      ...detailXml,
    ].join("\n")}\n</item>`,
  };
}

export function buildMerchantFeed(
  products: MerchantProduct[],
  options: FeedOptions,
): FeedResult {
  const origin = new URL(options.origin).origin;
  const items: string[] = [];
  const ids = new Set<string>();
  const excluded: FeedResult["excluded"] = [];
  let zeroWeightItemCount = 0;
  for (const product of products) {
    const intentionallyExcluded =
      product.tags.includes(options.hiddenProductTag) ||
      product.tags.includes("google-shopping-exclude");
    if (intentionallyExcluded) {
      excluded.push({ id: product.id, reason: "Excluded by product tag." });
      continue;
    }
    const variantId = product.variants.nodes[0]?.id;
    if (variantId && ids.has(variantId)) {
      throw new Error("Duplicate variant ID in Merchant Center catalog.");
    }
    const item = renderItem(product, origin, options.target ?? "google");
    if (item.xml !== undefined) {
      items.push(item.xml);
      if (product.variants.nodes[0]?.weight === 0) {
        zeroWeightItemCount++;
      }
      if (variantId) {
        ids.add(variantId);
      }
    } else {
      excluded.push({ id: product.id, reason: item.reason });
    }
  }
  const invalidExclusions = excluded.some(
    (entry) => entry.reason !== "Excluded by product tag.",
  );
  if (products.length && !items.length && invalidExclusions) {
    throw new Error(
      "No valid Merchant Center items; refusing an invalid empty feed.",
    );
  }
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">
<channel>
<title>Rozaya Boutique</title>
<link>${xmlText(origin)}/</link>
<description>Rozaya Boutique product catalog</description>
${items.join("\n")}
</channel>
</rss>\n`;
  return { xml, itemCount: items.length, zeroWeightItemCount, excluded };
}
