// Opt-in tests for a running Next.js app, with Playwright installed externally.
// Google's tag, Shopify's consent banner and signups are stubbed, and checkout
// is never opened. Adding to the cart creates an unpaid Shopify cart.
import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import { pathToFileURL } from "node:url";

const modulePath = process.env.ANALYTICS_PLAYWRIGHT_MODULE;
const baseUrl = process.env.ANALYTICS_TEST_BASE_URL ?? "http://localhost:3015";
const local = ["localhost", "127.0.0.1"].includes(new URL(baseUrl).hostname);
let browser;

before(async () => {
  if (!modulePath) return;
  assert.ok(local, "Run against a local app, not a live storefront.");
  const { chromium } = await import(pathToFileURL(modulePath).href);
  browser = await chromium.launch({
    headless: true,
    executablePath: process.env.ANALYTICS_BROWSER_EXECUTABLE || undefined,
  });
});
after(async () => {
  await browser?.close();
});

const bannerStub = `
  Object.assign(window.Shopify.customerPrivacy, {
    consentStatus: "loaded",
    setTrackingConsent() {},
    analyticsProcessingAllowed: () => window.analyticsAllowed,
  });
  window.privacyBanner = { loadBanner() {}, showPreferences() {} };
`;

async function open(t, allowed) {
  const context = await browser.newContext();
  t.after(() => context.close());
  const commands = [];
  const checkouts = [];
  await context.exposeBinding("recordCommand", (_source, command) => {
    commands.push(command);
  });
  await context.addInitScript((allowed) => {
    window.analyticsAllowed = allowed;
    window.dataLayer = {
      push: (command) => window.recordCommand(Array.from(command)),
    };
  }, allowed);
  await context.route(
    (url) => url.origin !== new URL(baseUrl).origin,
    (route) => {
      const request = route.request();
      if (request.url().includes("storefront-banner.js")) {
        return route.fulfill({
          contentType: "text/javascript",
          body: bannerStub,
        });
      }
      if (request.isNavigationRequest()) checkouts.push(request.url());
      return route.abort();
    },
  );
  await context.route("**/api/subscribe", (route) =>
    route.fulfill({ json: { ok: true } }),
  );
  const page = await context.newPage();
  const events = (name) =>
    commands.filter(
      ([command, event]) => command === "event" && event === name,
    );
  return { page, commands, events, checkouts };
}

async function until(check, message) {
  for (let attempt = 0; attempt < 100; attempt++) {
    if (check()) return;
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
  assert.fail(message);
}

async function inStockPath() {
  const feed = await (
    await fetch(new URL("/feeds/google.xml", baseUrl))
  ).text();
  const item = feed
    .split("<item>")
    .find((item) => /<g:availability>in[_ ]stock</.test(item));
  assert.ok(item, "The feed needs an in-stock product.");
  return {
    path: new URL(item.match(/<g:link>([^<]+)</)[1]).pathname,
    id: item.match(/<g:id>([^<]+)</)[1],
    price: Number.parseFloat(item.match(/<g:price>([^<]+)</)[1]),
  };
}

test(
  "a shopper's view, cart add, checkout and signup are each reported once",
  { skip: !modulePath },
  async (t) => {
    const product = await inStockPath();
    const { page, events, checkouts } = await open(t, true);
    await page.goto(new URL(product.path, baseUrl).href);
    await until(() => events("view_item").length, "No view_item event");
    const view = events("view_item")[0][2];
    assert.equal(view.items[0].item_id, product.id);
    assert.equal(view.value, product.price);

    await page
      .locator('form[aria-label$="signup"] input[type="email"]')
      .last()
      .fill("shopper@example.com");
    await page
      .locator('form[aria-label$="signup"] button[type="submit"]')
      .last()
      .click();
    await until(() => events("generate_lead").length, "No generate_lead event");
    assert.deepEqual(events("generate_lead")[0][2], { lead_source: "footer" });

    await page
      .getByRole("button", { name: "Add to cart", exact: true })
      .click();
    await until(() => events("add_to_cart").length, "No add_to_cart event");
    assert.deepEqual(events("add_to_cart")[0][2], view);

    await page.getByRole("button", { name: "Proceed to Checkout" }).click();
    await until(() => checkouts.length, "Checkout did not open");
    assert.deepEqual(events("begin_checkout")[0][2], view);
    for (const name of [
      "view_item",
      "generate_lead",
      "add_to_cart",
      "begin_checkout",
    ]) {
      assert.equal(events(name).length, 1, name);
    }
  },
);

test(
  "nothing is reported before consent, then the open product is",
  { skip: !modulePath },
  async (t) => {
    const product = await inStockPath();
    const { page, commands, events } = await open(t, false);
    await page.goto(new URL(product.path, baseUrl).href);
    await page.waitForFunction(() => window.privacyBanner);
    await page
      .getByRole("button", { name: "Add to cart", exact: true })
      .click();
    await page.getByRole("button", { name: "Proceed to Checkout" }).waitFor();
    await page.waitForTimeout(2000);
    assert.deepEqual(commands, []);

    await page.evaluate(() => {
      window.analyticsAllowed = true;
      document.dispatchEvent(new Event("visitorConsentCollected"));
    });
    await until(() => events("view_item").length, "No view_item after consent");
    assert.equal(events("view_item").length, 1);
    assert.equal(events("add_to_cart").length, 0);
  },
);
