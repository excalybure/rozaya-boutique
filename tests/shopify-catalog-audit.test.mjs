import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import {
  buildAuditReports,
  parseSeoDrafts,
  readAdminCatalog,
} from "../scripts/shopify-catalog-audit.mjs";

const ENV = {
  SHOPIFY_ADMIN_SHOP_DOMAIN: "test-shop.myshopify.com",
  SHOPIFY_ADMIN_CLIENT_ID: "fake-id",
  SHOPIFY_ADMIN_CLIENT_SECRET: "fake-secret",
};
const TOKEN = { access_token: "fake-token", scope: "write_products" };

function product(
  handle,
  status,
  seoDescription,
  description = "Full listing copy.",
) {
  return {
    id: `gid://shopify/Product/${handle}`,
    title: handle,
    handle,
    status,
    description,
    updatedAt: "2026-11-28T00:00:00Z",
    seo: { title: null, description: seoDescription },
  };
}

function page(nodes, endCursor = null) {
  return {
    data: {
      products: {
        nodes,
        pageInfo: { hasNextPage: endCursor !== null, endCursor },
      },
    },
  };
}

test("the Admin client exchanges credentials once and reads each page with a fixed query", async () => {
  const active = product("ring", "ACTIVE", null);
  const archived = product("cuff", "ARCHIVED", "Short cuff description.");
  const requests = [];
  const replies = [TOKEN, page([active], "page-2"), page([archived])];
  const catalog = await readAdminCatalog(ENV, async (url, config) => {
    requests.push({ url: new URL(url), ...config });
    return Response.json(replies.shift());
  });
  assert.equal(requests.length, 3);
  assert.ok(
    requests.every(
      ({ url, method, redirect }) =>
        url.origin === "https://test-shop.myshopify.com" &&
        method === "POST" &&
        redirect === "error",
    ),
  );
  const [exchange, ...reads] = requests;
  assert.equal(exchange.url.pathname, "/admin/oauth/access_token");
  assert.deepEqual(Object.fromEntries(exchange.body), {
    grant_type: "client_credentials",
    client_id: ENV.SHOPIFY_ADMIN_CLIENT_ID,
    client_secret: ENV.SHOPIFY_ADMIN_CLIENT_SECRET,
  });
  assert.deepEqual(
    reads.map(({ body }) => JSON.parse(body).variables.after),
    [null, "page-2"],
  );
  for (const request of reads) {
    assert.match(
      request.url.pathname,
      /^\/admin\/api\/\d{4}-\d{2}\/graphql\.json$/,
    );
    assert.equal(request.headers["X-Shopify-Access-Token"], TOKEN.access_token);
    const { query } = JSON.parse(request.body);
    assert.match(query, /^query CatalogAudit/);
    assert.doesNotMatch(query, /\bmutation\b/);
  }
  assert.deepEqual(catalog.products, [active, archived]);
  assert.doesNotMatch(JSON.stringify(catalog), /fake-(?:id|secret|token)/);
});

test("missing credentials and invalid store hosts stop before network requests", async () => {
  let requests = 0;
  const fakeFetch = async () => {
    requests++;
  };
  await assert.rejects(
    readAdminCatalog({}, fakeFetch),
    /Set SHOPIFY_ADMIN_SHOP_DOMAIN/,
  );
  for (const host of [
    "example.com",
    "test.myshopify.com.example.com",
    "test.myshopify.com/extra",
    "https://test.myshopify.com",
  ]) {
    await assert.rejects(
      readAdminCatalog({ ...ENV, SHOPIFY_ADMIN_SHOP_DOMAIN: host }, fakeFetch),
      /bare \*\.myshopify\.com hostname/,
    );
  }
  assert.equal(requests, 0);
});

test("missing product scopes and incomplete or invalid catalog pages fail closed", async () => {
  const cases = [
    [[{ ...TOKEN, scope: "read_orders" }], /did not grant product access/],
    [
      [
        TOKEN,
        {
          errors: [
            { message: "fake-secret", extensions: { code: "THROTTLED" } },
          ],
        },
      ],
      /throttled/,
    ],
    [[TOKEN, { data: {} }], /incomplete Admin catalog page/],
    [
      [TOKEN, page([{ ...product("ring", "ACTIVE", null), seo: {} }])],
      /incomplete product record/,
    ],
    [
      [
        TOKEN,
        page([product("ring", "ACTIVE", null)], "again"),
        page([product("cuff", "DRAFT", null)], "again"),
      ],
      /pagination did not advance/,
    ],
    [
      [
        TOKEN,
        page([product("ring", "ACTIVE", null)], "next"),
        page([product("ring", "ACTIVE", null)]),
      ],
      /duplicate product/,
    ],
  ];
  for (const [replies, expected] of cases) {
    await assert.rejects(
      readAdminCatalog(ENV, async () => Response.json(replies.shift())),
      (error) => {
        assert.match(error.message, expected);
        assert.doesNotMatch(error.message, /fake-(?:id|secret|token)/);
        return true;
      },
    );
  }
});

test("the preview flags nonblank, missing, and nonactive products without editing them", () => {
  const catalog = {
    shopDomain: ENV.SHOPIFY_ADMIN_SHOP_DOMAIN,
    products: [
      product("ring", "ACTIVE", " \t"),
      product(
        "cuff",
        "ACTIVE",
        "Silver cuff…",
        "Silver cuff with blue stones.",
      ),
      product("pendant", "DRAFT", null),
      product("retired", "ARCHIVED", "a".repeat(161)),
    ],
  };
  const drafts = new Map([
    ["ring", "Gold ring."],
    ["cuff", "Silver cuff."],
    ["pendant", "Gold pendant."],
    ["missing", "Silver pendant."],
  ]);
  const reports = buildAuditReports(catalog, drafts, "test-time");
  assert.equal(reports.catalog.total, 4);
  assert.deepEqual(reports.catalog.byStatus, {
    ACTIVE: 2,
    DRAFT: 1,
    ARCHIVED: 1,
  });
  assert.deepEqual(reports.catalog.seoReview, {
    blank: ["ring", "pendant"],
    overTarget: ["retired"],
    shorterBodyPrefix: ["cuff"],
  });
  assert.deepEqual(
    reports.preview.entries.map(({ handle, review }) => [handle, review]),
    [
      ["ring", "blank_in_admin"],
      ["cuff", "already_has_description"],
      ["pendant", "not_active"],
      ["missing", "not_found"],
    ],
  );
  assert.equal(
    reports.preview.entries[1].currentSeoDescription,
    "Silver cuff…",
  );
  assert.equal(
    reports.preview.entries[1].proposedSeoDescription,
    "Silver cuff.",
  );
  assert.equal(catalog.products[1].seo.description, "Silver cuff…");
  assert.equal(reports.preview.entries[3].productId, null);
});

test("the checked-in SEO draft sheet is readable and malformed rows do not pass", async () => {
  const markdown = await readFile(
    new URL("../docs/product-seo-drafts.md", import.meta.url),
    "utf8",
  );
  const drafts = parseSeoDrafts(markdown);
  assert.ok(drafts.size > 0);
  assert.ok(
    drafts.has(
      "swarovski-nirvana-ring-red-faceted-crystal-size-58-us-7-75-vintage-swan-logo",
    ),
  );
  const row =
    "| [Ring](https://rozaya-boutique.com/product/ring) | Draft description. |";
  assert.throws(() => parseSeoDrafts(`${row}\n${row}`), /Duplicate handle/);
  assert.throws(
    () => parseSeoDrafts(row.replace("Draft description.", "a".repeat(161))),
    /over 160/,
  );
  assert.throws(
    () => parseSeoDrafts(row.replace("rozaya-boutique.com", "example.com")),
    /Invalid product row/,
  );
});
