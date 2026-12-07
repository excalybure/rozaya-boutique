"use client";

import { XMarkIcon } from "@heroicons/react/24/outline";
import {
  COLLECTOR_OFFER,
  COLLECTOR_STORAGE_KEY,
  COLLECTOR_SUBSCRIBED_EVENT,
} from "lib/subscribers/offer";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { CollectorSignupForm } from "./collector-signup-form";

const SHOW_DELAY_MS = 25_000;
const MIN_SCROLL_PX = 260;
const SCROLL_RATIO_TRIGGER = 0.5;

function isQuietPath(pathname: string | null): boolean {
  if (!pathname) {
    return false;
  }
  return pathname.startsWith("/policies/") || pathname === "/privacy-choices";
}

function hasStoredPreference(): boolean {
  try {
    const saved = window.localStorage.getItem(COLLECTOR_STORAGE_KEY);
    return saved === "subscribed" || saved === "dismissed";
  } catch {
    return false;
  }
}

function rememberDismissed() {
  try {
    window.localStorage.setItem(COLLECTOR_STORAGE_KEY, "dismissed");
  } catch {
    // Ignore storage failures in restricted/private browser sessions.
  }
}

export function CollectorSlideIn({
  turnstileSiteKey,
}: {
  turnstileSiteKey: string | null;
}) {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (dismissed || isQuietPath(pathname) || hasStoredPreference()) {
      setVisible(false);
      return;
    }

    let closeTimer: number | null = null;
    const onSubscribed = (event: Event) => {
      const detail = (event as CustomEvent<{ source?: string }>).detail;
      if (detail?.source === "slide-in") {
        // Keep the slide-in briefly visible so the visitor sees the confirmation.
        closeTimer = window.setTimeout(() => {
          setDismissed(true);
          setVisible(false);
        }, 5000);
        return;
      }
      setDismissed(true);
      setVisible(false);
    };
    window.addEventListener(COLLECTOR_SUBSCRIBED_EVENT, onSubscribed);

    const timer = window.setTimeout(() => {
      if (!hasStoredPreference()) {
        setVisible(true);
      }
    }, SHOW_DELAY_MS);

    const onScroll = () => {
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      if (
        scrollable >= MIN_SCROLL_PX &&
        window.scrollY >= MIN_SCROLL_PX &&
        window.scrollY / scrollable >= SCROLL_RATIO_TRIGGER
      ) {
        if (!hasStoredPreference()) {
          setVisible(true);
        }
        window.removeEventListener("scroll", onScroll);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.clearTimeout(timer);
      if (closeTimer !== null) {
        window.clearTimeout(closeTimer);
      }
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener(COLLECTOR_SUBSCRIBED_EVENT, onSubscribed);
    };
  }, [dismissed, pathname]);

  useEffect(() => {
    if (!visible) {
      return;
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        rememberDismissed();
        setDismissed(true);
        setVisible(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [visible]);

  if (!visible || dismissed || isQuietPath(pathname)) {
    return null;
  }

  function handleDismiss() {
    rememberDismissed();
    setDismissed(true);
    setVisible(false);
  }

  return (
    <aside
      role="complementary"
      aria-labelledby="collector-slidein-heading"
      className="fixed bottom-4 right-4 left-4 z-40 border border-gold/55 border-t-[3px] border-t-burgundy bg-cream p-5 shadow-[0_18px_44px_rgba(53,16,24,0.22)] sm:left-auto sm:bottom-6 sm:right-6 sm:w-[348px] sm:p-6"
    >
      <button
        type="button"
        onClick={handleDismiss}
        aria-label="Dismiss Collector's List invitation"
        className="absolute top-3 right-3 inline-flex h-8 w-8 cursor-pointer items-center justify-center text-taupe transition-colors hover:text-burgundy"
      >
        <XMarkIcon className="h-5 w-5" aria-hidden="true" />
      </button>

      <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.24em] text-gold-dark">
        {COLLECTOR_OFFER.listName}
      </p>
      <h2
        id="collector-slidein-heading"
        className="mt-2 pr-7 font-heading text-2xl leading-snug text-burgundy"
      >
        Enjoy {COLLECTOR_OFFER.discountPhrase} your first find.
      </h2>
      <p className="mt-2 mb-4 font-sans text-xs leading-relaxed text-charcoal/80">
        Receive first look at newly cataloged estate pieces and a welcome code
        sent straight to your inbox.
      </p>

      <div className="relative">
        <CollectorSignupForm
          source="slide-in"
          theme="light"
          layout="stacked"
          buttonLabel={`Send My ${COLLECTOR_OFFER.shortDiscount} Code`}
          disclosureText="Unsubscribe anytime."
          turnstileSiteKey={turnstileSiteKey}
        />
      </div>
    </aside>
  );
}
