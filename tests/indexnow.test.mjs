import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { test } from "node:test";
import { selectMode, sync } from "../scripts/indexnow-actions.mjs";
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

test("only explicitly enabled schedules can submit", () => {
  const manual = { GITHUB_EVENT_NAME: "workflow_dispatch", ENABLED: "true" };
  const scheduled = { GITHUB_EVENT_NAME: "schedule" };
  assert.equal(selectMode({ ...manual, MODE: "preview" }), "preview");
  assert.equal(selectMode({ ...manual, MODE: "baseline" }), "baseline");
  assert.throws(() => selectMode({ ...manual, MODE: "send" }));
  assert.throws(() => selectMode(scheduled));
  assert.throws(() => selectMode({ ...scheduled, ENABLED: "false" }));
  assert.equal(selectMode({ ...scheduled, ENABLED: "true" }), "send");
});

test("fresh runners restore only committed state and retry failed batches", async (t) => {
  const cwd = await mkdtemp(new URL("./indexnow-", import.meta.url));
  t.after(() => rm(cwd, { recursive: true, force: true }));
  const git = (...args) =>
    execFileSync("git", args, { cwd, encoding: "utf8" }).trim();
  git("init", "--bare", "-q", "remote.git");
  const head = () => git("--git-dir=remote.git", "show-ref", "--heads");
  let day = "01";
  let status = 429;
  let posts = 0;
  let id = 0;
  const job = (mode) => {
    const runner = `runner-${++id}`;
    git("init", "-q", runner);
    git("-C", runner, "remote", "add", "origin", "../remote.git");
    return sync(mode, `${cwd}/${runner}`, async (url, options) => {
      if (url === `${origin}/sitemap.xml`)
        return new Response(sitemap(["a"], day));
      if (url === `${origin}/indexnow.txt`)
        return new Response(
          await readFile(new URL("../public/indexnow.txt", import.meta.url)),
        );
      assert.deepEqual(JSON.parse(options.body).urlList, [
        `${origin}/search/rings`,
      ]);
      posts++;
      return new Response(null, { status });
    });
  };
  await assert.rejects(job("send"), /Missing remote baseline/);
  assert.deepEqual(await job("preview"), { wouldBaseline: 2 });
  assert.deepEqual(await job("baseline"), { baseline: 2 });
  const initial = head();
  assert.match(initial, /^[a-f0-9]+ refs\/heads\/indexnow-state$/);
  await assert.rejects(job("baseline"), /already exists/);
  day = "02";
  assert.deepEqual(await job("preview"), {
    changed: [`${origin}/search/rings`],
    removed: [],
  });
  assert.equal(posts, 0);
  await assert.rejects(job("send"), /429/);
  assert.equal(head(), initial);
  status = 200;
  assert.deepEqual(await job("send"), { submitted: 1, status });
  const accepted = head();
  assert.notEqual(accepted, initial);
  assert.deepEqual(await job("send"), { submitted: 0 });
  assert.equal(head(), accepted);
  assert.equal(posts, 2);
});
