import assert from "node:assert/strict";
import { test } from "node:test";
import { SaxesParser } from "saxes";
import { HIDDEN_PRODUCT_TAG } from "../lib/constants.ts";
import { getMerchantProducts } from "../lib/merchant/catalog.ts";
import {
  buildMerchantFeed,
  getProductCondition,
  reviewSource,
} from "../lib/merchant/feed.ts";
import { listingReviews } from "../lib/merchant/listing-reviews.mjs";
import { CANONICAL_ORIGIN } from "../lib/seo.ts";

const options = {
  origin: CANONICAL_ORIGIN,
  hiddenProductTag: HIDDEN_PRODUCT_TAG,
};
const config = {
  shopDomain: "example.myshopify.com",
  storefrontAccessToken: "a".repeat(32),
};

function product(id = 1) {
  return {
    id: `gid://shopify/Product/${id}`,
    handle: `silver-ring-${id}`,
    title: "Vintage silver ring",
    description: "Pre-owned sterling silver ring with a blue stone.",
    productType: "Ring",
    tags: ["condition:excellent"],
    featuredImage: { url: "https://cdn.shopify.com/ring.jpg?v=1&width=1000" },
    variants: {
      nodes: [
        {
          id: `gid://shopify/ProductVariant/${id}`,
          availableForSale: true,
          weight: 0.5,
          weightUnit: "OUNCES",
          price: { amount: "42.0", currencyCode: "USD" },
        },
      ],
      pageInfo: { hasNextPage: false },
    },
  };
}

function page(nodes, hasNextPage = false, endCursor = null) {
  return {
    data: { products: { nodes, pageInfo: { hasNextPage, endCursor } } },
  };
}

test("reviewed attributes are offer-specific and expire with evidence, not price", (t) => {
  const item = product(999);
  listingReviews[999] = {
    source: reviewSource(item),
    brand: "A & B",
    title: "A & B Ring",
    type: "Jewelry Sets",
    material: "Silver",
    details: { "Ring size": "7" },
  };
  t.after(() => delete listingReviews[999]);
  item.variants.nodes[0].price.amount = "27.00";
  const xml = buildMerchantFeed([item], options).xml;
  assert.match(xml, /<g:brand>A &amp; B<\/g:brand>/);
  assert.match(
    xml,
    /<g:structured_title><g:digital_source_type>trained_algorithmic_media<\/g:digital_source_type><g:content>A &amp; B Ring<\/g:content>/,
  );
  assert.doesNotMatch(xml, /<g:title>/);
  const catalog = [item, product(998)];
  const google = buildMerchantFeed(catalog, options);
  const bing = buildMerchantFeed(catalog, { ...options, target: "bing" });
  assert.equal(bing.itemCount, 2);
  assert.equal(bing.xml.match(/<g:title>/g)?.length, 2);
  assert.match(bing.xml, /<g:title>A &amp; B Ring<\/g:title>/);
  assert.deepEqual(bing, {
    ...google,
    xml: google.xml.replace(
      /<g:structured_title>.*?<\/g:structured_title>/,
      "<g:title>A &amp; B Ring</g:title>",
    ),
  });
  assert.match(xml, /<g:google_product_category>6463</);
  assert.match(xml, /<g:material>Silver</);
  assert.match(xml, /<g:attribute_name>Ring size</);
  for (const changed of [
    product(998),
    { ...item, description: "Changed" },
    { ...item, tags: ["metal:gold-plated"] },
  ]) {
    const fields = itemFields(changed);
    assert.equal(fields.get("title"), item.title);
    assert.equal(fields.has("brand"), false);
    assert.equal(fields.has("product_detail"), false);
  }
});

function itemFields(item) {
  const { xml, itemCount, excluded } = buildMerchantFeed([item], options);
  assert.equal(itemCount, 1);
  assert.deepEqual(excluded, []);
  const fields = new Map();
  const parser = new SaxesParser({ xmlns: true });
  let text;
  let detail;
  parser.on("opentag", ({ local }) => {
    text = "";
    if (local === "product_detail") detail = {};
  });
  parser.on("text", (value) => (text += value));
  parser.on("closetag", ({ uri, local }) => {
    if (detail) {
      assert.equal(uri, "http://base.google.com/ns/1.0");
      if (local === "product_detail") {
        const details = fields.get(local) ?? [];
        details.push(detail);
        fields.set(local, details);
        detail = undefined;
      } else {
        assert.ok(!Object.hasOwn(detail, local));
        detail[local] = text;
      }
      return;
    }
    if (uri === "http://base.google.com/ns/1.0") {
      if (local === "additional_image_link") {
        const urls = fields.get(local) ?? [];
        urls.push(text);
        fields.set(local, urls);
        return;
      }
      assert.ok(!fields.has(local), `Repeated ${local}`);
      fields.set(local, text);
    }
  });
  parser.write(xml).close();
  return fields;
}

test("reviewed Shopify specifications supply color without guessing from prose", () => {
  const item = product();
  const copy =
    "Wear with a white shirt.Specifications: Material: Brass · Color: ";
  for (const color of ["Black", "Blue/Green", "Red/White/Blue"]) {
    const fields = itemFields({ ...item, description: `${copy}${color}.` });
    assert.equal(fields.get("color"), color);
    assert.match(fields.get("description"), /shirt\. Specifications:/);
  }
  for (const color of [
    "Floral",
    "Red/Red",
    "Blue/Red/Green/Gray",
    "Red · Color: Blue",
    "",
    "Black top",
  ]) {
    assert.ok(
      !itemFields({ ...item, description: `${copy}${color}.` }).has("color"),
    );
  }
});

test("color pilot requires the reviewed offer, Shopify color and matching copy", () => {
  const pair = product("67502335164491");
  pair.productType = "Earrings";
  pair.description = "Drop earrings feature vibrant red sponge coral.";
  const floral = { label: { value: "Floral" } };
  pair.colorPattern = {
    references: { nodes: [floral, { label: { value: "Red" } }] },
  };
  const fields = itemFields(pair);
  assert.equal(fields.get("color"), "Red");
  assert.equal(fields.get("description"), pair.description);
  for (const override of [
    { variants: product(2).variants },
    { productType: "Ring" },
    { description: "Sponge coral earrings." },
    { colorPattern: null },
    { colorPattern: { references: { nodes: [floral] } } },
  ]) {
    assert.ok(!itemFields({ ...pair, ...override }).has("color"));
  }
});

test("verified metal preserves plating and fill without duplicating material in details", () => {
  for (const [metal, tag] of [
    ["  Sterling   Silver ", "sterling-silver"],
    ["Gold Plated", "gold-plated"],
    ["Gold Filled", "gold-filled"],
    ["14K Yellow Gold", "14k-yellow-gold"],
  ]) {
    const fields = itemFields({
      ...product(),
      tags: [`metal:${tag}`],
      metal: { value: metal },
      primary_stone: { value: "Pearl" },
    });
    assert.equal(fields.get("material"), metal.trim().replace(/\s+/g, " "));
    assert.deepEqual(fields.get("product_detail"), [
      {
        section_name: "Jewelry",
        attribute_name: "Primary stone",
        attribute_value: "Pearl",
      },
    ]);
  }
});

test("tone and component specifications remain qualified in separate XML details", () => {
  for (const [metal, attribute_name] of [
    ["Gold Tone", "Metal finish"],
    ["24K Gold Plated Brass", "Metal construction"],
    ["14K Gold (ear wires)", "Metal construction"],
  ]) {
    const fields = itemFields({
      ...product(),
      metal: { value: metal },
      primary_stone: { value: 'Faux Pearl & Dyed Glass: "Blue" <mix>' },
    });
    assert.ok(!fields.has("material"));
    assert.deepEqual(fields.get("product_detail"), [
      { section_name: "Jewelry", attribute_name, attribute_value: metal },
      {
        section_name: "Jewelry",
        attribute_name: "Primary stone",
        attribute_value: 'Faux Pearl & Dyed Glass: "Blue" <mix>',
      },
    ]);
  }
});

test("finish and texture conflicts withhold only the disputed facts", () => {
  const item = { ...product(), tags: ["jewelry"], productType: "Ring" };
  for (const title of [
    "14K Gold-Plated Ring",
    "Gold–filled ring",
    "Gold tone band",
  ]) {
    const fields = itemFields({ ...item, title, metal: { value: "14K Gold" } });
    assert.ok(fields.has("id"));
    assert.ok(!fields.has("material"));
  }
  const fields = itemFields({
    ...item,
    metal: { value: "Gold" },
    description: "Gold plated brass",
    primary_stone: { value: "Black Diamonds" },
  });
  assert.ok(!fields.has("material"));
  assert.equal(
    fields.get("product_detail")[0].attribute_value,
    "Black Diamonds",
  );
  for (const value of ["Diamond", "Diamonds", "Black Diamonds"]) {
    for (const title of ["Diamond-cut band", "Diamond–etched ring"]) {
      const result = itemFields({
        ...item,
        title,
        metal: { value: "14K Gold" },
        primary_stone: { value },
      });
      assert.ok(!result.has("product_detail"));
      assert.ok(result.has("material"));
    }
  }
});

test("conflicting, tag-only, inapplicable and unverified jewelry evidence does not fill attributes", () => {
  const item = product();
  for (const extra of [
    {
      tags: [
        "metal:14k-gold",
        "stone:diamond",
        "color:blue",
        "gender:female",
        "age_group:adult",
      ],
    },
    {
      metal: { value: "Gold Filled" },
      primary_stone: { value: "Sapphire" },
      tags: ["metal:gold-plated", "stone:ruby"],
    },
    {
      metal: { value: "Sterling Silver" },
      tags: ["metal:sterling-silver", "metal:gold-plated"],
    },
    {
      primary_stone: { value: "Diamond" },
      title: "Diamond-cut band",
      tags: ["stone:diamond"],
    },
    { primary_stone: { value: "Diamond" }, description: "Diamond–etched ring" },
    {
      primary_stone: { value: "Pearl" },
      tags: ["stone:pearl", "stone:no-stone"],
    },
    { primary_stone: { value: "Faux Pearl" }, tags: ["stone:pearl"] },
    { productType: "Vase", metal: { value: "Brass" } },
    {
      metal: { value: "unknown" },
      primary_stone: { value: "No stone" },
      tags: ["stone:no-stone"],
    },
  ]) {
    const fields = itemFields({
      ...item,
      ...extra,
      maker: { value: "Unverified Maker" },
      vendor: "Reseller",
      variants: {
        ...item.variants,
        nodes: [
          {
            ...item.variants.nodes[0],
            selectedOptions: [{ name: "Title", value: "Default Title" }],
            barcode: "fixture-code",
          },
        ],
      },
    });
    for (const name of [
      "material",
      "product_detail",
      "color",
      "gender",
      "age_group",
      "brand",
      "size",
      "gtin",
      "mpn",
      "identifier_exists",
      "pattern",
      "product_highlight",
    ]) {
      assert.ok(!fields.has(name), name);
    }
  }
  const fields = itemFields({
    ...item,
    primary_stone: { value: "Diamond" },
    tags: ["stone:diamond", "stone:ruby"],
  });
  assert.equal(fields.get("product_detail")[0].attribute_value, "Diamond");
});

test("product detail counts code points, cleans XML text and omits over-limit qualifiers intact", () => {
  const item = product();
  const value = "A".repeat(127) + "💎";
  const fields = itemFields({
    ...item,
    primary_stone: { value: `${value}\u0000\uD800` },
  });
  assert.equal(fields.get("product_detail")[0].attribute_value, value);
  assert.ok(
    !itemFields({ ...item, primary_stone: { value: value + "X" } }).has(
      "product_detail",
    ),
  );
  assert.ok(
    !itemFields({ ...item, metal: { value: "Gold " + "X".repeat(200) } }).has(
      "material",
    ),
  );
});

test("feed uses real variant identity, canonical landing pages, USD price and explicit pre-owned condition", () => {
  const item = product();
  const result = buildMerchantFeed([item], options);
  assert.equal(result.itemCount, 1);
  assert.deepEqual(result.excluded, []);
  assert.match(result.xml, /xmlns:g="http:\/\/base.google.com\/ns\/1.0"/);
  assert.match(result.xml, /<g:id>shopify_1<\/g:id>/);
  assert.match(
    result.xml,
    /<g:link>https:\/\/rozaya-boutique.com\/product\/silver-ring-1<\/g:link>/,
  );
  assert.match(result.xml, /<g:price>42.00 USD<\/g:price>/);
  assert.match(result.xml, /<g:condition>used<\/g:condition>/);
  assert.match(result.xml, /<g:shipping_weight>3.500 oz<\/g:shipping_weight>/);
  assert.equal(result.zeroWeightItemCount, 0);
  assert.match(result.xml, /<g:availability>in_stock<\/g:availability>/);
  assert.match(result.xml, /<g:product_type>Rings<\/g:product_type>/);
  item.title = "An updated product title";
  assert.match(
    buildMerchantFeed([item], options).xml,
    /<g:id>shopify_1<\/g:id>/,
  );
  // Missing barcodes do not prove that no identifier was ever assigned.
  assert.doesNotMatch(
    result.xml,
    /<g:(brand|mpn|gtin|identifier_exists|shipping|tax)>/,
  );
});

test("known singular and plural jewelry types use one merchant label and the exact Google taxonomy category", () => {
  for (const [singular, plural, category] of [
    ["Bracelet", "Bracelets", "191"],
    ["Brooch", "Brooches", "197"],
    ["Earring", "Earrings", "194"],
    ["Necklace", "Necklaces", "196"],
    ["Pendant", "Pendants", "192"],
    ["Ring", "Rings", "200"],
  ]) {
    for (const productType of [
      singular,
      plural,
      `\t${singular.toUpperCase()} `,
    ]) {
      const fields = itemFields({
        ...product(),
        productType,
        tags: ["necklace", "chain", "pendant"],
      });
      assert.equal(fields.get("product_type"), plural);
      assert.equal(fields.get("google_product_category"), category);
    }
  }
});

test("ambiguous, unknown and absent types never take a category from tags, titles or a partial match", () => {
  for (const [productType, expected] of [
    ["Chain", "Chains"],
    ["Chains", "Chains"],
    ["Pendant Necklace", "Pendant Necklace"],
    ["  Ring\u00a0 &\t <charm> ", "Ring & <charm>"],
    ["constructor", "constructor"],
    ["\n\t", undefined],
  ]) {
    const fields = itemFields({
      ...product(),
      productType,
      title: "Necklace with a pendant",
      tags: ["necklace", "chain", "pendant"],
    });
    assert.equal(fields.get("product_type"), expected);
    assert.ok(!fields.has("google_product_category"));
  }
});

test("only fused Measurements headings in the feed description get a separator", () => {
  const item = product();
  item.title = "Ring.Measurements: edition";
  item.description =
    "\tCafé & <silver>.Measurements:\u00a01½″\nfinitionMeasurements:\t2 cm!Measurements: 3 👋\n Measurements: 4. NoMeasurementsLabel.";
  const fields = itemFields(item);
  assert.equal(fields.get("title"), item.title);
  assert.equal(
    fields.get("description"),
    "Café & <silver>. Measurements: 1½″ finition Measurements: 2 cm! Measurements: 3 👋 Measurements: 4. NoMeasurementsLabel.",
  );
});

test("heading repair happens before the description limit, and unknown types keep their own limit", () => {
  const suffix = ". Measurements: 👋";
  const prefix = "é".repeat(5000 - Array.from(suffix).length);
  const fields = itemFields({
    ...product(),
    description: `${prefix}.Measurements: 👋x`,
    productType: "&".repeat(749) + "👋x",
  });
  assert.equal(fields.get("description"), prefix + suffix);
  assert.equal(fields.get("product_type"), "&".repeat(749) + "👋");
  assert.ok(!fields.has("google_product_category"));
});

function gallery(urls, hasNextPage = false) {
  return { nodes: urls.map((url) => ({ url })), pageInfo: { hasNextPage } };
}

test("absent or unusable galleries leave the primary image and feed eligibility unchanged", () => {
  const item = product();
  const baseline = buildMerchantFeed([item], options);
  for (const images of [
    undefined,
    null,
    gallery([]),
    gallery([item.featuredImage.url, "ftp://example.com/image.jpg"]),
  ]) {
    assert.deepEqual(
      buildMerchantFeed([{ ...item, images }], options),
      baseline,
    );
  }
  const noPrimary = {
    ...item,
    featuredImage: null,
    images: gallery([item.featuredImage.url]),
  };
  assert.match(
    buildMerchantFeed([product(2), noPrimary], options).excluded[0].reason,
    /product image URL/,
  );
});

test("additional images reuse normalized URL validation, deduplicate, escape XML and keep source order", () => {
  const item = product();
  const first = "https://cdn.shopify.com/z.jpg?v=1&width=1000";
  const second = "http://cdn.shopify.com/a.jpg";
  item.images = gallery([
    "https://CDN.SHOPIFY.COM:443/ring.jpg?v=1&width=1000",
    first,
    "",
    "/relative.jpg",
    "https://user:pass@example.com/credentials.jpg",
    "https://example.com/" + "x".repeat(2000),
    second,
    "https://CDN.SHOPIFY.COM:443/z.jpg?v=1&width=1000",
  ]);
  const fields = itemFields(item);
  assert.equal(fields.get("image_link"), item.featuredImage.url);
  assert.deepEqual(fields.get("additional_image_link"), [first, second]);
  assert.match(
    buildMerchantFeed([item], options).xml,
    /<g:additional_image_link>https:\/\/cdn\.shopify\.com\/z\.jpg\?v=1&amp;width=1000<\/g:additional_image_link>/,
  );
});

test("additional images are limited to ten links and never use candidates after the first eleven", () => {
  const urls = Array.from(
    { length: 14 },
    (_, i) => `https://example.com/${i}.jpg`,
  );
  const item = product();
  assert.deepEqual(
    itemFields({ ...item, images: gallery(urls, true) }).get(
      "additional_image_link",
    ),
    urls.slice(0, 10),
  );
  assert.deepEqual(
    itemFields({
      ...item,
      images: gallery([item.featuredImage.url, "invalid", ...urls], true),
    }).get("additional_image_link"),
    urls.slice(0, 9),
  );
});

test("condition defaults to pre-owned without a recognized tag and rejects conflicting recognized tags", () => {
  for (const [tags, expected] of [
    [["condition:excellent"], "used"],
    [["condition:very-good"], "used"],
    [["condition:good"], "used"],
    [["condition:excellent", "condition:very-good"], "used"],
    [["condition:new"], "new"],
    [["condition:refurbished"], "refurbished"],
    [[], "used"],
    [["era:vintage"], "used"],
    [["condition:mint"], "used"],
    [["condition:new", "condition:good"], null],
    [["condition:new", "condition:very-good"], null],
    [["condition:used", "condition:unknown"], "used"],
    [["condition:unknown", "condition:new"], "new"],
    [["condition:toString", "toString"], "used"],
  ]) {
    assert.equal(getProductCondition(tags), expected);
  }
});

test("feed includes ungraded and very-good items as used but still excludes contradictory conditions", () => {
  const ungraded = product(1);
  ungraded.tags = [];
  const unknownGrade = product(2);
  unknownGrade.tags = ["condition:mint"];
  const veryGood = product(3);
  veryGood.tags = ["condition:excellent", "condition:very-good"];
  const conflicting = product(4);
  conflicting.tags = ["condition:new", "condition:very-good"];

  const result = buildMerchantFeed(
    [ungraded, unknownGrade, veryGood, conflicting],
    options,
  );
  assert.equal(result.itemCount, 3);
  assert.equal(
    result.xml.match(/<g:condition>used<\/g:condition>/g)?.length,
    3,
  );
  assert.equal(result.excluded.length, 1);
  assert.equal(result.excluded[0].reason, "Conflicting condition tags.");
  assert.doesNotMatch(result.xml, /<g:id>shopify_4<\/g:id>/);
});

test("hidden and explicitly excluded products never enter the feed", () => {
  const hidden = product(2);
  hidden.tags.push(HIDDEN_PRODUCT_TAG);
  const excluded = product(3);
  excluded.tags.push("google-shopping-exclude");
  const result = buildMerchantFeed([product(), hidden, excluded], options);
  assert.equal(result.itemCount, 1);
  assert.equal(result.excluded.length, 2);
  assert.doesNotMatch(result.xml, /silver-ring-[23]/);
  assert.equal(buildMerchantFeed([hidden, excluded], options).itemCount, 0);
});

test("sold-out items retain stable identity and accurately report out_of_stock", () => {
  const item = product();
  item.variants.nodes[0].availableForSale = false;
  const result = buildMerchantFeed([item], options);
  assert.equal(result.itemCount, 1);
  assert.match(result.xml, /<g:availability>out_of_stock<\/g:availability>/);
  assert.match(result.xml, /<g:id>shopify_1<\/g:id>/);
});

test("shipping weight converts each Shopify unit and adds packaging exactly once without mutating the source", () => {
  for (const [weight, weightUnit, expected] of [
    [1, "OUNCES", "4.000 oz"],
    [0.0625, "POUNDS", "4.000 oz"],
    [28.349523125, "GRAMS", "4.000 oz"],
    [0.028349523125, "KILOGRAMS", "4.000 oz"],
    [1, "GRAMS", "3.036 oz"],
    [0.0001, "OUNCES", "3.001 oz"],
    [31997, "OUNCES", "32000.000 oz"],
  ]) {
    const item = product();
    Object.assign(item.variants.nodes[0], { weight, weightUnit });
    const original = structuredClone(item);
    const { xml, zeroWeightItemCount } = buildMerchantFeed([item], options);
    assert.equal(
      xml.match(/<g:shipping_weight>(.*?)<\/g:shipping_weight>/)[1],
      expected,
    );
    assert.equal(zeroWeightItemCount, 0);
    assert.deepEqual(item, original);
  }
});

test("explicit zero weights produce provisional packaging-only totals and accurate diagnostics", () => {
  for (const unit of ["GRAMS", "KILOGRAMS", "OUNCES", "POUNDS"]) {
    const zero = product(2);
    zero.variants.nodes[0].weight = 0;
    zero.variants.nodes[0].weightUnit = unit;
    const hiddenZero = structuredClone(zero);
    hiddenZero.id = "gid://shopify/Product/3";
    hiddenZero.tags.push(HIDDEN_PRODUCT_TAG);
    const result = buildMerchantFeed([product(), zero, hiddenZero], options);
    assert.equal(result.itemCount, 2);
    assert.equal(result.zeroWeightItemCount, 1);
    assert.match(
      result.xml,
      /<g:shipping_weight>3.000 oz<\/g:shipping_weight>/,
    );
  }
});

test("missing or invalid jewelry weights are excluded, not replaced with packaging-only estimates", () => {
  for (const [weight, weightUnit] of [
    [null, "GRAMS"],
    [undefined, "GRAMS"],
    [-1, "GRAMS"],
    [NaN, "GRAMS"],
    [Infinity, "POUNDS"],
    ["1", "OUNCES"],
    [1, null],
    [1, "STONE"],
    [1, "toString"],
    [31997.0001, "OUNCES"],
    [Number.MAX_VALUE, "KILOGRAMS"],
  ]) {
    const invalid = product(2);
    Object.assign(invalid.variants.nodes[0], { weight, weightUnit });
    const result = buildMerchantFeed([product(), invalid], options);
    assert.equal(result.itemCount, 1);
    assert.equal(result.zeroWeightItemCount, 0);
    assert.match(result.excluded[0].reason, /Shopify product weight/);
    assert.throws(
      () => buildMerchantFeed([invalid], options),
      /invalid empty feed/,
    );
  }
});

test("XML escapes catalog text and image query strings and removes illegal XML characters", () => {
  const item = product();
  item.title = `Silver & gold <ring> "café" 'é'\u0000\uD800 💍`;
  item.description = "One\n\t two ]]> three & four";
  item.handle = "a?b#c&dé";
  const { xml } = buildMerchantFeed([item], options);
  assert.match(
    xml,
    /Silver &amp; gold &lt;ring&gt; &quot;café&quot; &apos;é&apos; 💍/,
  );
  assert.match(xml, /One two \]\]&gt; three &amp; four/);
  assert.match(xml, /ring.jpg\?v=1&amp;width=1000/);
  assert.match(xml, /\/product\/a%3Fb%23c%26d%C3%A9/);
  assert.doesNotMatch(xml, /\u0000|\uD800/u);
});

test("Google text limits do not split surrogate pairs", () => {
  const item = product();
  item.title = "💍".repeat(151);
  item.description = "é".repeat(5001);
  const { xml } = buildMerchantFeed([item], options);
  assert.equal(
    Array.from(xml.match(/<g:title>(.*?)<\/g:title>/s)[1]).length,
    150,
  );
  assert.equal(
    xml.match(/<g:description>(.*?)<\/g:description>/s)[1].length,
    5000,
  );
});

test("invalid item fields are reported; an entirely invalid catalog fails instead of returning an empty success", () => {
  const mutations = [
    (p) => (p.title = " "),
    (p) => (p.description = "\u0000"),
    (p) => (p.handle = ""),
    (p) => (p.featuredImage = null),
    (p) => (p.featuredImage.url = "javascript:alert(1)"),
    (p) =>
      (p.featuredImage.url = "https://user:password@example.com/image.jpg"),
    (p) => (p.variants.nodes[0].id = "not-a-shopify-variant"),
    (p) => (p.variants.nodes = []),
    (p) =>
      p.variants.nodes.push({
        ...p.variants.nodes[0],
        id: "gid://shopify/ProductVariant/3",
      }),
    (p) => (p.variants.pageInfo.hasNextPage = true),
    (p) => (p.variants.nodes[0].price.currencyCode = "CAD"),
    ...["0", "-2", "NaN", "Infinity", "1e2", "1.001", ""].map(
      (amount) => (p) => (p.variants.nodes[0].price.amount = amount),
    ),
  ];
  for (const mutate of mutations) {
    const invalid = product(2);
    mutate(invalid);
    const result = buildMerchantFeed([product(), invalid], options);
    assert.equal(result.itemCount, 1);
    assert.equal(result.excluded.length, 1);
    assert.ok(result.excluded[0].reason);
    assert.throws(
      () => buildMerchantFeed([invalid], options),
      /invalid empty feed/,
    );
  }
});

test("duplicate variants fail; a genuinely empty catalog is representable", () => {
  assert.throws(
    () => buildMerchantFeed([product(), product()], options),
    /Duplicate variant/,
  );
  const result = buildMerchantFeed([], options);
  assert.equal(result.itemCount, 0);
  assert.match(result.xml, /<channel>/);
});

test("catalog pagination reads beyond 100 products without caches, cookies or private credentials", async () => {
  const calls = [];
  const products = Array.from({ length: 323 }, (_, i) => product(i + 1));
  const fetcher = async (url, init) => {
    calls.push({ url, init });
    const index = calls.length - 1;
    return Response.json(
      page(
        products.slice(index * 100, (index + 1) * 100),
        index < 3,
        `page-${index + 1}`,
      ),
    );
  };
  const catalog = await getMerchantProducts(config, fetcher);
  assert.equal(catalog.length, 323);
  assert.equal(buildMerchantFeed(catalog, options).itemCount, 323);
  assert.equal(calls.length, 4);
  assert.deepEqual(
    calls.map(({ init }) => JSON.parse(init.body).variables.after),
    [null, "page-1", "page-2", "page-3"],
  );
  for (const { url, init } of calls) {
    assert.equal(url, "https://example.myshopify.com/api/2026-10/graphql.json");
    assert.equal(init.cache, "no-store");
    assert.equal(init.redirect, "error");
    assert.ok(init.signal instanceof AbortSignal);
    assert.equal(
      init.headers["X-Shopify-Storefront-Access-Token"],
      config.storefrontAccessToken,
    );
    assert.equal(init.headers["Shopify-Storefront-Private-Token"], undefined);
    assert.equal(init.headers.cookie, undefined);
  }
});

test("a later-page HTTP or GraphQL failure never produces a partial feed", async () => {
  for (const failure of [
    () => new Response("Unavailable", { status: 429 }),
    () =>
      Response.json({
        errors: [{ message: "Upstream details" }],
        data: page([]).data,
      }),
    () => Response.json({ data: {} }),
    () => new Response("not JSON"),
    () => {
      throw new Error("Network failure");
    },
  ]) {
    let calls = 0;
    await assert.rejects(() =>
      getMerchantProducts(config, async () => {
        calls++;
        return calls === 1
          ? Response.json(page([product()], true, "next"))
          : failure();
      }),
    );
    assert.equal(calls, 2);
  }
});

test("broken pagination fails rather than looping or silently truncating", async () => {
  for (const brokenPage of [
    page([product()], true, null),
    page([], true, "next"),
    page([product()], true, "next"),
  ]) {
    let calls = 0;
    await assert.rejects(
      () =>
        getMerchantProducts(config, async () => {
          calls++;
          assert.ok(calls <= 2);
          return Response.json(brokenPage);
        }),
      /pagination did not advance/,
    );
  }
});

test("missing credentials and non-Shopify or credential-bearing destinations fail before fetching", async () => {
  for (const invalid of [
    { ...config, shopDomain: "" },
    { ...config, shopDomain: "attacker.example" },
    { ...config, shopDomain: "example.myshopify.com.attacker.example" },
    { ...config, shopDomain: "https://user:password@example.myshopify.com" },
    { ...config, storefrontAccessToken: "" },
    { ...config, storefrontAccessToken: "private-token-not-a-public-token" },
  ]) {
    await assert.rejects(
      () =>
        getMerchantProducts(invalid, async () =>
          assert.fail("Unexpected request"),
        ),
      /configuration/,
    );
  }
});
