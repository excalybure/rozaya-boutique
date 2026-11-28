import { mkdir, mkdtemp, readFile, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const API_VERSION = "2026-10";
const SEO_DESCRIPTION_TARGET = 160;
const REPORT_ROOT = "shopify-admin-reports";
const DRAFT_SOURCE = new URL("../docs/product-seo-drafts.md", import.meta.url);
const CATALOG_QUERY = `query CatalogAudit($after: String) {
  products(first: 100, after: $after, sortKey: ID) {
    nodes {
      id handle status updatedAt title description vendor productType tags
      seo { title description }
    }
    pageInfo { hasNextPage endCursor }
  }
}`;

async function requestJson(fetchImpl, endpoint, options, operation) {
  let response;
  try {
    response = await fetchImpl(endpoint, {
      ...options,
      method: "POST",
      redirect: "error",
      signal: AbortSignal.timeout(30_000),
    });
  } catch {
    throw new Error(
      `${operation} could not reach Shopify (network, timeout, or redirect).`,
    );
  }
  if (!response.ok) {
    throw new Error(`${operation} failed (HTTP ${response.status}).`);
  }
  let payload;
  try {
    payload = await response.json();
  } catch {
    throw new Error(`${operation} returned invalid JSON.`);
  }
  return { payload, headers: response.headers };
}

async function authenticateAdmin(env, fetchImpl) {
  const shopDomain = env.SHOPIFY_ADMIN_SHOP_DOMAIN?.trim().toLowerCase();
  const clientId = env.SHOPIFY_ADMIN_CLIENT_ID?.trim();
  const clientSecret = env.SHOPIFY_ADMIN_CLIENT_SECRET?.trim();
  if (!shopDomain || !clientId || !clientSecret) {
    throw new Error(
      "Set SHOPIFY_ADMIN_SHOP_DOMAIN, SHOPIFY_ADMIN_CLIENT_ID, and SHOPIFY_ADMIN_CLIENT_SECRET in the private tool environment.",
    );
  }
  if (!/^[a-z0-9][a-z0-9-]{0,62}\.myshopify\.com$/.test(shopDomain)) {
    throw new Error(
      "SHOPIFY_ADMIN_SHOP_DOMAIN must be the bare *.myshopify.com hostname.",
    );
  }

  const origin = `https://${shopDomain}`;
  const { payload: auth } = await requestJson(
    fetchImpl,
    `${origin}/admin/oauth/access_token`,
    {
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        grant_type: "client_credentials",
        client_id: clientId,
        client_secret: clientSecret,
      }),
    },
    "Admin token exchange",
  );
  if (typeof auth?.access_token !== "string" || !auth.access_token.trim()) {
    throw new Error("Admin token exchange did not return an access token.");
  }
  const scopes = String(auth.scope ?? "").split(/[,\s]+/);
  if (!scopes.includes("read_products") && !scopes.includes("write_products")) {
    throw new Error("The installed app did not grant product access.");
  }
  return { shopDomain, origin, token: auth.access_token };
}

export async function readAdminCatalog(env = process.env, fetchImpl = fetch) {
  const { shopDomain, origin, token } = await authenticateAdmin(env, fetchImpl);
  const products = [];
  const ids = new Set();
  const handles = new Set();
  const cursors = new Set();
  let after = null;
  for (;;) {
    const { payload, headers } = await requestJson(
      fetchImpl,
      `${origin}/admin/api/${API_VERSION}/graphql.json`,
      {
        headers: {
          "Content-Type": "application/json",
          "X-Shopify-Access-Token": token,
        },
        body: JSON.stringify({ query: CATALOG_QUERY, variables: { after } }),
      },
      "Admin product query",
    );
    const servedVersion = headers.get("x-shopify-api-version");
    if (servedVersion && servedVersion !== API_VERSION) {
      throw new Error(
        "Shopify served a different Admin API version. Update the audit tool before rerunning.",
      );
    }
    if (payload?.errors?.length) {
      const throttled = payload.errors.some(
        (error) => error.extensions?.code === "THROTTLED",
      );
      throw new Error(
        throttled
          ? "Shopify throttled the catalog audit. Wait and rerun it."
          : "Shopify rejected the Admin product query.",
      );
    }
    const connection = payload?.data?.products;
    const pageInfo = connection?.pageInfo;
    if (
      !Array.isArray(connection?.nodes) ||
      typeof pageInfo?.hasNextPage !== "boolean"
    ) {
      throw new Error("Shopify returned an incomplete Admin catalog page.");
    }
    for (const product of connection.nodes) {
      const seoDescription = product?.seo?.description;
      const validSeo =
        seoDescription === null || typeof seoDescription === "string";
      if (
        !product?.id ||
        !product.handle ||
        !product.status ||
        !validSeo ||
        typeof product.description !== "string"
      ) {
        throw new Error("Shopify returned an incomplete product record.");
      }
      if (ids.has(product.id) || handles.has(product.handle)) {
        throw new Error(
          "Shopify returned a duplicate product. Rerun the audit before reviewing changes.",
        );
      }
      ids.add(product.id);
      handles.add(product.handle);
      products.push(product);
    }
    if (!pageInfo.hasNextPage) {
      break;
    }
    const nextCursor = pageInfo.endCursor;
    if (
      !connection.nodes.length ||
      typeof nextCursor !== "string" ||
      !nextCursor ||
      cursors.has(nextCursor)
    ) {
      throw new Error("Admin catalog pagination did not advance.");
    }
    after = nextCursor;
    cursors.add(nextCursor);
  }

  return { shopDomain, apiVersion: API_VERSION, products };
}

export function parseSeoDrafts(markdown) {
  const drafts = new Map();
  for (const line of markdown.split(/\r?\n/)) {
    if (!line.startsWith("| [")) {
      continue;
    }
    const match = line.match(
      /^\| \[[^\]]+\]\(https:\/\/rozaya-boutique\.com\/product\/([a-z0-9-]+)\) +\| +([^|]+) \|\s*$/,
    );
    if (!match) {
      throw new Error("Invalid product row in docs/product-seo-drafts.md.");
    }
    const [, handle, text] = match;
    const description = text.trim();
    if (
      drafts.has(handle) ||
      !description ||
      [...description].length > SEO_DESCRIPTION_TARGET
    ) {
      throw new Error(
        `Duplicate handle, blank description, or SEO draft over ${SEO_DESCRIPTION_TARGET} characters: ${handle}.`,
      );
    }
    drafts.set(handle, description);
  }
  if (!drafts.size) {
    throw new Error("No product rows found in docs/product-seo-drafts.md.");
  }
  return drafts;
}

function normalizeDescription(text) {
  return (text ?? "").replace(/\s+/gu, " ").trim();
}

export function buildAuditReports(catalog, drafts, auditedAt) {
  const productsByHandle = new Map();
  const byStatus = {};
  const seoReview = { blank: [], overTarget: [], shorterBodyPrefix: [] };
  for (const product of catalog.products) {
    productsByHandle.set(product.handle, product);
    byStatus[product.status] = (byStatus[product.status] ?? 0) + 1;
    const seoDescription = normalizeDescription(product.seo.description);
    const body = normalizeDescription(product.description);
    const prefix = seoDescription.replace(/(?:\u2026|\.{3})$/u, "").trimEnd();
    if (!seoDescription) {
      seoReview.blank.push(product.handle);
    }
    if ([...seoDescription].length > SEO_DESCRIPTION_TARGET) {
      seoReview.overTarget.push(product.handle);
    }
    if (prefix && prefix.length < body.length && body.startsWith(prefix)) {
      seoReview.shorterBodyPrefix.push(product.handle);
    }
  }

  const entries = [];
  for (const [handle, proposedSeoDescription] of drafts) {
    const product = productsByHandle.get(handle);
    const currentSeoDescription = product?.seo.description ?? null;
    let review = "blank_in_admin";
    if (!product) {
      review = "not_found";
    } else if (normalizeDescription(currentSeoDescription)) {
      review = "already_has_description";
    } else if (product.status !== "ACTIVE") {
      review = "not_active";
    }
    entries.push({
      handle,
      productId: product?.id ?? null,
      title: product?.title ?? null,
      status: product?.status ?? null,
      updatedAt: product?.updatedAt ?? null,
      currentSeoDescription,
      proposedSeoDescription,
      review,
    });
  }

  return {
    catalog: {
      ...catalog,
      auditedAt,
      total: catalog.products.length,
      byStatus,
      seoReview,
    },
    preview: { shopDomain: catalog.shopDomain, auditedAt, entries },
  };
}

async function main(args) {
  if (args.length === 1 && args[0] === "--help") {
    console.log(
      "Usage: node --env-file=.env.shopify-admin.local scripts/shopify-catalog-audit.mjs",
    );
    return;
  }
  if (args.length) {
    throw new Error(
      "Unknown argument. This command is read-only; use --help for usage.",
    );
  }
  const drafts = parseSeoDrafts(await readFile(DRAFT_SOURCE, "utf8"));
  const catalog = await readAdminCatalog();
  const auditedAt = new Date().toISOString();
  const reports = buildAuditReports(catalog, drafts, auditedAt);
  await mkdir(REPORT_ROOT, { recursive: true, mode: 0o700 });
  const reportDir = await mkdtemp(join(REPORT_ROOT, "audit-"));
  for (const [name, report] of Object.entries(reports)) {
    await writeFile(
      join(reportDir, `${name}.json`),
      `${JSON.stringify(report, null, 2)}\n`,
      { flag: "wx", mode: 0o600 },
    );
  }
  const blanks = reports.preview.entries.filter(
    (entry) => entry.review === "blank_in_admin",
  ).length;
  console.log(
    `Read ${reports.catalog.total} products from ${catalog.shopDomain}; ${blanks}/${drafts.size} drafts match active products with blank Admin SEO descriptions.`,
  );
  console.log(`Reports: ${reportDir} (no Shopify products changed).`);
}

if (
  process.argv[1] &&
  fileURLToPath(import.meta.url) === resolve(process.argv[1])
) {
  main(process.argv.slice(2)).catch((error) => {
    console.error(`Catalog audit: ${error.message}`);
    process.exitCode = 1;
  });
}
