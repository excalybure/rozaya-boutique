import type { OfferStore } from "./store";

type Operation = "submit" | "view" | "raise" | "redeem";
type Config = {
  origin: string;
  client: string;
  store: Pick<OfferStore, "submit" | "throttle" | "respond" | "deliver">;
  bot?: {
    site?: string;
    secret?: string;
    verify?: (token: string, client: string) => Promise<boolean>;
  };
};
const messages: Record<number, string> = {
  400: "Check the details and price.",
  403: "Request not permitted.",
  409: "This offer or piece is no longer available. Refresh and review.",
  429: "Too many requests. Please try later.",
  503: "Offers are unavailable right now.",
};
function reply(status: number, body: object = { error: messages[status] }) {
  return Response.json(body, {
    status,
    headers: { "Cache-Control": "no-store", "Referrer-Policy": "no-referrer" },
  });
}
async function read(request: Request) {
  const reader = request.body?.getReader();
  if (!reader) return;
  const bytes = new Uint8Array(4096);
  let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    if (size + value.length > bytes.length) {
      await reader.cancel();
      return;
    }
    bytes.set(value, size);
    size += value.length;
  }
  try {
    const body = JSON.parse(
      new TextDecoder("utf-8", { fatal: true }).decode(bytes.subarray(0, size)),
    );
    if (body && typeof body === "object" && !Array.isArray(body))
      return body as Record<string, unknown>;
  } catch {
    return;
  }
}
function normalize(value: unknown) {
  if (typeof value !== "string") return;
  const email = value.trim().toLowerCase();
  const [local, domain] = email.split("@");
  if (
    email.length <= 254 &&
    local &&
    local.length <= 64 &&
    !local.includes("..") &&
    !local.startsWith(".") &&
    !local.endsWith(".") &&
    /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+$/.test(local) &&
    domain &&
    email === `${local}@${domain}` &&
    /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)+$/.test(
      domain,
    )
  )
    return email;
}
export async function handleOffer(
  request: Request,
  op: Operation,
  config?: Config,
): Promise<Response> {
  if (!config || !config.client) return reply(503);
  const { origin, store, client, bot } = config;
  if (bot && (!bot.site || !bot.secret || !bot.verify)) return reply(503);
  if (
    request.method !== "POST" ||
    request.headers.get("origin") !== origin ||
    new URL(request.url).origin !== origin
  )
    return reply(403);
  if (
    !/^application\/json(?:\s*;|$)/i.test(
      request.headers.get("content-type") ?? "",
    )
  )
    return reply(400);
  try {
    store.throttle(`client:${client}`, 60);
    const data = await read(request);
    if (!data) return reply(400);
    const only = (...names: string[]) =>
      Object.keys(data).every((key) => names.includes(key));
    const { amountCents, variantId, currency, turnstileToken, token } = data;
    const validAmount =
      typeof amountCents === "number" &&
      Number.isSafeInteger(amountCents) &&
      amountCents > 0;
    let response: Response;
    if (op === "submit") {
      const email = normalize(data.email);
      const key = request.headers.get("idempotency-key");
      if (
        !only(
          "variantId",
          "email",
          "amountCents",
          "currency",
          "turnstileToken",
        ) ||
        !key ||
        !/^[\w-]{16,128}$/.test(key) ||
        !email ||
        typeof variantId !== "string" ||
        !/^gid:\/\/shopify\/ProductVariant\/[1-9]\d{0,19}$/.test(variantId) ||
        !validAmount ||
        currency !== "USD" ||
        (turnstileToken !== undefined &&
          (typeof turnstileToken !== "string" || turnstileToken.length > 2048))
      )
        return reply(400);
      const ref = await store.submit(
        { variantId, email, amountCents, currency },
        key,
        async () => {
          if (
            bot &&
            (!turnstileToken || !(await bot.verify!(turnstileToken, client)))
          )
            throw { status: 403 };
        },
      );
      response = reply(202, { reference: ref });
    } else {
      if (typeof token !== "string" || !/^[\w-]{43}$/.test(token))
        return reply(400);
      if (
        op === "raise"
          ? !only("token", "amountCents") || !validAmount
          : !only("token")
      )
        return reply(400);
      const result = await store.respond(
        token,
        op,
        validAmount ? amountCents : undefined,
      );
      const success =
        op === "raise"
          ? result.status === "pending"
          : result.status === "quoted" ||
            (op === "view" && result.status === "paid");
      response = reply(success ? 200 : 409, result);
    }
    // The offer and outbox have committed. Delivery may be retried separately.
    try {
      store.deliver();
    } catch {
      console.warn("Offer mailbox unavailable. Run the local retry command.");
    }
    return response;
  } catch (error) {
    const status = (error as { status?: number })?.status;
    return reply(
      status && [400, 403, 409, 429].includes(status) ? status : 503,
    );
  }
}
