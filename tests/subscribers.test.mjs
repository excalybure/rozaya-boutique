import assert from "node:assert/strict";
import { test } from "node:test";
import { COLLECTOR_OFFER } from "../lib/subscribers/offer.ts";
import {
  clearSubscriberTokenCache,
  handleSubscribeRequest,
  normalizeEmail,
  resetSubscribeRateLimit,
  SHOPIFY_SUBSCRIBERS_API_VERSION,
} from "../lib/subscribers/service.ts";

const endpoint = "https://rozaya-boutique.com/api/subscribe";
const baseConfig = {
  shopDomain: "rozaya-test.myshopify.com",
  clientId: "sub-client-id",
  clientSecret: "sub-client-secret",
  turnstileSecretKey: null,
};

function makeRequest(body, headers = {}) {
  return new Request(endpoint, {
    method: "POST",
    headers: {
      origin: "https://rozaya-boutique.com",
      "content-type": "application/json",
      "x-vercel-forwarded-for": "203.0.113.42",
      ...headers,
    },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
}

function jsonResponse(payload, status = 200) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: { "content-type": "application/json" },
  });
}

function resetState(t) {
  clearSubscriberTokenCache();
  resetSubscribeRateLimit();
  t.after(() => {
    clearSubscriberTokenCache();
    resetSubscribeRateLimit();
  });
}

test("normalizeEmail trims, lowercases, and rejects invalid addresses", () => {
  assert.equal(
    normalizeEmail("  Collector.One+tag@Example.COM "),
    "collector.one+tag@example.com",
  );
  for (const invalid of [
    "",
    "   ",
    "not-an-email",
    "a@localhost",
    "a b@example.com",
    "a@@example.com",
    `${"a".repeat(65)}@example.com`,
    null,
    123,
  ]) {
    assert.equal(normalizeEmail(invalid), null);
  }
});

test("creates a new Shopify customer with marketing consent and allowlisted source tag", async (t) => {
  resetState(t);
  const calls = [];
  const fetchImpl = async (url, options) => {
    calls.push({ url, options });
    if (url.endsWith("/admin/oauth/access_token")) {
      return jsonResponse({
        access_token: "tok-123",
        scope: "read_customers,write_customers",
        expires_in: 3600,
      });
    }
    assert.equal(
      url,
      `https://rozaya-test.myshopify.com/admin/api/${SHOPIFY_SUBSCRIBERS_API_VERSION}/graphql.json`,
    );
    assert.equal(options.headers["X-Shopify-Access-Token"], "tok-123");
    const parsed = JSON.parse(options.body);
    if (parsed.query.includes("customerByIdentifier")) {
      assert.deepEqual(parsed.variables, { email: "buyer@example.com" });
      return jsonResponse({ data: { customerByIdentifier: null } });
    }
    if (parsed.query.includes("customerCreate")) {
      assert.equal(parsed.variables.input.email, "buyer@example.com");
      assert.deepEqual(parsed.variables.input.tags, [
        "collector-list",
        "source:sold-product",
      ]);
      assert.equal(
        parsed.variables.input.emailMarketingConsent.marketingState,
        "SUBSCRIBED",
      );
      assert.equal(
        parsed.variables.input.emailMarketingConsent.marketingOptInLevel,
        "SINGLE_OPT_IN",
      );
      return jsonResponse({
        data: {
          customerCreate: {
            customer: { id: "gid://shopify/Customer/1" },
            userErrors: [],
          },
        },
      });
    }
    assert.fail(`Unexpected query: ${parsed.query}`);
  };

  const res = await handleSubscribeRequest(
    makeRequest({ email: "Buyer@Example.com", source: "sold-product" }),
    baseConfig,
    {
      fetchImpl,
      nowMs: () => 1_700_000_000_000,
      successMessage: COLLECTOR_OFFER.successMessage,
    },
  );
  assert.equal(res.status, 200);
  assert.equal(res.headers.get("cache-control"), "no-store");
  assert.deepEqual(await res.json(), {
    ok: true,
    message: COLLECTOR_OFFER.successMessage,
  });
  assert.equal(calls.length, 3);

  // A second request within token TTL reuses the cached Admin token and ignores unknown source tags.
  const res2 = await handleSubscribeRequest(
    makeRequest({ email: "second@example.com", source: "injected:tag" }),
    baseConfig,
    {
      fetchImpl: async (url, options) => {
        if (url.endsWith("/admin/oauth/access_token")) {
          assert.fail("Expected cached token to be reused");
        }
        const parsed = JSON.parse(options.body);
        if (parsed.query.includes("customerByIdentifier")) {
          return jsonResponse({ data: { customerByIdentifier: null } });
        }
        assert.deepEqual(parsed.variables.input.tags, ["collector-list"]);
        return jsonResponse({
          data: {
            customerCreate: {
              customer: { id: "gid://shopify/Customer/2" },
              userErrors: [],
            },
          },
        });
      },
      nowMs: () => 1_700_000_030_000,
    },
  );
  assert.equal(res2.status, 200);
});

test("updates existing unsubscribed customer and preserves neutral response for already-subscribed and redacted accounts", async (t) => {
  resetState(t);
  const ops = [];
  const fetchImpl = async (url, options) => {
    if (url.endsWith("/admin/oauth/access_token")) {
      return jsonResponse({
        access_token: "tok-existing",
        scope: "read_customers,write_customers",
        expires_in: 3600,
      });
    }
    const parsed = JSON.parse(options.body);
    if (parsed.query.includes("customerByIdentifier")) {
      if (parsed.variables.email === "unsub@example.com") {
        return jsonResponse({
          data: {
            customerByIdentifier: {
              id: "gid://shopify/Customer/10",
              tags: ["vip"],
              defaultEmailAddress: {
                emailAddress: "unsub@example.com",
                marketingState: "UNSUBSCRIBED",
              },
            },
          },
        });
      }
      if (parsed.variables.email === "sub@example.com") {
        return jsonResponse({
          data: {
            customerByIdentifier: {
              id: "gid://shopify/Customer/11",
              tags: ["collector-list", "source:footer"],
              defaultEmailAddress: {
                emailAddress: "sub@example.com",
                marketingState: "SUBSCRIBED",
              },
            },
          },
        });
      }
      return jsonResponse({
        data: {
          customerByIdentifier: {
            id: "gid://shopify/Customer/12",
            tags: [],
            defaultEmailAddress: {
              emailAddress: "redacted@example.com",
              marketingState: "REDACTED",
            },
          },
        },
      });
    }
    if (parsed.query.includes("customerEmailMarketingConsentUpdate")) {
      ops.push({ type: "consent", variables: parsed.variables });
      return jsonResponse({
        data: {
          customerEmailMarketingConsentUpdate: {
            customer: { id: parsed.variables.input.customerId },
            userErrors: [],
          },
        },
      });
    }
    if (parsed.query.includes("tagsAdd")) {
      ops.push({ type: "tags", variables: parsed.variables });
      return jsonResponse({
        data: {
          tagsAdd: { node: { id: parsed.variables.id }, userErrors: [] },
        },
      });
    }
    assert.fail(`Unexpected query: ${parsed.query}`);
  };

  const expectedBody = { ok: true, message: COLLECTOR_OFFER.successMessage };

  const r1 = await handleSubscribeRequest(
    makeRequest({ email: "unsub@example.com", source: "footer" }),
    baseConfig,
    { fetchImpl, successMessage: COLLECTOR_OFFER.successMessage },
  );
  assert.equal(r1.status, 200);
  assert.deepEqual(await r1.json(), expectedBody);
  assert.equal(ops.length, 2);
  assert.equal(ops[0].type, "consent");
  assert.equal(ops[1].type, "tags");
  assert.deepEqual(ops[1].variables.tags, ["collector-list", "source:footer"]);

  // Already subscribed with existing tags: no mutations, identical response.
  const r2 = await handleSubscribeRequest(
    makeRequest({ email: "sub@example.com", source: "footer" }),
    baseConfig,
    { fetchImpl, successMessage: COLLECTOR_OFFER.successMessage },
  );
  assert.equal(r2.status, 200);
  assert.deepEqual(await r2.json(), expectedBody);
  assert.equal(ops.length, 2);

  // Redacted customer: no mutations, identical response (no enumeration).
  const r3 = await handleSubscribeRequest(
    makeRequest({ email: "redacted@example.com", source: "slide-in" }),
    baseConfig,
    { fetchImpl, successMessage: COLLECTOR_OFFER.successMessage },
  );
  assert.equal(r3.status, 200);
  assert.deepEqual(await r3.json(), expectedBody);
  assert.equal(ops.length, 2);
});

test("honeypot silently returns 200 without contacting Shopify", async (t) => {
  resetState(t);
  const res = await handleSubscribeRequest(
    makeRequest({ email: "bot@example.com", website: "https://spam.invalid" }),
    baseConfig,
    {
      fetchImpl: async () => assert.fail("Shopify should not be called"),
      successMessage: COLLECTOR_OFFER.successMessage,
    },
  );
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), {
    ok: true,
    message: COLLECTOR_OFFER.successMessage,
  });
});

test("rejects unconfigured, cross-origin, non-JSON, oversized, invalid JSON, and invalid email requests", async (t) => {
  resetState(t);
  const noFetch = async () => assert.fail("Unexpected upstream fetch");
  for (const [req, cfg, status] of [
    [makeRequest({ email: "a@example.com" }), null, 503],
    [
      makeRequest({ email: "a@example.com" }, { origin: "https://evil.test" }),
      baseConfig,
      403,
    ],
    [
      makeRequest({ email: "a@example.com" }, { origin: "null" }),
      baseConfig,
      403,
    ],
    [
      makeRequest(
        { email: "a@example.com" },
        { "sec-fetch-site": "cross-site" },
      ),
      baseConfig,
      403,
    ],
    [
      makeRequest(
        { email: "a@example.com" },
        {
          origin: "https://spoofed.example",
          "x-forwarded-host": "spoofed.example",
        },
      ),
      baseConfig,
      403,
    ],
    [
      makeRequest({ email: "a@example.com" }, { "content-type": "text/plain" }),
      baseConfig,
      415,
    ],
    [makeRequest("x".repeat(4097)), baseConfig, 413],
    [makeRequest("{bad json"), baseConfig, 400],
    [makeRequest({ email: "not-an-email" }), baseConfig, 400],
  ]) {
    const res = await handleSubscribeRequest(req, cfg, { fetchImpl: noFetch });
    assert.equal(res.status, status);
    assert.equal(res.headers.get("cache-control"), "no-store");
    assert.equal(typeof (await res.json()).error, "string");
  }
});

test("enforces per-IP rate limiting", async (t) => {
  resetState(t);
  const fetchImpl = async (url, options) => {
    if (url.endsWith("/admin/oauth/access_token")) {
      return jsonResponse({
        access_token: "tok-rl",
        scope: "read_customers,write_customers",
        expires_in: 3600,
      });
    }
    const parsed = JSON.parse(options.body);
    if (parsed.query.includes("customerByIdentifier")) {
      return jsonResponse({ data: { customerByIdentifier: null } });
    }
    return jsonResponse({
      data: {
        customerCreate: {
          customer: { id: "gid://shopify/Customer/99" },
          userErrors: [],
        },
      },
    });
  };

  for (let i = 0; i < 5; i += 1) {
    const res = await handleSubscribeRequest(
      makeRequest({ email: `user${i}@example.com`, source: "footer" }),
      baseConfig,
      { fetchImpl, nowMs: () => 1_700_000_000_000 + i * 1000 },
    );
    assert.equal(res.status, 200);
  }

  const limited = await handleSubscribeRequest(
    makeRequest({ email: "user6@example.com", source: "footer" }),
    baseConfig,
    { fetchImpl, nowMs: () => 1_700_000_010_000 },
  );
  assert.equal(limited.status, 429);
  assert.ok(Number(limited.headers.get("retry-after")) > 0);
});

test("verifies Cloudflare Turnstile when configured", async (t) => {
  resetState(t);
  const turnstileConfig = {
    ...baseConfig,
    turnstileSecretKey: "turnstile-secret",
  };

  const missing = await handleSubscribeRequest(
    makeRequest({ email: "turnstile@example.com" }),
    turnstileConfig,
    {
      fetchImpl: async () =>
        assert.fail("Should not call Turnstile or Shopify"),
    },
  );
  assert.equal(missing.status, 400);

  const failed = await handleSubscribeRequest(
    makeRequest({ email: "turnstile@example.com", turnstileToken: "bad-tok" }),
    turnstileConfig,
    {
      fetchImpl: async (url) => {
        assert.equal(
          url,
          "https://challenges.cloudflare.com/turnstile/v0/siteverify",
        );
        return jsonResponse({ success: false });
      },
    },
  );
  assert.equal(failed.status, 403);

  let sawTurnstile = false;
  const ok = await handleSubscribeRequest(
    makeRequest({
      email: "turnstile-ok@example.com",
      source: "slide-in",
      turnstileToken: "good-tok",
    }),
    turnstileConfig,
    {
      fetchImpl: async (url, options) => {
        if (
          url === "https://challenges.cloudflare.com/turnstile/v0/siteverify"
        ) {
          sawTurnstile = true;
          assert.match(String(options.body), /secret=turnstile-secret/);
          assert.match(String(options.body), /response=good-tok/);
          assert.match(String(options.body), /remoteip=203\.0\.113\.42/);
          return jsonResponse({ success: true });
        }
        if (url.endsWith("/admin/oauth/access_token")) {
          return jsonResponse({
            access_token: "tok-ts",
            scope: "read_customers,write_customers",
            expires_in: 3600,
          });
        }
        const parsed = JSON.parse(options.body);
        if (parsed.query.includes("customerByIdentifier")) {
          return jsonResponse({ data: { customerByIdentifier: null } });
        }
        return jsonResponse({
          data: {
            customerCreate: {
              customer: { id: "gid://shopify/Customer/100" },
              userErrors: [],
            },
          },
        });
      },
    },
  );
  assert.equal(sawTurnstile, true);
  assert.equal(ok.status, 200);
});

test("returns 502 without leaking details when Shopify app lacks write_customers scope", async (t) => {
  resetState(t);
  const res = await handleSubscribeRequest(
    makeRequest({ email: "scope@example.com" }),
    baseConfig,
    {
      fetchImpl: async () =>
        jsonResponse({
          access_token: "tok-bad-scope",
          scope: "read_customers",
          expires_in: 3600,
        }),
    },
  );
  assert.equal(res.status, 502);
  const body = await res.json();
  assert.doesNotMatch(body.error, /write_customers|tok-bad-scope/i);
});

test("accepts same-origin requests when Host matches Origin across local dev hostnames", async (t) => {
  resetState(t);
  const localReq = new Request("http://127.0.0.1:3000/api/subscribe", {
    method: "POST",
    headers: {
      host: "localhost:3000",
      origin: "http://localhost:3000",
      "sec-fetch-site": "same-origin",
      "content-type": "application/json",
    },
    body: JSON.stringify({
      email: "local@example.com",
      source: "footer",
      website: "honeypot-ok",
    }),
  });

  const res = await handleSubscribeRequest(localReq, baseConfig, {
    fetchImpl: async () => assert.fail("Honeypot should skip Shopify"),
  });
  assert.equal(res.status, 200);

  const originalVercel = process.env.VERCEL;
  process.env.VERCEL = "1";
  t.after(() => {
    if (originalVercel === undefined) {
      delete process.env.VERCEL;
    } else {
      process.env.VERCEL = originalVercel;
    }
  });

  const vercelReq = new Request("http://127.0.0.1:3000/api/subscribe", {
    method: "POST",
    headers: {
      "x-forwarded-host": "rozaya-boutique.com",
      "x-forwarded-proto": "https",
      origin: "https://rozaya-boutique.com",
      "sec-fetch-site": "same-origin",
      "content-type": "application/json",
    },
    body: JSON.stringify({
      email: "prod@example.com",
      source: "footer",
      website: "honeypot-ok",
    }),
  });

  const vercelRes = await handleSubscribeRequest(vercelReq, baseConfig, {
    fetchImpl: async () => assert.fail("Honeypot should skip Shopify"),
  });
  assert.equal(vercelRes.status, 200);
});
