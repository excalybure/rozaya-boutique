import { isIP } from "node:net";
import type { CollectorSignupSource } from "./offer";

export const SHOPIFY_SUBSCRIBERS_API_VERSION = "2026-10";
export const COLLECTOR_BASE_TAG = "collector-list";

const DEFAULT_SUCCESS_MESSAGE =
  "Thank you — please check your inbox for your welcome note and first-purchase code.";
const ALLOWED_SOURCES: ReadonlySet<string> = new Set([
  "footer",
  "sold-product",
  "slide-in",
]);

export type SubscriberServiceConfig = {
  shopDomain: string;
  clientId: string;
  clientSecret: string;
  turnstileSecretKey: string | null;
};

export type SubscribeOutcome =
  | "created"
  | "resubscribed"
  | "already_subscribed"
  | "ignored";

type CachedToken = {
  accessToken: string;
  expiresAtMs: number;
};

const tokenCache = new Map<string, CachedToken>();
const rateLimitBuckets = new Map<string, number[]>();

const TOKEN_REFRESH_BUFFER_MS = 60_000;
const DEFAULT_TOKEN_TTL_SECONDS = 600;
const REQUEST_TIMEOUT_MS = 10_000;
const MAX_BODY_BYTES = 4096;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const RATE_LIMIT_MAX_KEYS = 2000;
const TURNSTILE_VERIFY_URL =
  "https://challenges.cloudflare.com/turnstile/v0/siteverify";
const TURNSTILE_TIMEOUT_MS = 8000;

const CUSTOMER_BY_EMAIL_QUERY = /* GraphQL */ `
  query CustomerByEmail($email: String!) {
    customerByIdentifier(identifier: { emailAddress: $email }) {
      id
      tags
      defaultEmailAddress {
        emailAddress
        marketingState
      }
    }
  }
`;

const CUSTOMER_CREATE_MUTATION = /* GraphQL */ `
  mutation CollectorCustomerCreate($input: CustomerInput!) {
    customerCreate(input: $input) {
      customer {
        id
      }
      userErrors {
        field
        message
      }
    }
  }
`;

const CUSTOMER_CONSENT_UPDATE_MUTATION = /* GraphQL */ `
  mutation CollectorConsentUpdate(
    $input: CustomerEmailMarketingConsentUpdateInput!
  ) {
    customerEmailMarketingConsentUpdate(input: $input) {
      customer {
        id
      }
      userErrors {
        code
        field
        message
      }
    }
  }
`;

const TAGS_ADD_MUTATION = /* GraphQL */ `
  mutation CollectorTagsAdd($id: ID!, $tags: [String!]!) {
    tagsAdd(id: $id, tags: $tags) {
      node {
        id
      }
      userErrors {
        field
        message
      }
    }
  }
`;

export function clearSubscriberTokenCache(): void {
  tokenCache.clear();
}

export function resetSubscribeRateLimit(): void {
  rateLimitBuckets.clear();
}

export function normalizeEmail(raw: unknown): string | null {
  if (typeof raw !== "string") {
    return null;
  }
  const email = raw.trim().toLowerCase();
  if (!email || email.length > 254) {
    return null;
  }
  const parts = email.split("@");
  if (parts.length !== 2) {
    return null;
  }
  const [local, domain] = parts;
  if (!local || !domain || local.length > 64) {
    return null;
  }
  if (
    !/^[^\s@]+$/.test(local) ||
    !/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)+$/.test(
      domain,
    )
  ) {
    return null;
  }
  return email;
}

function buildCollectorTags(source?: CollectorSignupSource): string[] {
  return source
    ? [COLLECTOR_BASE_TAG, `source:${source}`]
    : [COLLECTOR_BASE_TAG];
}

async function getAdminAccessToken(
  config: SubscriberServiceConfig,
  fetchImpl: typeof fetch,
  nowMs: () => number,
): Promise<string> {
  const cacheKey = `${config.shopDomain}:${config.clientId}`;
  const cached = tokenCache.get(cacheKey);
  if (cached && cached.expiresAtMs - TOKEN_REFRESH_BUFFER_MS > nowMs()) {
    return cached.accessToken;
  }

  const response = await fetchImpl(
    `https://${config.shopDomain}/admin/oauth/access_token`,
    {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        grant_type: "client_credentials",
        client_id: config.clientId,
        client_secret: config.clientSecret,
      }),
      cache: "no-store",
      redirect: "error",
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    },
  );

  if (!response.ok) {
    throw new Error(
      `Shopify subscriber auth failed (HTTP ${response.status}).`,
    );
  }

  const payload = (await response.json()) as {
    access_token?: unknown;
    scope?: unknown;
    expires_in?: unknown;
  };
  if (
    typeof payload.access_token !== "string" ||
    !payload.access_token.trim()
  ) {
    throw new Error("Shopify subscriber auth did not return an access token.");
  }

  const scopes = String(payload.scope ?? "")
    .split(/[,\s]+/)
    .filter(Boolean);
  if (!scopes.includes("write_customers")) {
    throw new Error("Subscriber app is missing write_customers scope.");
  }

  const ttlSeconds =
    typeof payload.expires_in === "number" && payload.expires_in > 0
      ? payload.expires_in
      : DEFAULT_TOKEN_TTL_SECONDS;

  tokenCache.set(cacheKey, {
    accessToken: payload.access_token,
    expiresAtMs: nowMs() + ttlSeconds * 1000,
  });
  return payload.access_token;
}

async function adminGraphql<TData>(
  config: SubscriberServiceConfig,
  token: string,
  query: string,
  variables: Record<string, unknown>,
  fetchImpl: typeof fetch,
): Promise<TData> {
  const response = await fetchImpl(
    `https://${config.shopDomain}/admin/api/${SHOPIFY_SUBSCRIBERS_API_VERSION}/graphql.json`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Shopify-Access-Token": token,
      },
      body: JSON.stringify({ query, variables }),
      cache: "no-store",
      redirect: "error",
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    },
  );

  if (response.status === 401) {
    tokenCache.delete(`${config.shopDomain}:${config.clientId}`);
  }
  if (!response.ok) {
    throw new Error(`Shopify Admin GraphQL failed (HTTP ${response.status}).`);
  }

  const payload = (await response.json()) as {
    data?: TData;
    errors?: Array<{ message?: string }>;
  };
  if (payload.errors?.length || !payload.data) {
    throw new Error("Shopify Admin GraphQL returned errors.");
  }
  return payload.data;
}

type ExistingCustomer = {
  id: string;
  tags: string[];
  defaultEmailAddress: {
    emailAddress: string;
    marketingState: string;
  } | null;
};

async function lookupCustomerByEmail(
  config: SubscriberServiceConfig,
  token: string,
  email: string,
  fetchImpl: typeof fetch,
): Promise<ExistingCustomer | null> {
  const data = await adminGraphql<{
    customerByIdentifier: ExistingCustomer | null;
  }>(config, token, CUSTOMER_BY_EMAIL_QUERY, { email }, fetchImpl);
  return data.customerByIdentifier ?? null;
}

async function ensureCollectorTags(
  config: SubscriberServiceConfig,
  token: string,
  customer: ExistingCustomer,
  desiredTags: string[],
  fetchImpl: typeof fetch,
): Promise<void> {
  const existing = new Set(customer.tags.map((tag) => tag.toLowerCase()));
  const missing = desiredTags.filter((tag) => !existing.has(tag.toLowerCase()));
  if (!missing.length) {
    return;
  }
  await adminGraphql<{
    tagsAdd: { userErrors: Array<{ message: string }> };
  }>(
    config,
    token,
    TAGS_ADD_MUTATION,
    { id: customer.id, tags: missing },
    fetchImpl,
  );
}

async function subscribeExistingCustomer(
  config: SubscriberServiceConfig,
  token: string,
  customer: ExistingCustomer,
  desiredTags: string[],
  consentUpdatedAt: string,
  fetchImpl: typeof fetch,
): Promise<SubscribeOutcome> {
  const state =
    customer.defaultEmailAddress?.marketingState ?? "NOT_SUBSCRIBED";
  if (state === "REDACTED" || state === "INVALID") {
    return "ignored";
  }

  if (state === "SUBSCRIBED") {
    await ensureCollectorTags(config, token, customer, desiredTags, fetchImpl);
    return "already_subscribed";
  }

  const updated = await adminGraphql<{
    customerEmailMarketingConsentUpdate: {
      customer: { id: string } | null;
      userErrors: Array<{ code?: string; message: string }>;
    };
  }>(
    config,
    token,
    CUSTOMER_CONSENT_UPDATE_MUTATION,
    {
      input: {
        customerId: customer.id,
        emailMarketingConsent: {
          marketingState: "SUBSCRIBED",
          marketingOptInLevel: "SINGLE_OPT_IN",
          consentUpdatedAt,
        },
      },
    },
    fetchImpl,
  );

  if (updated.customerEmailMarketingConsentUpdate.userErrors.length > 0) {
    throw new Error("Shopify rejected marketing consent update.");
  }

  await ensureCollectorTags(config, token, customer, desiredTags, fetchImpl);
  return "resubscribed";
}

export async function subscribeCollector({
  email,
  source,
  config,
  fetchImpl = fetch,
  nowMs = () => Date.now(),
}: {
  email: string;
  source?: CollectorSignupSource;
  config: SubscriberServiceConfig;
  fetchImpl?: typeof fetch;
  nowMs?: () => number;
}): Promise<SubscribeOutcome> {
  const token = await getAdminAccessToken(config, fetchImpl, nowMs);
  const desiredTags = buildCollectorTags(source);
  const consentUpdatedAt = new Date(nowMs()).toISOString();

  const existing = await lookupCustomerByEmail(config, token, email, fetchImpl);
  if (existing) {
    return subscribeExistingCustomer(
      config,
      token,
      existing,
      desiredTags,
      consentUpdatedAt,
      fetchImpl,
    );
  }

  const created = await adminGraphql<{
    customerCreate: {
      customer: { id: string } | null;
      userErrors: Array<{ field?: string[] | null; message: string }>;
    };
  }>(
    config,
    token,
    CUSTOMER_CREATE_MUTATION,
    {
      input: {
        email,
        tags: desiredTags,
        emailMarketingConsent: {
          marketingState: "SUBSCRIBED",
          marketingOptInLevel: "SINGLE_OPT_IN",
          consentUpdatedAt,
        },
      },
    },
    fetchImpl,
  );

  if (created.customerCreate.customer?.id) {
    return "created";
  }

  const alreadyTaken = created.customerCreate.userErrors.some((err) =>
    /already|taken/i.test(err.message),
  );
  if (alreadyTaken) {
    const raced = await lookupCustomerByEmail(config, token, email, fetchImpl);
    if (raced) {
      return subscribeExistingCustomer(
        config,
        token,
        raced,
        desiredTags,
        consentUpdatedAt,
        fetchImpl,
      );
    }
  }

  throw new Error("Shopify rejected customer creation.");
}

function jsonResponse(
  body: Record<string, unknown>,
  status: number,
  extraHeaders?: Record<string, string>,
): Response {
  return Response.json(body, {
    status,
    headers: {
      "Cache-Control": "no-store",
      ...extraHeaders,
    },
  });
}

export function extractClientIp(
  request: Pick<Request, "headers">,
): string | null {
  const vercelIp = request.headers.get("x-vercel-forwarded-for")?.trim() ?? "";
  if (vercelIp && isIP(vercelIp) !== 0) {
    return vercelIp;
  }
  if (process.env.VERCEL === "1") {
    return null;
  }
  const forwarded =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "";
  if (forwarded && isIP(forwarded) !== 0) {
    return forwarded;
  }
  return null;
}

function firstHeaderValue(raw: string | null): string | null {
  const first = raw?.split(",")[0]?.trim();
  return first ? first : null;
}

function parseHttpOrigin(raw: string | null | undefined): string | null {
  if (!raw) {
    return null;
  }
  try {
    const parsed = new URL(raw);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      return null;
    }
    return parsed.origin;
  } catch {
    return null;
  }
}

function parseHostOrigin(protocol: string, host: string | null): string | null {
  if (!host || /[\s/\\?#@]/.test(host)) {
    return null;
  }
  return parseHttpOrigin(`${protocol}//${host}`);
}

function isSameOriginRequest(request: Request): boolean {
  const secFetchSite = request.headers
    .get("sec-fetch-site")
    ?.trim()
    .toLowerCase();
  if (secFetchSite === "cross-site") {
    return false;
  }

  const origin = parseHttpOrigin(request.headers.get("origin"));
  if (!origin) {
    return false;
  }

  const allowedOrigins = new Set<string>();
  const requestUrl = new URL(request.url);
  if (requestUrl.protocol === "http:" || requestUrl.protocol === "https:") {
    allowedOrigins.add(requestUrl.origin);
  }

  const forwardedProto = firstHeaderValue(
    request.headers.get("x-forwarded-proto"),
  )?.toLowerCase();
  const proto =
    forwardedProto === "http" || forwardedProto === "https"
      ? `${forwardedProto}:`
      : requestUrl.protocol;

  const host = firstHeaderValue(request.headers.get("host"));
  for (const candidate of [
    parseHostOrigin(requestUrl.protocol, host),
    parseHostOrigin(proto, host),
  ]) {
    if (candidate) {
      allowedOrigins.add(candidate);
    }
  }

  if (process.env.VERCEL === "1") {
    const forwardedHost = firstHeaderValue(
      request.headers.get("x-forwarded-host"),
    );
    const forwardedOrigin = parseHostOrigin(proto, forwardedHost);
    if (forwardedOrigin) {
      allowedOrigins.add(forwardedOrigin);
    }
  }

  return allowedOrigins.has(origin);
}

export function checkRateLimit(ip: string, nowMs: number): boolean {
  const cutoff = nowMs - RATE_LIMIT_WINDOW_MS;
  const existing = rateLimitBuckets.get(ip) ?? [];
  const recent = existing.filter((ts) => ts > cutoff);
  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    rateLimitBuckets.set(ip, recent);
    return false;
  }
  recent.push(nowMs);
  if (
    rateLimitBuckets.size >= RATE_LIMIT_MAX_KEYS &&
    !rateLimitBuckets.has(ip)
  ) {
    const oldestKey = rateLimitBuckets.keys().next().value;
    if (oldestKey !== undefined) {
      rateLimitBuckets.delete(oldestKey);
    }
  }
  rateLimitBuckets.set(ip, recent);
  return true;
}

export async function verifyTurnstile({
  secretKey,
  token,
  clientIp,
  fetchImpl,
}: {
  secretKey: string;
  token: string;
  clientIp: string | null;
  fetchImpl: typeof fetch;
}): Promise<boolean> {
  const body = new URLSearchParams({
    secret: secretKey,
    response: token,
  });
  if (clientIp) {
    body.set("remoteip", clientIp);
  }

  try {
    const response = await fetchImpl(TURNSTILE_VERIFY_URL, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body,
      cache: "no-store",
      redirect: "error",
      signal: AbortSignal.timeout(TURNSTILE_TIMEOUT_MS),
    });
    if (!response.ok) {
      return false;
    }
    const payload = (await response.json()) as { success?: unknown };
    return payload.success === true;
  } catch {
    return false;
  }
}

export async function handleSubscribeRequest(
  request: Request,
  config: SubscriberServiceConfig | null,
  {
    fetchImpl = fetch,
    nowMs = () => Date.now(),
    successMessage = DEFAULT_SUCCESS_MESSAGE,
  }: {
    fetchImpl?: typeof fetch;
    nowMs?: () => number;
    successMessage?: string;
  } = {},
): Promise<Response> {
  if (!config) {
    return jsonResponse(
      { error: "Email signup is temporarily unavailable." },
      503,
    );
  }

  if (!isSameOriginRequest(request)) {
    return jsonResponse({ error: "A same-origin request is required." }, 403);
  }

  if (!request.headers.get("content-type")?.startsWith("application/json")) {
    return jsonResponse({ error: "A JSON request is required." }, 415);
  }

  const rawBody = await request.text();
  if (new TextEncoder().encode(rawBody).byteLength > MAX_BODY_BYTES) {
    return jsonResponse({ error: "Request is too large." }, 413);
  }

  let parsed: Record<string, unknown>;
  try {
    const json = JSON.parse(rawBody);
    if (!json || typeof json !== "object" || Array.isArray(json)) {
      return jsonResponse({ error: "Invalid request payload." }, 400);
    }
    parsed = json as Record<string, unknown>;
  } catch {
    return jsonResponse({ error: "Invalid request payload." }, 400);
  }

  // Honeypot: silently succeed without touching Shopify if a bot filled the hidden field.
  if (typeof parsed.website === "string" && parsed.website.trim().length > 0) {
    return jsonResponse({ ok: true, message: successMessage }, 200);
  }

  const email = normalizeEmail(parsed.email);
  if (!email) {
    return jsonResponse({ error: "Please enter a valid email address." }, 400);
  }

  const clientIp = extractClientIp(request);
  if (clientIp && !checkRateLimit(clientIp, nowMs())) {
    return jsonResponse(
      { error: "Too many attempts. Please wait a few minutes and try again." },
      429,
      { "Retry-After": String(Math.ceil(RATE_LIMIT_WINDOW_MS / 1000)) },
    );
  }

  if (config.turnstileSecretKey) {
    const token =
      typeof parsed.turnstileToken === "string"
        ? parsed.turnstileToken.trim()
        : "";
    if (!token) {
      return jsonResponse(
        { error: "Please complete the verification check and try again." },
        400,
      );
    }
    const verified = await verifyTurnstile({
      secretKey: config.turnstileSecretKey,
      token,
      clientIp,
      fetchImpl,
    });
    if (!verified) {
      return jsonResponse(
        { error: "Verification failed. Please try again." },
        403,
      );
    }
  }

  const rawSource = typeof parsed.source === "string" ? parsed.source : "";
  const source = ALLOWED_SOURCES.has(rawSource)
    ? (rawSource as CollectorSignupSource)
    : undefined;

  try {
    await subscribeCollector({
      email,
      source,
      config,
      fetchImpl,
      nowMs,
    });
  } catch {
    return jsonResponse(
      {
        error:
          "We couldn't complete your signup right now. Please try again in a moment.",
      },
      502,
    );
  }

  // Always return the same polite response regardless of prior customer state
  // to prevent email enumeration.
  return jsonResponse({ ok: true, message: successMessage }, 200);
}
