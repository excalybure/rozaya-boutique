"use client";

import { loadTurnstileScript } from "components/subscribers/collector-signup-form";
import { offerAmountCents } from "lib/offers/amount";
import type { ProductVariant } from "lib/shopify/types";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";

export function ProductOffer({
  variants,
  title,
  site,
}: {
  variants: ProductVariant[];
  title: string;
  site?: string;
}) {
  const search = useSearchParams();
  const variant =
    variants.length === 1
      ? variants[0]
      : variants.find((v) =>
          v.selectedOptions.every(
            (option) => search.get(option.name.toLowerCase()) === option.value,
          ),
        );
  if (!variant?.availableForSale || variant.price.currencyCode !== "USD")
    return null;
  return (
    <OfferButton
      key={variant.id}
      id={variant.id}
      title={variants.length > 1 ? `${title} · ${variant.title}` : title}
      price={Number(variant.price.amount).toFixed(2)}
      site={site}
    />
  );
}

export function OfferButton({
  id,
  title,
  price,
  site,
}: {
  id: string;
  title: string;
  price: string;
  site?: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const challenge = useRef<HTMLDivElement>(null);
  const retry = useRef<{ body: string; key: string } | null>(null);
  const [open, setOpen] = useState(false);
  const [token, setToken] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [receipt, setReceipt] = useState("");
  useEffect(() => {
    if (!site || !open || receipt || busy) return;
    let active = true,
      widget: string | undefined;
    const fail = () => {
      setToken("");
      setError("Verification unavailable. Please reopen the form.");
    };
    loadTurnstileScript().then((api) => {
      if (!active || !challenge.current) return;
      if (!api) return fail();
      widget = api.render(challenge.current, {
        sitekey: site,
        size: "flexible",
        callback: setToken,
        "expired-callback": () => setToken(""),
        "error-callback": fail,
      });
    });
    return () => {
      active = false;
      if (widget) window.turnstile?.remove(widget);
    };
  }, [site, open, receipt, busy]);
  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const fields = new FormData(event.currentTarget);
    const amountCents = offerAmountCents(String(fields.get("amount")));
    if (amountCents === null)
      return setError("Enter a dollar amount, like $50 or $50.25.");
    if (amountCents <= 0 || amountCents >= Math.round(Number(price) * 100))
      return setError(`Enter an amount above $0 and below $${price}.`);
    const payload = {
      variantId: id,
      email: fields.get("email"),
      amountCents,
      currency: "USD",
    };
    const body = JSON.stringify(payload);
    if (retry.current?.body !== body)
      retry.current = { body, key: crypto.randomUUID() };
    setBusy(true);
    setError("");
    try {
      const result = await fetch("/api/offers", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Idempotency-Key": retry.current.key,
        },
        body: JSON.stringify({
          ...payload,
          turnstileToken: token || undefined,
        }),
      });
      const data = await result.json();
      if (result.status === 202) setReceipt(data.reference);
      else setError(data.error || "Please try again.");
    } catch {
      setError("Could not confirm receipt. Retry without changing the form.");
    } finally {
      setBusy(false);
      setToken("");
    }
  }
  return (
    <>
      <button
        type="button"
        className="min-h-14 w-full border border-burgundy text-xs font-semibold tracking-[0.18em] text-burgundy uppercase hover:bg-cream-dark"
        onClick={() => {
          dialog.current?.showModal();
          setOpen(true);
        }}
      >
        Make an offer
      </button>
      <p className="text-center text-sm text-charcoal">
        Suggest a price privately. No commitment or hold.
      </p>
      <dialog
        ref={dialog}
        onClose={() => {
          setOpen(false);
          setToken("");
        }}
        aria-labelledby="offer-heading"
        className="fixed inset-y-0 mr-0 ml-auto h-dvh max-h-dvh w-full max-w-md bg-cream p-7 text-charcoal backdrop:bg-black/40"
      >
        <button
          type="button"
          className="float-right p-2"
          onClick={() => dialog.current?.close()}
        >
          Close
        </button>
        <p className="text-xs tracking-widest uppercase">
          Local test · No email sent
        </p>
        <h2 id="offer-heading" className="my-5 text-3xl">
          {receipt ? "Offer received" : "Make an offer"}
        </h2>
        <p className="mb-5 border-y border-burgundy/20 py-4">
          {title} · ${price} USD
        </p>
        {receipt ? (
          <p role="status">
            Thank you. We’ll review your offer personally. This piece is not
            reserved. Reference: <span className="break-all">{receipt}</span>
          </p>
        ) : (
          <form className="space-y-5" onSubmit={send}>
            <label className="block">
              Your offer (USD)
              <input
                required
                name="amount"
                inputMode="decimal"
                className="mt-1 w-full border bg-white p-3"
              />
            </label>
            <label className="block">
              Email address
              <input
                required
                name="email"
                type="email"
                maxLength={254}
                className="mt-1 w-full border bg-white p-3"
              />
            </label>
            <p className="text-sm">
              We’ll email you only about this offer. There’s no obligation to
              buy or reservation. Tax and shipping are separate. Other discounts
              don’t apply.
            </p>
            {site && <div ref={challenge} />}
            <p role="alert" className="text-sm text-burgundy">
              {error}
            </p>
            <button
              className="w-full bg-burgundy p-4 text-cream disabled:opacity-50"
              disabled={busy || (!!site && !token)}
            >
              {busy ? "Sending…" : "Send private offer"}
            </button>
          </form>
        )}
      </dialog>
    </>
  );
}
