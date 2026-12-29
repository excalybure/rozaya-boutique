import { readFileSync } from "node:fs";
import { offerCatalogConfig, offerOrigin } from "./config";
import { localCatalog } from "./catalog";
import { handleOffer } from "./http";
import { OfferStore } from "./store";

export async function localRequest(
  request: Request,
  op: Parameters<typeof handleOffer>[1],
) {
  const origin = offerOrigin();
  if (!origin) return handleOffer(request, op);
  let store: OfferStore | undefined;
  try {
    const dir = ".offers-local";
    const catalog = localCatalog(dir, offerCatalogConfig());
    store = new OfferStore(
      `${dir}/offers.sqlite`,
      readFileSync(`${dir}/recorder.key`),
      catalog,
    );
    const site = process.env.OFFERS_TURNSTILE_SITE_KEY;
    const secret = process.env.OFFERS_TURNSTILE_SECRET;
    // The local demo has one trusted loopback bucket. Never trust a supplied XFF.
    return await handleOffer(request, op, {
      origin,
      client: "loopback",
      store,
      bot:
        !site && !secret
          ? undefined
          : {
              site,
              secret,
              verify: async (token) => {
                const response = await fetch(
                  "https://challenges.cloudflare.com/turnstile/v0/siteverify",
                  {
                    method: "POST",
                    body: new URLSearchParams({
                      secret: secret!,
                      response: token,
                    }),
                    cache: "no-store",
                    redirect: "error",
                    signal: AbortSignal.timeout(8000),
                  },
                );
                if (!response.ok) throw new Error("Bot check unavailable");
                const result = await response.json();
                return (
                  result.success === true &&
                  result.hostname === new URL(origin).hostname
                );
              },
            },
    });
  } catch {
    return handleOffer(request, op);
  } finally {
    store?.close();
  }
}
