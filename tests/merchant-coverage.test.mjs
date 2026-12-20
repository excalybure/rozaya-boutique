import assert from "node:assert/strict";
import { test } from "node:test";
import { getMerchantProducts } from "../lib/merchant/catalog.ts";
import {
  auditCatalog,
  getAuditProducts,
  runAudit,
} from "../scripts/merchant-coverage.mjs";
import {
  parseReviewCsv,
  reconcileExports,
} from "../scripts/merchant-reconciliation.mjs";
import { summarizeRss } from "../scripts/merchant-rss.mjs";

const config = {
  shopDomain: "example.myshopify.com",
  storefrontAccessToken: "a".repeat(32),
};
const image = "https://example.com/image.jpg";
const gallery = (urls, hasNextPage = false) => ({
  nodes: urls.map((url) => ({ url })),
  pageInfo: { hasNextPage },
});

function product(id, extra = {}, variant = {}) {
  return {
    id: `gid://shopify/Product/${id}`,
    handle: `ring-${id}`,
    title: "Ring",
    description: "Silver ring.Measurements: size 7",
    productType: "Ring",
    tags: ["jewelry", "ring", "metal:sterling-silver"],
    featuredImage: { url: image },
    variants: {
      nodes: [
        {
          id: `gid://shopify/ProductVariant/${id}`,
          availableForSale: true,
          weight: 1,
          weightUnit: "OUNCES",
          price: { amount: "42.00", currencyCode: "USD" },
          ...variant,
        },
      ],
      pageInfo: { hasNextPage: false },
    },
    ...extra,
  };
}

function page(nodes, hasNextPage = false, endCursor = null) {
  return {
    data: { products: { nodes, pageInfo: { hasNextPage, endCursor } } },
  };
}

const publicXml = (items) =>
  `<rss xmlns:x="http://base.google.com/ns/1.0" xmlns:g="https://not.google.example"><channel>${items}</channel></rss>`;
const publicItem = (id) =>
  `<item><x:id>shopify_${id}</x:id><x:description>Ring&#46;<![CDATA[Measurements:]]></x:description><x:shipping_weight>3.000 oz</x:shipping_weight></item>`;

const exportRows = (csv) => ({ status: "loaded", rows: parseReviewCsv(csv) });
const url = (handle) => `https://rozaya-boutique.com/product/${handle}`;

test("review queues reconcile with feed exceptions, not just sampled weights", () => {
  const report = auditCatalog([
    product(1, {}, { weight: 0, barcode: "fixture-code" }),
    product(2, { description: "One ring" }, { barcode: "fixture-code" }),
    product(3, { description: "Ring. Measurements:  " }, { barcode: null }),
    product(4),
    product(5, {}, { weight: null }),
    product(6, {}, { weight: -1 }),
    product(7, {}, { weightUnit: "TONS" }),
    product(8, {}, { weight: 100000 }),
    product(9, { tags: ["google-shopping-exclude"] }, { weight: 0 }),
    product(10, { description: " \n " }, { weight: -1 }),
  ]);
  assert.equal(report.weights.beforeSelection.zero, 2);
  assert.equal(report.weights.beforeSelection.invalid, 2);
  assert.equal(report.weights.eligible.zero, 1);
  assert.equal(report.rss.items, 4);
  assert.equal(report.zeroWeightItemCount, 1);
  assert.equal(report.rss.packagingOnlyWeights, 1);
  assert.deepEqual(report.queues, {
    packagingOnly: [{ handle: "ring-1" }],
    weightExcluded: [
      { handle: "ring-5", weightStatus: "missing" },
      { handle: "ring-6", weightStatus: "invalid" },
      { handle: "ring-7", weightStatus: "unsupportedUnit" },
      { handle: "ring-8", weightStatus: "overLimit" },
    ],
    identifiers: [
      { handle: "ring-1", barcodeStatus: "present", repeatedBarcode: true },
      { handle: "ring-2", barcodeStatus: "present", repeatedBarcode: true },
      { handle: "ring-3", barcodeStatus: "empty", repeatedBarcode: false },
      {
        handle: "ring-4",
        barcodeStatus: "unavailable",
        repeatedBarcode: false,
      },
    ],
    descriptionGaps: [
      { handle: "ring-2", reason: "noMeasurementsText" },
      { handle: "ring-3", reason: "noMeasurementsText" },
      { handle: "ring-10", reason: "emptyDescription" },
    ],
  });
});

test("reconciles independent CSVs by exact ID or canonical URL without guessing", () => {
  const recommendations = exportRows(
    [
      "\uFEFFid,canonical_url,ignored",
      'shopify_1,,"note, with ""quotes""\r\nand a newline"',
      `,${url("%72ing-1")},`,
      `shopify_2,${url("ring-2")},`,
      ",,private note",
      `shopify_1,${url("absent")},`,
      `shopify_777,,`,
      `shopify_777,,again`,
      `shopify_1,${url("ring-2")},`,
      `shopify_1,${url("ring-1")}#anchor,`,
      `shopify_1,${url("%ZZ")},`,
      "1,,",
      "only-one-cell",
    ].join("\r\n"),
  );
  const discovered = exportRows(
    `canonical_url\n${url("ring-1")}\n${url("ring-999")}\n`,
  );
  const { reconciliation } = auditCatalog(
    [product(1), product(2, { tags: ["google-shopping-exclude"] })],
    { recommendations, discovered },
  );
  assert.deepEqual(reconciliation.recommendations, {
    status: "reconciled",
    rowCount: 12,
    rows: {
      matched: [{ row: 2, handle: "ring-1" }],
      unavailable: [
        { row: 4, handle: "ring-2", reason: "Excluded by product tag." },
      ],
      duplicate: [{ row: 3, handle: "ring-1" }, { row: 8 }],
      unknown: [{ row: 5 }],
      unmatched: [{ row: 6 }, { row: 7 }],
      ambiguous: [{ row: 9 }],
      malformed: [{ row: 10 }, { row: 11 }, { row: 12 }, { row: 13 }],
    },
  });
  assert.deepEqual(reconciliation.discovered.rows.matched, [
    { row: 2, handle: "ring-1" },
  ]);
  assert.deepEqual(reconciliation.discovered.rows.unmatched, [{ row: 3 }]);
  assert.doesNotMatch(
    JSON.stringify(reconciliation),
    /private note|shopify_777|%ZZ|ring-999|https:/,
  );
});

test("does not choose a product when sampled variant IDs or canonical handles collide", () => {
  const input = {
    recommendations: exportRows(
      `id,canonical_url\nshopify_1,${url("ring-1")}\n,${url("ring-2")}\n`,
    ),
  };
  const result = reconcileExports(
    input,
    [
      product(1),
      product(2, {}, { id: "gid://shopify/ProductVariant/1" }),
      product(3, { handle: "ring-2" }),
    ],
    new Map(),
  );
  assert.deepEqual(result.recommendations.rows.ambiguous, [
    { row: 2 },
    { row: 3 },
  ]);
  assert.deepEqual(result.recommendations.rows.matched, []);
});

test("rejects broken CSV structure and reports pending exports without a catalog", async () => {
  for (const csv of [
    "",
    "link\nfoo",
    "id,id",
    "id,",
    'id\n"open',
    'id\n"closed"junk',
    'id\nbad"quote',
  ]) {
    assert.throws(() => parseReviewCsv(csv), /CSV/);
  }
  const { report } = await runAudit(
    {},
    async () => new Response(publicXml(publicItem(1))),
    {
      recommendations: exportRows("id\nshopify_1"),
      discovered: { status: "malformed", reason: "Invalid fixture" },
    },
  );
  assert.deepEqual(report.reconciliation.recommendations, {
    status: "unavailable",
    reason: "Storefront catalog not measured.",
    rowCount: 1,
  });
  assert.equal(report.reconciliation.discovered.status, "malformed");
});

test("audits all pages, keeps exclusions and reports only aggregate counts and review handles", async () => {
  const first = product(
    1,
    {
      metal: { value: "Gold Filled" },
      maker: { value: "Fixture Maker" },
      circa: { value: "  " },
      era: null,
      images: gallery([image, "https://example.com/extra.jpg"]),
    },
    {
      weight: 0,
      selectedOptions: [{ name: "Ring Size", value: "7" }],
      barcode: "fixture-code",
    },
  );
  const second = product(
    2,
    {
      tags: ["jewelry", "RING", "stone:unknown", "condition:new"],
      images: gallery([image, image, "ftp://example.com/invalid.jpg"], true),
    },
    { selectedOptions: [], barcode: "fixture-code" },
  );
  const third = product(
    3,
    { images: gallery([image]), primary_stone: { value: "Pearl" } },
    { barcode: null },
  );
  const fourth = product(4);
  const conflict = product(
    5,
    { tags: ["condition:new", "condition:used"] },
    { weight: -1 },
  );
  const hidden = product(
    6,
    { tags: ["google-shopping-exclude"] },
    { weightUnit: "unsupported" },
  );
  const missingWeight = product(7, {}, { weight: null });
  const cursors = [];
  const result = await runAudit(config, async (url, init) => {
    if (init.method === "GET") {
      assert.equal(url, "https://rozaya-boutique.com/feeds/google.xml");
      assert.equal(init.headers, undefined);
      return new Response(publicXml(publicItem(1) + publicItem(10)), {
        headers: { "x-merchant-feed-zero-weights": "2" },
      });
    }
    const { query, variables } = JSON.parse(init.body);
    assert.match(query, /sortKey: ID/);
    assert.match(
      query,
      /images\(first: 11\)\s*\{\s*nodes \{ url \}\s*pageInfo \{ hasNextPage \}/,
    );
    assert.equal([...query.matchAll(/images\(/g)].length, 1);
    assert.equal([...query.matchAll(/key: "metal"/g)].length, 1);
    assert.equal([...query.matchAll(/key: "primary_stone"/g)].length, 1);
    assert.match(query, /maker: metafield/);
    assert.match(query, /barcode selectedOptions/);
    cursors.push(variables.after);
    return Response.json(
      variables.after === null
        ? page([first, second, conflict], true, "cursor")
        : page([third, fourth, hidden, missingWeight]),
    );
  });
  assert.equal(result.failed, false);
  assert.deepEqual(cursors, [null, "cursor"]);
  const { storefront, comparison } = result.report;
  assert.equal(storefront.products, 7);
  assert.equal(storefront.rss.items, 4);
  assert.deepEqual(storefront.exclusions, {
    "Conflicting condition tags.": 1,
    "Excluded by product tag.": 1,
    "Missing, invalid or unsupported Shopify product weight.": 1,
  });
  assert.deepEqual(storefront.weights.beforeSelection, {
    positive: 3,
    zero: 1,
    missing: 1,
    invalid: 1,
    unsupportedUnit: 1,
    overLimit: 0,
  });
  assert.equal(storefront.weights.eligible.zero, 1);
  assert.equal(storefront.coverage.tags.jewelryAndCategory, 3);
  assert.equal(storefront.coverage.tags.stone, 0);
  assert.deepEqual(storefront.coverage.metafields.maker, {
    present: 1,
    empty: 0,
    unavailable: 3,
    nullOrNotVisible: 0,
  });
  assert.equal(storefront.coverage.metafields.circa.empty, 1);
  assert.equal(storefront.coverage.metafields.era.nullOrNotVisible, 1);
  assert.equal(storefront.coverage.conflicts.metal, 1);
  assert.deepEqual(storefront.coverage.missingRequired, {
    color: 4,
    gender: 4,
    age_group: 4,
    brand: 1,
  });
  assert.equal(storefront.rss.fieldCoverage.product_detail, 1);
  assert.equal(storefront.rss.fieldCoverage.material ?? 0, 0);
  assert.ok(
    storefront.review[0].reasons.includes(
      "Review metal: tag disagrees with storefront specification.",
    ),
  );
  assert.ok(
    storefront.review[1].reasons.includes(
      "Missing verified brand for a new product.",
    ),
  );
  assert.deepEqual(storefront.coverage.gallery, {
    complete: 2,
    truncated: 1,
    unavailable: 1,
    withUsableAdditional: 1,
    completeWithoutUsableAdditional: 1,
    truncatedWithoutUsableAdditional: 1,
  });
  assert.deepEqual(storefront.coverage.sizes, {
    present: 1,
    empty: 1,
    unavailable: 2,
  });
  assert.deepEqual(storefront.coverage.barcode, {
    present: 2,
    empty: 1,
    unavailable: 1,
  });
  assert.equal(storefront.coverage.repeatedBarcodeItems, 2);
  assert.equal(comparison.localOnlyIds, 3);
  assert.equal(comparison.publishedOnlyIds, 1);
  assert.equal(comparison.localMinusPublished.zeroWeight, -1);
  assert.ok(
    storefront.review
      .find((entry) => entry.handle === "ring-5")
      .reasons.includes("Stored weight: invalid."),
  );
  assert.doesNotMatch(
    JSON.stringify(result),
    /Fixture Maker|fixture-code|shopify_1|example\.myshopify|sterling-silver|42\.00/,
  );
});

test("production query fetches bounded gallery and published specs but no audit-only fields", async () => {
  await getMerchantProducts(config, async (_url, init) => {
    const { query } = JSON.parse(init.body);
    assert.match(query, /first: 100/);
    assert.match(query, /images\(first: 11\)\s*\{\s*nodes \{ url \}/);
    assert.match(
      query,
      /metal: metafield\(namespace: "custom", key: "metal"\)/,
    );
    assert.match(
      query,
      /primary_stone: metafield\(namespace: "custom", key: "primary_stone"\)/,
    );
    assert.match(
      query,
      /colorPattern: metafield\(namespace: "shopify", key: "color-pattern"\)/,
    );
    assert.equal([...query.matchAll(/metafield\(/g)].length, 3);
    assert.doesNotMatch(query, /barcode|selectedOptions/);
    return Response.json(page([product(1)]));
  });
});

test("refuses second-page HTTP, partial GraphQL, malformed pagination and repeated results", async () => {
  for (const [response, error] of [
    [() => new Response(null, { status: 503 }), /request failed/],
    [
      () =>
        Response.json({
          ...page([product(2)]),
          errors: [{ message: "private upstream details" }],
        }),
      /incomplete GraphQL/,
    ],
    [
      () =>
        Response.json({
          data: { products: { nodes: [product(2)], pageInfo: {} } },
        }),
      /incomplete GraphQL/,
    ],
    [() => Response.json(page([product(2)], true, "again")), /did not advance/],
    [() => Response.json(page([], true, "next")), /did not advance/],
    [() => Response.json(page([])), /did not advance/],
    [() => Response.json(page([product(1)])), /Duplicate product ID/],
  ]) {
    const fetcher = async (_url, init) => {
      if (init.method === "GET") return new Response(publicXml(publicItem(1)));
      return JSON.parse(init.body).variables.after === null
        ? Response.json(page([product(1)], true, "again"))
        : response();
    };
    await assert.rejects(getAuditProducts(config, fetcher), error);
    const { report, failed } = await runAudit(config, fetcher);
    assert.equal(failed, true);
    assert.deepEqual(report.storefront, { status: "failed" });
    assert.equal(report.published.items, 1);
    assert.equal(report.comparison, null);
  }
});

test("separates unconfigured Storefront from a measured empty catalog", async () => {
  const { report, failed } = await runAudit({}, async (_url, init) => {
    assert.equal(init.method, "GET");
    return new Response(publicXml(publicItem(1)));
  });
  assert.equal(failed, false);
  assert.deepEqual(report.storefront, { status: "not configured" });
  assert.equal(report.comparison, null);

  const empty = await runAudit(config, async (_url, init) =>
    init.method === "GET"
      ? new Response(publicXml(""))
      : Response.json(page([])),
  );
  assert.equal(empty.failed, false);
  assert.equal(empty.report.storefront.status, "measured");
  assert.equal(empty.report.storefront.rss.items, 0);
  assert.equal(empty.report.comparison.localMinusPublished.items, 0);
});

test("RSS matching follows the Google namespace, counts duplicate/missing IDs and rejects broken XML", () => {
  const xml = publicXml(
    publicItem(1) +
      publicItem(1) +
      `<item><g:id>fake</g:id><x:description>Separated Measurements: ok</x:description><x:additional_image_link>a</x:additional_image_link><x:additional_image_link>b</x:additional_image_link></item>`,
  );
  const result = summarizeRss(
    xml,
    new Headers({ "x-merchant-feed-items": "3" }),
  );
  assert.equal(result.items, 3);
  assert.equal(result.uniqueIds, 1);
  assert.equal(result.duplicateIds, 1);
  assert.equal(result.missingIds, 1);
  assert.equal(result.joinedHeadings, 2);
  assert.equal(result.packagingOnlyWeights, 2);
  assert.equal(result.fieldCoverage.additional_image_link, 1);
  assert.equal(result.zeroWeightHeader, null);
  assert.throws(() => summarizeRss(xml.slice(0, -2)), /Invalid RSS XML/);
  assert.throws(
    () => summarizeRss(`<!DOCTYPE rss>${xml}`),
    /Unexpected RSS doctype/,
  );
  assert.throws(
    () => summarizeRss(xml, new Headers({ "x-merchant-feed-items": "4" })),
    /does not match/,
  );
});
