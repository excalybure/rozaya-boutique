import assert from "node:assert/strict";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { test } from "node:test";
import { catalog, run } from "../scripts/indexnow.mjs";
import { CANONICAL_ORIGIN as origin } from "../lib/seo.ts";

function sitemap(products, day) {
  const entries = [
    "/",
    "/about",
    "/search",
    "/search/rings",
    ...products.map((p) => `/product/${p}`),
  ];
  return `<urlset>${entries.map((path) => `<url><loc>${origin}${path}</loc><lastmod>2026-12-${path.startsWith("/product/") ? "01" : day}</lastmod></url>`).join("")}</urlset>`;
}

test("reject partial or noncanonical snapshots", () => {
  assert.throws(() => catalog(sitemap([], "01")), /Missing product/);
  assert.throws(() => catalog(sitemap(["a", "a"], "01")), /Duplicate/);
  assert.throws(
    () => catalog(sitemap(["a"], "01").replace(origin, "https://example.com")),
    /Invalid/,
  );
  assert.throws(() => catalog(sitemap(["a"], "01").slice(0, -7)));
});

test("baseline, preview, ownership validation, failed retry and accepted batch", async (t) => {
  const path = await mkdtemp(new URL("./indexnow-", import.meta.url));
  t.after(() => rm(path, { recursive: true, force: true }));
  const { pathToFileURL } = await import("node:url");
  const dir = pathToFileURL(path + "/");
  let xml = sitemap(["a", "b"], "01");
  let proof = "wrong";
  let status = 429;
  const batches = [];
  const job = (mode) =>
    run(mode, dir, async (url, options) => {
      if (url === `${origin}/sitemap.xml`) return new Response(xml);
      if (url === `${origin}/indexnow.txt`) return new Response(proof);
      assert.equal(url, "https://api.indexnow.org/indexnow");
      assert.equal(options.method, "POST");
      const body = JSON.parse(options.body);
      assert.equal(body.keyLocation, `${origin}/indexnow.txt`);
      assert.equal(body.host, new URL(origin).host);
      batches.push(body.urlList);
      return new Response(null, { status });
    });
  assert.deepEqual(await job("preview"), { wouldBaseline: 3 });
  await assert.rejects(job("send"), { code: "ENOENT" });
  await job("baseline");
  await assert.rejects(job("baseline"), { code: "EEXIST" });
  xml = sitemap(["a", "c"], "02");
  const changed = [`${origin}/search/rings`, `${origin}/product/c`];
  const removed = [`${origin}/product/b`];
  assert.deepEqual(await job("preview"), { changed, removed });
  await assert.rejects(job("send"), /ownership/);
  assert.equal(batches.length, 0);
  proof = await readFile(
    new URL("../public/indexnow.txt", import.meta.url),
    "utf8",
  );
  await assert.rejects(job("send"), /429/);
  status = 202;
  assert.deepEqual(await job("send"), { submitted: 3, status });
  assert.deepEqual(await job("send"), { submitted: 0 });
  assert.deepEqual(batches, [
    [...changed, ...removed],
    [...changed, ...removed],
  ]);
  xml = sitemap(["d"], "03");
  await assert.rejects(job("send"), /churn/);
});
