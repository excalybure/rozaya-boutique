import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import { HIDDEN_PRODUCT_TAG } from "../lib/constants.ts";
import { getMerchantProducts } from "../lib/merchant/catalog.ts";
import {
  buildMerchantFeed,
  getImageUrl,
  getJewelryAttributes,
  getListingReview,
  getProductCondition,
  getStoredWeightStatus,
} from "../lib/merchant/feed.ts";
import { CANONICAL_ORIGIN } from "../lib/seo.ts";
import { readReviewCsv, reconcileExports } from "./merchant-reconciliation.mjs";
import { compareRss, summarizeRss } from "./merchant-rss.mjs";

const feedOptions = {
  origin: CANONICAL_ORIGIN,
  hiddenProductTag: HIDDEN_PRODUCT_TAG,
};
const publishedUrl = `${CANONICAL_ORIGIN}/feeds/google.xml`;
const specKeys = [
  "metal",
  "primary_stone",
  "carat_total",
  "era",
  "circa",
  "maker",
  "provenance",
];
const galleryLimit = 11;
const selection = {
  pageSize: 50,
  productFields: `
    ${specKeys
      .filter((key) => key !== "metal" && key !== "primary_stone")
      .map(
        (key) =>
          `${key}: metafield(namespace: "custom", key: "${key}") { value }`,
      )
      .join("\n")}
  `,
  variantFields: "barcode selectedOptions { name value }",
};

export function getAuditProducts(config, fetcher = fetch) {
  return getMerchantProducts(config, fetcher, selection);
}

const documentedTags = new Map();
const taxonomy = readFileSync(
  new URL("../docs/tag-taxonomy.md", import.meta.url),
  "utf8",
);
for (const dimension of [
  "category",
  "metal",
  "stone",
  "era",
  "style",
  "condition",
]) {
  const section = taxonomy
    .split(/^## /m)
    .find((text) => text.split(/\r?\n/, 1)[0].toLowerCase() === dimension);
  const tags = [...(section ?? "").matchAll(/^- `([a-z0-9:-]+)`/gm)].map(
    ([, tag]) => tag,
  );
  if (!tags.length)
    throw new Error("Documented tag taxonomy section is missing or empty.");
  documentedTags.set(dimension, new Set(tags));
}

const states = () => ({ present: 0, empty: 0, unavailable: 0 });
const weights = () => ({
  positive: 0,
  zero: 0,
  missing: 0,
  invalid: 0,
  unsupportedUnit: 0,
  overLimit: 0,
});
const nonempty = (value) => typeof value === "string" && Boolean(value.trim());
const weightExclusion =
  "Missing, invalid or unsupported Shopify product weight.";

export function auditCatalog(products, exports = {}) {
  const feed = buildMerchantFeed(products, feedOptions);
  const exclusionById = new Map(
    feed.excluded.map(({ id, reason }) => [id, reason]),
  );
  const exclusions = new Map();
  const review = [];
  const queues = {
    packagingOnly: [],
    weightExcluded: [],
    identifiers: [],
    descriptionGaps: [],
  };
  const tags = Object.fromEntries(
    [...documentedTags.keys()].map((key) => [key, 0]),
  );
  tags.jewelry = 0;
  tags.jewelryAndCategory = 0;
  const metafields = Object.fromEntries(
    specKeys.map((key) => [key, { ...states(), nullOrNotVisible: 0 }]),
  );
  const conflicts = { metal: 0, primary_stone: 0, era: 0 };
  const missingRequired = { color: 0, gender: 0, age_group: 0, brand: 0 };
  const gallery = {
    complete: 0,
    truncated: 0,
    unavailable: 0,
    withUsableAdditional: 0,
    completeWithoutUsableAdditional: 0,
    truncatedWithoutUsableAdditional: 0,
  };
  const sizes = states();
  const barcode = states();
  const barcodeHandles = new Map();
  const beforeSelection = weights();
  const eligibleWeights = weights();
  let noSampledVariant = 0;
  let truncatedVariantSamples = 0;

  for (const product of products) {
    const note = { handle: product.handle || null, reasons: [] };
    review.push(note);
    const reason = exclusionById.get(product.id);
    if (reason) {
      exclusions.set(reason, (exclusions.get(reason) ?? 0) + 1);
      note.reasons.push(reason);
    }
    if (!product.variants.nodes.length) noSampledVariant++;
    if (product.variants.pageInfo.hasNextPage) truncatedVariantSamples++;
    for (const variant of product.variants.nodes) {
      const state = getStoredWeightStatus(variant.weight, variant.weightUnit);
      beforeSelection[state]++;
      if (!reason) eligibleWeights[state]++;
      if (state !== "positive") note.reasons.push(`Stored weight: ${state}.`);
      if (!reason && state === "zero")
        queues.packagingOnly.push({ handle: note.handle });
      if (reason === weightExclusion)
        queues.weightExcluded.push({
          handle: note.handle,
          weightStatus: state,
        });
    }

    if (!nonempty(product.description)) {
      queues.descriptionGaps.push({
        handle: note.handle,
        reason: "emptyDescription",
      });
    } else if (
      !reason &&
      !/Measurements\s*:\s*\S/iu.test(product.description)
    ) {
      queues.descriptionGaps.push({
        handle: note.handle,
        reason: "noMeasurementsText",
      });
    }
    if (reason) continue;

    const jewelry = getJewelryAttributes(product);
    note.reasons.push(...jewelry.issues);
    // US free listings: these apply to the jewelry branch of Apparel & Accessories.
    if (jewelry.isJewelry) {
      for (const field of ["color", "gender", "age_group"]) {
        missingRequired[field]++;
        note.reasons.push(
          `Missing required ${field} for US jewelry free listings.`,
        );
      }
    }
    const brand = getListingReview(product)?.brand;
    if (!brand && getProductCondition(product.tags) === "new") {
      missingRequired.brand++;
      note.reasons.push("Missing verified brand for a new product.");
    } else if (!brand && nonempty(product.maker?.value)) {
      note.reasons.push(
        "Review maker: storefront attribution is not verified brand evidence.",
      );
    }

    const byDimension = new Map();
    for (const [dimension, allowed] of documentedTags) {
      const usable = [
        ...new Set(product.tags.filter((tag) => allowed.has(tag))),
      ];
      byDimension.set(dimension, usable);
      if (usable.length) tags[dimension]++;
    }
    if (product.tags.includes("jewelry")) {
      tags.jewelry++;
      if (byDimension.get("category").length) tags.jewelryAndCategory++;
    }
    for (const key of specKeys) {
      const field = product[key];
      const state =
        field === undefined ||
        (field !== null && typeof field.value !== "string")
          ? "unavailable"
          : field === null
            ? "nullOrNotVisible"
            : nonempty(field.value)
              ? "present"
              : "empty";
      metafields[key][state]++;
    }
    for (const [dimension, key] of [
      ["metal", "metal"],
      ["stone", "primary_stone"],
      ["era", "era"],
    ]) {
      const source = product[key]?.value;
      const values = byDimension.get(dimension);
      const token = nonempty(source)
        ? `${dimension}:${source.trim().toLowerCase().replace(/\s+/g, "-")}`
        : null;
      const discordant =
        documentedTags.get(dimension).has(token) &&
        values.length &&
        !values.includes(token);
      const contradictoryNoStone =
        dimension === "stone" &&
        values.includes("stone:no-stone") &&
        values.length > 1;
      if (discordant || contradictoryNoStone) {
        conflicts[key]++;
        note.reasons.push(`Review ${key} tag/metafield evidence.`);
      }
    }

    const images = product.images;
    if (images == null) {
      gallery.unavailable++;
    } else {
      if (
        !Array.isArray(images.nodes) ||
        typeof images.pageInfo?.hasNextPage !== "boolean"
      ) {
        throw new Error("Incomplete Storefront gallery sample.");
      }
      const primary = getImageUrl(product.featuredImage.url);
      const additional = new Set(
        images.nodes
          .slice(0, galleryLimit)
          .map((image) => getImageUrl(image?.url ?? ""))
          .filter((url) => url && url !== primary),
      );
      const truncated = images.pageInfo.hasNextPage;
      gallery[truncated ? "truncated" : "complete"]++;
      if (additional.size) gallery.withUsableAdditional++;
      else
        gallery[
          truncated
            ? "truncatedWithoutUsableAdditional"
            : "completeWithoutUsableAdditional"
        ]++;
    }

    const variant = product.variants.nodes[0];
    const options = variant.selectedOptions;
    sizes[
      !Array.isArray(options)
        ? "unavailable"
        : options.some(
              ({ name, value }) =>
                /^(ring\s+)?size$/i.test(name.trim()) && nonempty(value),
            )
          ? "present"
          : "empty"
    ]++;
    const code = variant.barcode;
    const barcodeStatus =
      code === undefined ? "unavailable" : nonempty(code) ? "present" : "empty";
    barcode[barcodeStatus]++;
    const identifier = {
      handle: note.handle,
      barcodeStatus,
      repeatedBarcode: false,
    };
    queues.identifiers.push(identifier);
    if (barcodeStatus === "present") {
      const notes = barcodeHandles.get(code.trim()) ?? [];
      notes.push({ note, identifier });
      barcodeHandles.set(code.trim(), notes);
    }
  }
  let repeatedBarcodeItems = 0;
  for (const notes of barcodeHandles.values()) {
    if (notes.length < 2) continue;
    repeatedBarcodeItems += notes.length;
    for (const { note, identifier } of notes) {
      identifier.repeatedBarcode = true;
      note.reasons.push("Repeated barcode; verify manufacturer identifier.");
    }
  }
  const rss = summarizeRss(feed.xml);
  if (
    queues.packagingOnly.length !== feed.zeroWeightItemCount ||
    queues.weightExcluded.length !== (exclusions.get(weightExclusion) ?? 0) ||
    queues.identifiers.length !== rss.items ||
    rss.items + feed.excluded.length !== products.length
  ) {
    throw new Error("Review queues did not reconcile with feed selection.");
  }
  return {
    rss,
    zeroWeightItemCount: feed.zeroWeightItemCount,
    products: products.length,
    exclusions: Object.fromEntries(exclusions),
    coverage: {
      tags,
      metafields,
      conflicts,
      missingRequired,
      gallery,
      sizes,
      barcode,
      repeatedBarcodeItems,
    },
    unavailableSources: [
      "verified color",
      "gender",
      "age_group",
      "verified brand",
      "verified manufacturer identifiers (GTIN/MPN)",
      "packed weight",
    ],
    weights: {
      beforeSelection,
      eligible: eligibleWeights,
      noSampledVariant,
      truncatedVariantSamples,
    },
    queues,
    reconciliation: reconcileExports(exports, products, exclusionById),
    review: review
      .filter(({ reasons }) => reasons.length)
      .map(({ handle, reasons }) => ({
        handle,
        reasons: [...new Set(reasons)],
      })),
  };
}

export async function getPublishedRss(fetcher = fetch) {
  const response = await fetcher(publishedUrl, {
    method: "GET",
    cache: "no-store",
    redirect: "error",
    signal: AbortSignal.timeout(30000),
  });
  if (!response.ok) throw new Error("Published RSS request failed.");
  return summarizeRss(await response.text(), response.headers);
}

// Set membership stays in memory; no IDs, titles, XML or raw values are printed.
const aggregate = ({ ids, ...summary }) => summary;
export async function runAudit(config, fetcher = fetch, exports = {}) {
  const configured = Boolean(config.shopDomain && config.storefrontAccessToken);
  const [published, local] = await Promise.allSettled([
    getPublishedRss(fetcher),
    configured
      ? getAuditProducts(config, fetcher).then((products) =>
          auditCatalog(products, exports),
        )
      : Promise.resolve(null),
  ]);
  const measured = local.status === "fulfilled" ? local.value : null;
  const observed = published.status === "fulfilled" ? published.value : null;
  const { reconciliation, rss, ...storefront } = measured ?? {};
  const report = {
    observedAt: new Date().toISOString(),
    published: observed
      ? { status: "measured", url: publishedUrl, ...aggregate(observed) }
      : { status: "failed", url: publishedUrl },
    storefront: measured
      ? { status: "measured", ...storefront, rss: aggregate(rss) }
      : { status: configured ? "failed" : "not configured" },
    comparison:
      measured && observed
        ? compareRss(measured.rss, observed, measured.zeroWeightItemCount)
        : null,
    // Keep export status visible even when the catalog cannot be measured.
    reconciliation: reconciliation ?? reconcileExports(exports),
  };
  return {
    report,
    failed:
      published.status === "rejected" ||
      local.status === "rejected" ||
      Object.keys(exports).some(
        (source) => report.reconciliation[source]?.status !== "reconciled",
      ),
  };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  let values;
  try {
    ({ values } = parseArgs({
      options: {
        recommendations: { type: "string" },
        discovered: { type: "string" },
      },
    }));
  } catch {
    console.error(
      "Usage: node scripts/merchant-coverage.mjs [--recommendations FILE] [--discovered FILE]",
    );
    process.exit(1);
  }
  const exports = Object.fromEntries(
    Object.entries(values).map(([source, path]) => [
      source,
      readReviewCsv(path),
    ]),
  );
  const { report, failed } = await runAudit(
    {
      shopDomain: process.env.SHOPIFY_STORE_DOMAIN,
      storefrontAccessToken: process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN,
    },
    fetch,
    exports,
  );
  console.log(JSON.stringify(report, null, 2));
  if (failed) {
    // Upstream errors can contain private details; never print them verbatim.
    console.error(
      "Merchant coverage audit failed for at least one source; see source statuses in the report.",
    );
    process.exitCode = 1;
  }
}
