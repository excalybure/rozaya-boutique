"use client";

import clsx from "clsx";
import { trackEvent } from "lib/privacy/google-analytics";
import {
  COLLECTOR_OFFER,
  COLLECTOR_STORAGE_KEY,
  COLLECTOR_SUBSCRIBED_EVENT,
  type CollectorSignupSource,
} from "lib/subscribers/offer";
import Link from "next/link";
import { FormEvent, useEffect, useId, useRef, useState } from "react";

type TurnstileRenderOptions = {
  sitekey: string;
  theme?: "light" | "dark" | "auto";
  size?: "normal" | "compact" | "flexible";
  callback: (token: string) => void;
  "expired-callback"?: () => void;
  "error-callback"?: () => void;
};

type TurnstileApi = {
  render: (container: HTMLElement, options: TurnstileRenderOptions) => string;
  reset: (widgetId?: string) => void;
  remove: (widgetId?: string) => void;
};

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

const TURNSTILE_SCRIPT_ID = "rozaya-turnstile-script";
const TURNSTILE_SCRIPT_SRC =
  "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

let turnstileLoaderPromise: Promise<TurnstileApi | null> | null = null;

export function loadTurnstileScript(): Promise<TurnstileApi | null> {
  if (typeof window === "undefined") {
    return Promise.resolve(null);
  }
  if (window.turnstile) {
    return Promise.resolve(window.turnstile);
  }
  if (turnstileLoaderPromise) {
    return turnstileLoaderPromise;
  }

  turnstileLoaderPromise = new Promise((resolve) => {
    const existing = document.getElementById(
      TURNSTILE_SCRIPT_ID,
    ) as HTMLScriptElement | null;
    if (existing) {
      existing.addEventListener(
        "load",
        () => resolve(window.turnstile ?? null),
        { once: true },
      );
      existing.addEventListener("error", () => resolve(null), { once: true });
      return;
    }

    const script = document.createElement("script");
    script.id = TURNSTILE_SCRIPT_ID;
    script.src = TURNSTILE_SCRIPT_SRC;
    script.async = true;
    script.defer = true;
    script.onload = () => resolve(window.turnstile ?? null);
    script.onerror = () => resolve(null);
    document.head.appendChild(script);
  });

  return turnstileLoaderPromise;
}

function markCollectorSubscribed(source: CollectorSignupSource) {
  try {
    window.localStorage.setItem(COLLECTOR_STORAGE_KEY, "subscribed");
  } catch {
    // Ignore storage failures in restricted/private browser sessions.
  }
  window.dispatchEvent(
    new CustomEvent(COLLECTOR_SUBSCRIBED_EVENT, { detail: { source } }),
  );
}

export function CollectorSignupForm({
  source,
  theme,
  layout = "stacked",
  buttonLabel,
  disclosureText,
  turnstileSiteKey = null,
  onSubscribed,
}: {
  source: CollectorSignupSource;
  theme: "dark" | "light";
  layout?: "inline" | "stacked";
  buttonLabel: string;
  disclosureText?: string;
  turnstileSiteKey?: string | null;
  onSubscribed?: () => void;
}) {
  const inputId = useId();
  const honeypotId = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const turnstileContainerRef = useRef<HTMLDivElement>(null);
  const turnstileWidgetIdRef = useRef<string | null>(null);

  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");
  const [turnstileReadyToLoad, setTurnstileReadyToLoad] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    kind: "idle" | "success" | "error";
    message: string;
  }>({ kind: "idle", message: "" });

  // Defer loading Cloudflare Turnstile until the form scrolls near the viewport.
  useEffect(() => {
    if (!turnstileSiteKey || turnstileReadyToLoad) {
      return;
    }
    const node = formRef.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setTurnstileReadyToLoad(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setTurnstileReadyToLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [turnstileSiteKey, turnstileReadyToLoad]);

  useEffect(() => {
    if (!turnstileSiteKey || !turnstileReadyToLoad) {
      return;
    }
    let cancelled = false;

    loadTurnstileScript().then((turnstile) => {
      if (
        cancelled ||
        !turnstile ||
        !turnstileContainerRef.current ||
        turnstileWidgetIdRef.current
      ) {
        return;
      }
      turnstileWidgetIdRef.current = turnstile.render(
        turnstileContainerRef.current,
        {
          sitekey: turnstileSiteKey,
          theme,
          size: "flexible",
          callback: (token) => setTurnstileToken(token),
          "expired-callback": () => setTurnstileToken(""),
          "error-callback": () => setTurnstileToken(""),
        },
      );
    });

    return () => {
      cancelled = true;
      if (turnstileWidgetIdRef.current && window.turnstile) {
        try {
          window.turnstile.remove(turnstileWidgetIdRef.current);
        } catch {
          // Ignore cleanup errors if widget was already removed.
        }
        turnstileWidgetIdRef.current = null;
      }
    };
  }, [turnstileSiteKey, turnstileReadyToLoad, theme]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatus({
        kind: "error",
        message: "Please enter a valid email address.",
      });
      return;
    }

    if (turnstileSiteKey && !turnstileToken) {
      setStatus({
        kind: "error",
        message: "Please complete the verification check and try again.",
      });
      return;
    }

    setSubmitting(true);
    setStatus({ kind: "idle", message: "" });

    try {
      const response = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: trimmed,
          source,
          website,
          ...(turnstileSiteKey ? { turnstileToken } : {}),
        }),
      });
      const payload = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        message?: string;
        error?: string;
      };

      if (!response.ok || !payload.ok) {
        if (turnstileWidgetIdRef.current && window.turnstile) {
          window.turnstile.reset(turnstileWidgetIdRef.current);
          setTurnstileToken("");
        }
        setStatus({
          kind: "error",
          message:
            payload.error ||
            "We couldn't complete your signup right now. Please try again in a moment.",
        });
        return;
      }

      setEmail("");
      setStatus({
        kind: "success",
        message: payload.message || COLLECTOR_OFFER.successMessage,
      });
      markCollectorSubscribed(source);
      trackEvent("generate_lead", { lead_source: source });
      onSubscribed?.();
    } catch {
      setStatus({
        kind: "error",
        message:
          "We couldn't reach Rozaya Boutique right now. Please try again in a moment.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  const isDark = theme === "dark";
  const isInline = layout === "inline";

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      noValidate
      className="w-full"
      aria-label={`${COLLECTOR_OFFER.listName} signup`}
    >
      {/* Honeypot field to catch automated form bots without bothering visitors. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden opacity-0"
      >
        <label htmlFor={honeypotId}>Website</label>
        <input
          id={honeypotId}
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(event) => setWebsite(event.target.value)}
        />
      </div>

      <div
        className={clsx(
          "flex",
          isInline ? "flex-col sm:flex-row" : "flex-col gap-2.5",
        )}
      >
        <label htmlFor={inputId} className="sr-only">
          Email address
        </label>
        <input
          id={inputId}
          type="email"
          name="email"
          autoComplete="email"
          inputMode="email"
          required
          disabled={submitting}
          placeholder="Enter your email address"
          value={email}
          onFocus={() => {
            if (turnstileSiteKey && !turnstileReadyToLoad) {
              setTurnstileReadyToLoad(true);
            }
          }}
          onChange={(event) => setEmail(event.target.value)}
          className={clsx(
            "min-w-0 font-sans text-sm transition-colors disabled:opacity-60",
            isInline ? "h-12 flex-1 px-4" : "h-11 w-full px-3.5",
            isDark
              ? clsx(
                  "border border-gold-light/45 bg-cream/10 text-cream placeholder:text-cream/60 focus-visible:ring-gold-light focus-visible:ring-offset-burgundy",
                  isInline && "border-b-0 sm:border-b sm:border-r-0",
                )
              : "border border-burgundy/25 bg-cream text-charcoal placeholder:text-taupe/80 focus-visible:ring-gold focus-visible:ring-offset-cream",
          )}
        />
        <button
          type="submit"
          disabled={submitting}
          className={clsx(
            "shrink-0 cursor-pointer font-sans text-[11px] font-semibold uppercase tracking-[0.18em] transition-colors disabled:cursor-not-allowed disabled:opacity-60",
            isInline ? "h-12 px-6" : "h-11 w-full px-5",
            isDark
              ? "border border-gold-light bg-gold-light text-burgundy-dark hover:bg-[#e1b544] focus-visible:ring-gold-light focus-visible:ring-offset-burgundy"
              : "bg-burgundy text-cream hover:bg-burgundy-light focus-visible:ring-gold focus-visible:ring-offset-cream",
          )}
        >
          {submitting ? "Sending…" : buttonLabel}
        </button>
      </div>

      {turnstileSiteKey ? (
        <div ref={turnstileContainerRef} className="mt-3 min-h-[1px]" />
      ) : null}

      <p
        className={clsx(
          "mt-2.5 font-sans text-[11px] leading-relaxed",
          isDark ? "text-cream/65" : "text-taupe",
        )}
      >
        {disclosureText ??
          "Your welcome code arrives by email. Unsubscribe anytime."}{" "}
        See our{" "}
        <Link
          href="/policies/privacy-policy"
          className={clsx(
            "underline underline-offset-2 transition-colors",
            isDark ? "hover:text-gold-light" : "hover:text-burgundy",
          )}
        >
          Privacy Policy
        </Link>
        .
      </p>

      {status.kind !== "idle" ? (
        <p
          role={status.kind === "error" ? "alert" : "status"}
          aria-live="polite"
          className={clsx(
            "mt-3 px-3.5 py-2.5 font-sans text-xs leading-relaxed",
            status.kind === "success" &&
              isDark &&
              "border border-gold-light/50 bg-gold-light/15 text-cream",
            status.kind === "success" &&
              !isDark &&
              "border border-gold/55 bg-cream text-burgundy",
            status.kind === "error" &&
              isDark &&
              "border border-red-200/45 bg-red-200/10 text-red-100",
            status.kind === "error" &&
              !isDark &&
              "border border-burgundy/40 bg-burgundy/5 text-burgundy",
          )}
        >
          {status.message}
        </p>
      ) : null}
    </form>
  );
}
