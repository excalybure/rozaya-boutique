import { readFileSync } from "node:fs";
import { CANONICAL_ORIGIN } from "../lib/seo.ts";

const columns = ["id", "canonical_url"];
const feedId = /^shopify_\d{1,40}$/u;

// Comma-separated records with doubled quotes, LF/CRLF and quoted newlines.
// Reject broken quoting for the whole file rather than guessing record boundaries.
function parseRecords(text) {
  const records = [];
  let record = [];
  let value = "";
  let state = "start";
  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    if (state === "quoted") {
      if (char === '"' && text[i + 1] === '"') {
        value += char;
        i++;
      } else if (char === '"') state = "closed";
      else value += char;
    } else if (
      char === "," ||
      char === "\n" ||
      (char === "\r" && text[i + 1] === "\n")
    ) {
      const blankLine =
        char !== "," && state === "start" && record.length === 0;
      record.push(value.trim());
      value = "";
      state = "start";
      if (char !== ",") {
        records.push(blankLine ? null : record);
        record = [];
        if (char === "\r") i++;
      }
    } else if (char === '"' && state === "start") state = "quoted";
    else {
      if (char === '"' || char === "\r" || state === "closed")
        throw new Error("Invalid CSV quoting or line ending.");
      value += char;
      state = "unquoted";
    }
  }
  if (state === "quoted") throw new Error("Unclosed CSV field.");
  if (state !== "start" || record.length)
    records.push([...record, value.trim()]);
  return records;
}

export function parseReviewCsv(text) {
  const [header, ...records] = parseRecords(text.replace(/^\uFEFF/u, ""));
  if (
    !header?.some((key) => columns.includes(key)) ||
    header.includes("") ||
    new Set(header).size !== header.length
  ) {
    throw new Error("Invalid review CSV header.");
  }
  return records.flatMap((record, index) => {
    if (record === null) return [];
    const row = index + 2;
    if (record.length !== header.length) return [{ row, malformed: true }];
    return [
      {
        row,
        id: record[header.indexOf("id")] ?? "",
        url: record[header.indexOf("canonical_url")] ?? "",
      },
    ];
  });
}

export function readReviewCsv(path) {
  let bytes;
  try {
    bytes = readFileSync(path);
  } catch {
    return { status: "unavailable", reason: "File could not be read." };
  }
  try {
    return {
      status: "loaded",
      rows: parseReviewCsv(
        new TextDecoder("utf-8", { fatal: true }).decode(bytes),
      ),
    };
  } catch {
    return {
      status: "malformed",
      reason: "Expected UTF-8 CSV with a supported header and valid quoting.",
    };
  }
}

function canonicalHandle(value) {
  const prefix = `${CANONICAL_ORIGIN}/product/`;
  if (!value.startsWith(prefix)) return null;
  const path = value.slice(prefix.length);
  if (!path || /[/\\?#\s]/u.test(path)) return null;
  try {
    const handle = decodeURIComponent(path);
    return !handle ||
      handle === "." ||
      handle === ".." ||
      /[/\\\p{Cc}]/u.test(handle)
      ? null
      : handle;
  } catch {
    return null;
  }
}

export function reconcileExports(exports, products, exclusionById) {
  const byId = new Map();
  const byHandle = new Map();
  function index(map, key, product) {
    if (!key) return;
    const matches = map.get(key) ?? new Set();
    matches.add(product);
    map.set(key, matches);
  }
  for (const product of products ?? []) {
    index(byHandle, product.handle, product);
    for (const variant of product.variants.nodes) {
      const digits = /^gid:\/\/shopify\/ProductVariant\/(\d{1,40})$/u.exec(
        variant.id,
      )?.[1];
      if (digits) index(byId, `shopify_${digits}`, product);
    }
  }
  return Object.fromEntries(
    ["recommendations", "discovered"].map((source) => {
      const input = exports[source] ?? {
        status: "unavailable",
        reason: "No export supplied.",
      };
      if (input.status !== "loaded") return [source, input];
      if (!products)
        return [
          source,
          {
            status: "unavailable",
            reason: "Storefront catalog not measured.",
            rowCount: input.rows.length,
          },
        ];

      const rows = {
        matched: [],
        unavailable: [],
        duplicate: [],
        unknown: [],
        unmatched: [],
        ambiguous: [],
        malformed: [],
      };
      const seenKeys = new Set();
      const seenProducts = new Set();
      for (const { row, id, url, malformed } of input.rows) {
        const handle = url ? canonicalHandle(url) : null;
        if (malformed || (id && !feedId.test(id)) || (url && !handle)) {
          rows.malformed.push({ row });
        } else if (!id && !handle) {
          rows.unknown.push({ row });
        } else {
          const key = JSON.stringify([id, handle]);
          const candidates = [
            id && byId.get(id),
            handle && byHandle.get(handle),
          ].filter(Boolean);
          const matches = new Set(candidates.flatMap((set) => [...set]));
          const product = matches.size === 1 ? [...matches][0] : null;
          const unresolved =
            (id && !byId.has(id)) || (handle && !byHandle.has(handle));
          const resolved = product && !unresolved;
          if (seenKeys.has(key) || (resolved && seenProducts.has(product))) {
            rows.duplicate.push(
              resolved ? { row, handle: product.handle || null } : { row },
            );
          } else if (matches.size > 1) {
            rows.ambiguous.push({ row });
          } else if (!resolved) {
            rows.unmatched.push({ row });
          } else {
            seenProducts.add(product);
            const entry = { row, handle: product.handle || null };
            const reason = exclusionById.get(product.id);
            if (reason) rows.unavailable.push({ ...entry, reason });
            else rows.matched.push(entry);
          }
          seenKeys.add(key);
        }
      }
      return [
        source,
        { status: "reconciled", rowCount: input.rows.length, rows },
      ];
    }),
  );
}
