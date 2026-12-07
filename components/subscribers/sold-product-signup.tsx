import { COLLECTOR_OFFER } from "lib/subscribers/offer";
import Link from "next/link";
import { CollectorSignupForm } from "./collector-signup-form";

export function SoldProductSignup({
  turnstileSiteKey,
}: {
  turnstileSiteKey: string | null;
}) {
  return (
    <aside
      aria-labelledby="sold-collector-heading"
      className="relative mt-5 border border-gold/40 bg-cream-dark p-5 sm:p-6"
    >
      <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.24em] text-gold-dark">
        One of a Kind
      </p>
      <h2
        id="sold-collector-heading"
        className="mt-2 font-heading text-2xl leading-snug text-burgundy"
      >
        This piece has found its home.
      </h2>
      <p className="mt-2 mb-4 font-sans text-xs leading-relaxed text-charcoal/80 sm:text-sm">
        Join {COLLECTOR_OFFER.listName} for first look when similar estate finds
        arrive — and enjoy{" "}
        <strong className="font-semibold text-burgundy">
          {COLLECTOR_OFFER.discountPhrase}
        </strong>{" "}
        your first purchase.
      </p>

      <CollectorSignupForm
        source="sold-product"
        theme="light"
        layout="stacked"
        buttonLabel={`Notify Me & Get ${COLLECTOR_OFFER.shortDiscount} Off`}
        turnstileSiteKey={turnstileSiteKey}
      />

      <Link
        href="/search"
        className="mt-4 inline-flex w-full items-center gap-2 border-t border-burgundy/15 pt-3.5 font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-burgundy transition-colors hover:text-gold-dark"
      >
        Explore available pieces in the collection{" "}
        <span aria-hidden="true">→</span>
      </Link>
    </aside>
  );
}
