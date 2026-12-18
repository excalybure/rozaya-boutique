import { SaxesParser } from "saxes";

const GOOGLE_NS = "http://base.google.com/ns/1.0";

// Match fused headings, including punctuation without the intervening space.
export const joinedMeasurements = /\SMeasurements\s*:/u;

export function summarizeRss(xml, headers = new Headers()) {
  const stack = [];
  const ids = new Set();
  const coverage = new Map();
  let channels = 0;
  let idsPresent = 0;
  let items = 0;
  let joinedHeadings = 0;
  let packagingOnlyWeights = 0;
  let fields;
  let field;
  const parser = new SaxesParser({ xmlns: true });
  parser.on("error", () => {
    throw new Error("Invalid RSS XML.");
  });
  parser.on("doctype", () => {
    throw new Error("Unexpected RSS doctype.");
  });
  parser.on("opentag", (tag) => {
    stack.push(tag.uri === "" ? tag.local : null);
    if (stack.length === 2 && stack[0] === "rss" && stack[1] === "channel") {
      channels++;
    }
    if (stack.length === 3 && stack.join("/") === "rss/channel/item") {
      fields = new Map();
    }
    if (fields && stack.length === 4 && tag.uri === GOOGLE_NS) {
      field = { name: tag.local, text: "" };
    }
  });
  function collectText(text) {
    if (field) field.text += text;
  }
  parser.on("text", collectText);
  parser.on("cdata", collectText);
  parser.on("closetag", () => {
    if (field && stack.length === 4) {
      const value = field.text.trim();
      if (value) {
        const values = fields.get(field.name) ?? [];
        values.push(value);
        fields.set(field.name, values);
      }
      field = undefined;
    }
    if (fields && stack.length === 3) {
      items++;
      for (const name of fields.keys()) {
        coverage.set(name, (coverage.get(name) ?? 0) + 1);
      }
      const itemIds = fields.get("id") ?? [];
      if (itemIds.length > 1) throw new Error("Multiple IDs in one RSS item.");
      if (itemIds.length === 1) {
        idsPresent++;
        ids.add(itemIds[0]);
      }
      if (
        fields.get("description")?.some((text) => joinedMeasurements.test(text))
      ) {
        joinedHeadings++;
      }
      if (fields.get("shipping_weight")?.includes("3.000 oz")) {
        packagingOnlyWeights++;
      }
      fields = undefined;
    }
    stack.pop();
  });
  parser.write(xml).close();
  if (channels !== 1) throw new Error("Expected one RSS channel.");

  function countHeader(name) {
    const value = headers.get(`x-merchant-feed-${name}`);
    if (value === null) return null;
    if (!/^\d+$/.test(value) || !Number.isSafeInteger(Number(value))) {
      throw new Error("Invalid merchant count header.");
    }
    return Number(value);
  }

  const itemCountHeader = countHeader("items");
  if (itemCountHeader !== null && itemCountHeader !== items) {
    throw new Error("RSS item count does not match response header.");
  }
  const zeroWeightHeader = countHeader("zero-weights");
  if (zeroWeightHeader !== null && zeroWeightHeader > items) {
    throw new Error("Zero-weight header exceeds RSS item count.");
  }
  return {
    items,
    uniqueIds: ids.size,
    missingIds: items - idsPresent,
    duplicateIds: idsPresent - ids.size,
    fieldCoverage: Object.fromEntries([...coverage].sort()),
    joinedHeadings,
    packagingOnlyWeights,
    zeroWeightHeader,
    itemCountHeader,
    excludedCountHeader: countHeader("excluded"),
    ids,
  };
}

export function compareRss(local, published, zeroWeightItemCount) {
  const delta = (key) => local[key] - published[key];
  const fields = new Set([
    ...Object.keys(local.fieldCoverage),
    ...Object.keys(published.fieldCoverage),
  ]);
  return {
    localMinusPublished: {
      items: delta("items"),
      uniqueIds: delta("uniqueIds"),
      joinedHeadings: delta("joinedHeadings"),
      packagingOnlyWeights: delta("packagingOnlyWeights"),
      zeroWeight:
        published.zeroWeightHeader === null
          ? null
          : zeroWeightItemCount - published.zeroWeightHeader,
      fieldCoverage: Object.fromEntries(
        [...fields]
          .sort()
          .map((field) => [
            field,
            (local.fieldCoverage[field] ?? 0) -
              (published.fieldCoverage[field] ?? 0),
          ]),
      ),
    },
    localOnlyIds: [...local.ids].filter((id) => !published.ids.has(id)).length,
    publishedOnlyIds: [...published.ids].filter((id) => !local.ids.has(id))
      .length,
  };
}
