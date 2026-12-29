import assert from "node:assert/strict";
import { test } from "node:test";

let moduleId = 0;

async function setup(t, { allowed }) {
  const scripts = [];
  let reloads = 0;
  const previousWindow = globalThis.window;
  const previousDocument = globalThis.document;
  globalThis.window = { location: { reload: () => reloads++ } };
  globalThis.document = {
    createElement: () => ({}),
    getElementById: (id) => scripts.find((script) => script.id === id) ?? null,
    head: { appendChild: (script) => scripts.push(script) },
  };
  t.after(() => {
    globalThis.window = previousWindow;
    globalThis.document = previousDocument;
  });
  const state = { allowed };
  const analytics = await import(
    `../lib/privacy/google-analytics.ts?test=${++moduleId}`
  );
  return {
    ...analytics,
    state,
    scripts,
    privacy: { analyticsProcessingAllowed: () => state.allowed },
    reloads: () => reloads,
    commands: () => (window.dataLayer ?? []).map((entry) => [...entry]),
  };
}

const variant = {
  id: "gid://shopify/ProductVariant/123",
  title: "Default Title",
  availableForSale: true,
  selectedOptions: [],
  price: { amount: "40.50", currencyCode: "USD" },
};

test("events are dropped, not queued, until analytics is allowed", async (t) => {
  const ga = await setup(t, { allowed: false });
  ga.trackEvent("generate_lead", { lead_source: "footer" });
  assert.equal(ga.syncGoogleAnalytics(ga.privacy), false);
  ga.trackEvent("generate_lead", { lead_source: "footer" });
  assert.deepEqual(ga.commands(), []);
  assert.equal(ga.scripts.length, 0);

  ga.state.allowed = true;
  assert.equal(ga.syncGoogleAnalytics(ga.privacy), true);
  assert.equal(ga.syncGoogleAnalytics(ga.privacy), true);
  assert.equal(ga.scripts.length, 1);
  assert.deepEqual(
    ga.commands().map(([command]) => command),
    ["consent", "js", "config"],
  );
  assert.deepEqual(ga.commands()[0][2], {
    analytics_storage: "granted",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
});

test("withdrawing consent stops events and reloads without the tag", async (t) => {
  const ga = await setup(t, { allowed: true });
  ga.syncGoogleAnalytics(ga.privacy);
  ga.trackEvent("generate_lead", { lead_source: "footer" });
  assert.deepEqual(ga.commands().at(-1), [
    "event",
    "generate_lead",
    { lead_source: "footer" },
  ]);
  const sent = ga.commands().length;
  ga.state.allowed = false;
  ga.trackEvent("generate_lead", { lead_source: "footer" });
  assert.equal(ga.commands().length, sent);
  assert.equal(ga.syncGoogleAnalytics(ga.privacy), false);
  assert.equal(ga.reloads(), 1);
});

test("product events use Merchant Center IDs and omit placeholder variants", async (t) => {
  const { getProductEvent } = await setup(t, { allowed: true });
  assert.deepEqual(getProductEvent({ title: "Lapis necklace" }, variant), {
    currency: "USD",
    value: 40.5,
    items: [
      {
        item_id: "shopify_123",
        item_name: "Lapis necklace",
        price: 40.5,
        quantity: 1,
      },
    ],
  });
  const sized = getProductEvent(
    { title: "Ring" },
    { ...variant, title: "Size 7" },
  );
  assert.equal(sized.items[0].item_variant, "Size 7");
});

test("checkout events total the lines and report unit prices", async (t) => {
  const { getCheckoutEvent } = await setup(t, { allowed: true });
  const line = (id, amount, quantity) => ({
    id: "line",
    quantity,
    cost: { totalAmount: { amount, currencyCode: "USD" } },
    merchandise: {
      id: `gid://shopify/ProductVariant/${id}`,
      title: "Default Title",
      selectedOptions: [],
      product: { title: `Piece ${id}` },
    },
  });
  const event = getCheckoutEvent([line(1, "80.0", 2), line(2, "50.0", 1)]);
  assert.equal(event.value, 130);
  assert.deepEqual(
    event.items.map(({ item_id, price, quantity }) => [
      item_id,
      price,
      quantity,
    ]),
    [
      ["shopify_1", 40, 2],
      ["shopify_2", 50, 1],
    ],
  );
});
