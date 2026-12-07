import { COLLECTOR_OFFER } from "lib/subscribers/offer";
import { CollectorSignupForm } from "./collector-signup-form";

export function FooterSignupBand({
  turnstileSiteKey,
}: {
  turnstileSiteKey: string | null;
}) {
  return (
    <section
      aria-labelledby="collector-footer-heading"
      className="border-b border-gold-light/25 bg-gradient-to-b from-[#3f121b] to-burgundy px-6 py-11 sm:px-10 lg:px-16 lg:py-12"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-7 md:grid-cols-[1.15fr_1fr] md:gap-12">
        <div>
          <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.26em] text-gold-light">
            {COLLECTOR_OFFER.listName}
          </p>
          <h2
            id="collector-footer-heading"
            className="mt-2.5 font-heading text-3xl leading-tight text-cream sm:text-[2rem]"
          >
            First look at new finds — &amp; {COLLECTOR_OFFER.discountPhrase}{" "}
            your first piece.
          </h2>
          <p className="mt-2.5 max-w-lg font-serif text-lg leading-relaxed text-cream/80">
            Occasional notes when newly tested estate and vintage pieces enter
            the collection. Never crowded, easy to leave.
          </p>
        </div>

        <div className="relative">
          <CollectorSignupForm
            source="footer"
            theme="dark"
            layout="inline"
            buttonLabel={`Get ${COLLECTOR_OFFER.shortDiscount} Off`}
            turnstileSiteKey={turnstileSiteKey}
          />
        </div>
      </div>
    </section>
  );
}
