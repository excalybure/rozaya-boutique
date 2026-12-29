import { test } from "node:test";
import assert from "node:assert/strict";
import { randomBytes, randomUUID } from "node:crypto";
import {
  mkdirSync,
  mkdtempSync,
  rmSync,
  readFileSync,
  writeFileSync,
} from "node:fs";
import { spawnSync } from "node:child_process";
import { resolve } from "node:path";
import { OfferStore } from "../lib/offers/store.ts";
import { handleOffer } from "../lib/offers/http.ts";
import { offerAmountCents } from "../lib/offers/amount.ts";
import { localCatalog, fixtures, parsePrice } from "../lib/offers/catalog.ts";
import { offerCatalogConfig, offerOrigin } from "../lib/offers/config.ts";

const origin = "http://localhost:3000";
const input = {
  variantId: fixtures[0].id,
  email: "Shopper@example.com",
  currency: "USD",
  amountCents: 18000,
};
const day = 86400000;
function setup(t) {
  mkdirSync(".offers-local", { recursive: true });
  const dir = mkdtempSync(".offers-local/test-");
  const key = randomBytes(32);
  let now = 1700000000000;
  const item = { ...fixtures[0] };
  const path = `${dir}/offers.sqlite`;
  const open = () =>
    new OfferStore(
      path,
      key,
      async () => ({ ...item }),
      () => now,
    );
  const config = { store: open(), origin, client: "loopback" };
  t.after(() => {
    config.store.close();
    rmSync(dir, { recursive: true, force: true });
  });
  const call = async (
    op = "submit",
    body = input,
    headers = {},
    method = "POST",
  ) => {
    const request = new Request(origin + "/api/offers", {
      method,
      headers: {
        origin,
        "content-type": "application/json",
        "idempotency-key": randomUUID(),
        ...headers,
      },
      body:
        method === "POST"
          ? typeof body === "string"
            ? body
            : JSON.stringify(body)
          : undefined,
    });
    const res = await handleOffer(request, op, config);
    return {
      httpStatus: res.status,
      status: res.status,
      ...(await res.json()),
    };
  };
  const submit = async (amountCents = 18000) => {
    const result = await call("submit", { ...input, amountCents });
    assert.equal(result.status, 202);
    return result.reference;
  };
  const counter = async (ref, n = 0, amount = 20000) => {
    await config.store.decide(ref, n, "counter", amount);
    config.store.deliver();
    return config.store.inbox(ref).at(-1).token;
  };
  return {
    dir,
    config,
    call,
    submit,
    counter,
    item,
    path,
    get store() {
      return config.store;
    },
    advance(ms) {
      now += ms;
    },
    restart() {
      config.store.close();
      config.store = open();
    },
  };
}

test("buyer amounts accept optional dollar signs and correctly grouped USD prices", () => {
  for (const input of ["180", "$180", "$ 180.00", "  $180.0  "])
    assert.equal(offerAmountCents(input), 18000);
  assert.equal(offerAmountCents("$185.29"), 18529);
  assert.equal(offerAmountCents("$1,250.50"), 125050);
  for (const input of [
    "$",
    "$$180",
    "1$80",
    "$-180",
    "$1,80",
    "$180.005",
    "1e2",
  ])
    assert.equal(offerAmountCents(input), null, input);
});

test("disabled and malformed requests fail closed; trusted origin, rate and bot checks", async (t) => {
  const x = setup(t);
  assert.equal((await handleOffer(new Request(origin), "submit")).status, 503);
  for (const body of [
    "{",
    "a".repeat(4097),
    null,
    [],
    { ...input, email: "bad@" },
    { ...input, variantId: "not a variant" },
    { ...input, currency: "EUR" },
    { ...input, checkoutUrl: "fake" },
    { ...input, floor: 1 },
    ...[0, -1, 1.2, 22500, 22501, Number.MAX_SAFE_INTEGER + 1].map(
      (amountCents) => ({ ...input, amountCents }),
    ),
  ])
    assert.equal((await x.call("submit", body)).status, 400);
  for (const [name, value, status] of [
    ["origin", "https://example.com", 403],
    ["idempotency-key", "", 400],
    ["content-type", "text/plain", 400],
  ])
    assert.equal(
      (await x.call("submit", input, { [name]: value })).status,
      status,
    );
  x.config.bot = { site: "test" };
  assert.equal((await x.call()).status, 503);
  x.config.bot = {
    site: "test",
    secret: "test",
    verify: async (v) => v === "ok",
  };
  assert.equal((await x.call()).status, 403);
  assert.equal(x.store.pending().length, 0);
  assert.equal(
    (await x.call("submit", { ...input, turnstileToken: "ok" })).status,
    202,
  );
  for (let n = 0; n < 60; n++)
    await x.call("submit", {}, { "x-forwarded-for": `10.0.0.${n}` });
  assert.equal((await x.call()).status, 429);
});

test("one durable record and two notifications on concurrent identical retries", async (t) => {
  const x = setup(t);
  const headers = { "idempotency-key": randomUUID() };
  const send = () => x.call("submit", input, headers);
  const [a, b] = await Promise.all([send(), send()]);
  assert.deepEqual(a, b);
  assert.deepEqual(Object.keys(a), ["httpStatus", "status", "reference"]);
  assert.equal(a.status, 202);
  x.restart();
  assert.equal(x.store.pending().length, 1);
  assert.deepEqual(await send(), a);
  assert.equal(
    (await x.call("submit", { ...input, amountCents: 19000 }, headers)).status,
    409,
  );
  assert.equal(x.store.inbox(a.reference).length, 2);
  assert.equal(x.store.inbox(a.reference)[0].to, "shopper@example.com");
  for (let i = 0; i < 4; i++) await x.submit(19500);
  assert.equal((await x.call()).status, 429);
  x.advance(day);
  assert.equal(x.store.pending(true).length, 5);
});

test("recording failure retries without losing or duplicating a notification", async (t) => {
  const x = setup(t);
  const ref = await x.store.submit(input, randomUUID(), async () => {});
  assert.equal(
    x.store.deliver((mail) => {
      if (mail.to === input.email) throw new Error("down");
    }),
    1,
  );
  x.restart();
  assert.equal(x.store.inbox(ref).length, 1);
  x.store.deliver();
  x.store.deliver();
  assert.equal(x.store.inbox(ref).length, 2);
});

test("mailbox outage cannot undo committed intake or buyer revisions", async (t) => {
  const x = setup(t);
  const failDelivery = () => {
    throw new Error("Mailbox busy");
  };
  t.mock.method(console, "warn", () => {});
  x.store.deliver = failDelivery;
  const ref = await x.submit();
  x.restart();
  assert.equal(x.store.inbox(ref).length, 0);
  const token = await x.counter(ref);
  x.store.deliver = failDelivery;
  const revised = await x.call("raise", { token, amountCents: 18500 });
  assert.equal(revised.httpStatus, 200);
  assert.equal(revised.status, "pending");
  x.restart();
  assert.equal(x.store.inbox(ref).length, 3);
  x.store.deliver();
  assert.equal(x.store.inbox(ref).length, 5);
  assert.equal((await x.store.inspect(ref)).amount, 18500);
});

test("three manual counteroffers, old links and stale decisions blocked, single local checkout", async (t) => {
  const x = setup(t);
  const ref = await x.submit();
  await assert.rejects(x.store.decide(ref, 0, "accept"));
  await assert.rejects(x.store.decide(ref, 0, "counter", 18999));
  assert.equal(x.store.inbox(ref).length, 2);
  let token;
  for (const [round, cents] of [20000, 19800, 19600].entries()) {
    token = await x.counter(ref, round, cents);
    assert.equal(readFileSync(x.path).includes(token), false);
    x.restart();
    const view = await x.call("view", { token });
    assert.equal(view.canRaise, round < 2);
    assert.equal(view.counters, round + 1);
    assert.equal(view.quoteCents, cents);
    assert.equal(view.checkoutStarted, false);
    assert.equal(
      (await x.call("raise", { token, amountCents: cents })).status,
      409,
    );
    const revised = await x.call("raise", {
      token,
      amountCents: 18500 + round * 500,
    });
    if (round < 2) {
      assert.equal(revised.status, "pending");
      assert.equal((await x.call("redeem", { token })).status, 409);
      await assert.rejects(x.store.decide(ref, round, "decline"));
      await assert.rejects(x.counter(ref, round + 1, cents));
    } else assert.equal(revised.status, 409);
  }
  assert.equal((await x.call("redeem", { token: "A".repeat(43) })).status, 409);
  assert.equal((await x.call("redeem", {}, {}, "GET")).status, 403);
  await assert.rejects(x.store.simulateSale(ref, false));
  const a = await x.call("redeem", { token });
  assert.match(a.checkoutUrl, /^\/offers\/checkout#/);
  x.restart();
  assert.deepEqual(await x.call("redeem", { token }), a);
  assert.equal(
    (await x.store.inspect(ref)).history.filter((h) => h.action === "checkout")
      .length,
    1,
  );
  await x.store.simulateSale(ref, false);
  assert.equal((await x.store.inspect(ref)).status, "paid");
  assert.equal((await x.call("view", { token })).httpStatus, 200);
  assert.equal((await x.call("redeem", { token })).httpStatus, 409);
  assert.equal(
    (await x.call("raise", { token, amountCents: 19100 })).httpStatus,
    409,
  );
  assert.equal((await x.call()).status, 409);
});

test("manual acceptance, decline, exclusive quote and exact expiry even after checkout", async (t) => {
  const x = setup(t);
  const a = await x.submit(19500),
    b = await x.submit(20000);
  const actions = await Promise.allSettled(
    [a, b].map((ref) => x.store.decide(ref, 0, "accept")),
  );
  assert.equal(actions.filter((r) => r.status === "fulfilled").length, 1);
  x.store.deliver();
  const winner = actions[0].status === "fulfilled" ? a : b;
  const other = winner === a ? b : a;
  await assert.rejects(x.store.decide(winner, 0, "decline"));
  const { token } = x.store.inbox(winner).at(-1);
  x.advance(day - 1);
  assert.equal((await x.call("view", { token })).canRaise, false);
  assert.ok((await x.call("redeem", { token })).checkoutUrl);
  x.advance(1);
  x.restart();
  assert.equal((await x.call("redeem", { token })).status, "expired");
  await assert.rejects(x.store.simulateSale(winner, false));
  await x.store.decide(other, 0, "decline");
  x.store.deliver();
  assert.equal((await x.store.inspect(other)).status, "declined");
  assert.equal(x.store.inbox(other).at(-1).token, undefined);
});

test("full-price sale invalidates issued checkout and pending competitors", async (t) => {
  const x = setup(t);
  const ref = await x.submit(),
    other = await x.submit();
  const token = await x.counter(ref);
  await x.call("redeem", { token });
  assert.equal(
    (await x.call("raise", { token, amountCents: 18500 })).httpStatus,
    409,
  );
  await x.store.simulateSale(other, true);
  assert.equal((await x.call("redeem", { token })).status, "unavailable");
  assert.equal(
    (await x.store.inspect(ref)).history.at(-1).action,
    "unavailable",
  );
  assert.equal(x.store.pending().length, 0);
  await assert.rejects(x.store.simulateSale(ref, false));
});

test("all available USD variants enter review; current minimum and catalog are rechecked", async (t) => {
  const x = setup(t);
  for (const change of [
    { available: false },
    { currency: "CAD" },
    { id: "different" },
  ]) {
    Object.assign(x.item, fixtures[0], change);
    assert.equal((await x.call()).status, 409);
  }
  Object.assign(x.item, fixtures[0], {
    floor: undefined,
    id: "gid://shopify/ProductVariant/98765",
  });
  const result = await x.call("submit", { ...input, variantId: x.item.id });
  assert.equal(result.status, 202);
  const ref = result.reference;
  await assert.rejects(x.counter(ref));
  x.item.floor = 19000;
  x.item.price++;
  await assert.rejects(x.counter(ref));
  x.item.price--;
  const token = await x.counter(ref);
  x.item.floor = 20001;
  assert.equal((await x.call("redeem", { token })).status, "unavailable");
});

test("local offers accept regular products alongside offline fixtures without sharing tokens", async (t) => {
  const x = setup(t);
  t.mock.property(process, "env", {
    SHOPIFY_STORE_DOMAIN: "https://example.myshopify.com/",
    SHOPIFY_STOREFRONT_ACCESS_TOKEN: "not-for-offers",
  });
  const variantId = "gid://shopify/ProductVariant/99999";
  writeFileSync(`${x.dir}/fixtures.json`, JSON.stringify(fixtures));
  writeFileSync(`${x.dir}/floors.json`, "{}");
  const node = {
    id: variantId,
    title: "Default Title",
    product: { title: "Cuff" },
    price: { amount: "240.00", currencyCode: "USD" },
    availableForSale: true,
    currentlyNotInStock: false,
  };
  let reads = 0;
  const catalog = localCatalog(
    x.dir,
    offerCatalogConfig(),
    async (url, init) => {
      reads++;
      assert.equal(new URL(url).hostname, "example.myshopify.com");
      assert.deepEqual(init.headers, { "content-type": "application/json" });
      assert.deepEqual(JSON.parse(init.body).variables, { id: variantId });
      assert.equal(init.cache, "no-store");
      return Response.json({ data: { node } });
    },
  );
  assert.deepEqual(await catalog(input.variantId), fixtures[0]);
  assert.equal(reads, 0);
  x.store.close();
  x.config.store = new OfferStore(x.path, randomBytes(32), catalog);
  const result = await x.call("submit", { ...input, variantId });
  assert.equal(result.httpStatus, 202);
  const ref = result.reference;
  assert.equal((await x.store.inspect(ref)).title, "Cuff");
  await assert.rejects(x.counter(ref));
  writeFileSync(`${x.dir}/floors.json`, JSON.stringify({ [variantId]: 19000 }));
  const token = await x.counter(ref);
  node.currentlyNotInStock = true;
  assert.equal((await x.call("redeem", { token })).status, "unavailable");
  assert.equal(
    (await x.call("submit", { ...input, variantId })).httpStatus,
    409,
  );
  process.env.OFFERS_TEST_SHOP = "test.myshopify.com";
  assert.throws(() => localCatalog(x.dir, offerCatalogConfig()));
});

test("no-store Shopify read mock checks exact cents, variant, currency and fresh stock", async (t) => {
  const x = setup(t);
  writeFileSync(`${x.dir}/floors.json`, "{}");
  const node = {
    id: input.variantId,
    title: "Sample",
    product: { title: "Ring" },
    price: { amount: "225.0100", currencyCode: "USD" },
    availableForSale: true,
    currentlyNotInStock: false,
  };
  const catalog = localCatalog(
    x.dir,
    { shop: "example.myshopify.com", access: "test" },
    async (url, init) => {
      assert.equal(init.headers["X-Shopify-Storefront-Access-Token"], "test");
      assert.equal(init.cache, "no-store");
      assert.equal(JSON.parse(init.body).variables.id, node.id);
      return Response.json({ data: { node } });
    },
  );
  assert.equal((await catalog(node.id)).price, 22501);
  assert.equal((await catalog(node.id)).title, "Ring · Sample");
  node.title = "Default Title";
  assert.equal((await catalog(node.id)).title, "Ring");
  node.currentlyNotInStock = true;
  assert.equal((await catalog(node.id)).available, false);
  assert.equal(parsePrice("19.001"), 0);
});

test("CLI persists decisions across invocations; local gate cannot enable production", async (t) => {
  const x = setup(t);
  const cli = (...args) =>
    spawnSync(process.execPath, [resolve("scripts/offers.mjs"), ...args], {
      cwd: x.dir,
      encoding: "utf8",
      env: {
        ...process.env,
        OFFERS_LOCAL_ORIGIN: origin,
        OFFERS_TEST_SHOP: "",
        OFFERS_TEST_STOREFRONT_TOKEN: "",
        VERCEL: "",
        NODE_ENV: "test",
      },
    });
  assert.equal(cli("init").status, 0);
  const dir = `${x.dir}/.offers-local`;
  const store = new OfferStore(
    `${dir}/offers.sqlite`,
    readFileSync(`${dir}/recorder.key`),
    localCatalog(dir),
  );
  try {
    const ref = await store.submit(input, randomUUID(), async () => {});
    assert.match(cli("list").stdout, new RegExp(ref));
    assert.equal(cli("accept", ref, "0").status, 1);
    assert.equal(cli("counter", ref, "0", "20000").status, 0);
    const token = store.inbox(ref).at(-1).token;
    assert.ok(token);
    assert.ok(!cli("inspect", ref).stdout.includes(token));
    assert.ok((await store.respond(token, "redeem")).checkoutUrl);
  } finally {
    store.close();
  }
  t.mock.property(process, "env", {
    ...process.env,
    OFFERS_LOCAL_ORIGIN: origin,
    NODE_ENV: "test",
    VERCEL: "",
  });
  assert.equal(offerOrigin(), origin);
  process.env.OFFERS_LOCAL_ORIGIN = "http://127.0.0.1:3000";
  assert.equal(offerOrigin(), null);
  process.env.OFFERS_LOCAL_ORIGIN = origin;
  process.env.NODE_ENV = "production";
  assert.equal(offerOrigin(), null);
});
