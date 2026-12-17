import Prose from "components/prose";
import { readInquiry, supportEmail, type ContactResult } from "lib/contact";
import { deliverInquiry } from "lib/contact-delivery";
import { getCanonicalUrl } from "lib/seo";
import { getProduct } from "lib/shopify";
import { getTurnstileSiteKey } from "lib/subscribers/config";
import {
  checkRateLimit,
  extractClientIp,
  normalizeEmail,
  verifyTurnstile,
} from "lib/subscribers/service";
import { headers } from "next/headers";
import { ContactForm } from "./contact-form";

function deliveryConfig() {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const from = process.env.CONTACT_FROM_EMAIL?.trim();
  if (process.env.NODE_ENV !== "production") return "preview";
  if (process.env.TURNSTILE_SECRET_KEY?.trim() && !getTurnstileSiteKey())
    return null;
  return apiKey && from && process.env.CONTACT_DELIVERY === "live"
    ? { apiKey, from, to: supportEmail }
    : null;
}

export async function Contact({
  searchParams,
  details,
}: {
  searchParams: Promise<{ piece?: string | string[] }>;
  details: string | null;
}) {
  const { piece } = await searchParams;
  const product =
    typeof piece === "string" && /^[a-z0-9-]{1,255}$/i.test(piece)
      ? await getProduct(piece).catch(() => undefined)
      : undefined;
  const title = product?.title;
  const reference = product
    ? `${title}\n${getCanonicalUrl(`/product/${encodeURIComponent(product.handle)}`)}`
    : null;
  const config = deliveryConfig();
  const siteKey = config === "preview" ? null : getTurnstileSiteKey();

  async function submit(data: FormData): Promise<ContactResult> {
    "use server";
    const inquiry = readInquiry(data, normalizeEmail);
    if ("error" in inquiry) return inquiry;
    const delivery = deliveryConfig();
    if (delivery === "preview") return "preview";
    const secretKey = process.env.TURNSTILE_SECRET_KEY?.trim();
    if (!delivery)
      return {
        error: "Please email us directly while the form is unavailable.",
      };
    const clientIp = extractClientIp({ headers: await headers() });
    if (!checkRateLimit(`contact:${clientIp ?? "unknown"}`, Date.now()))
      return {
        error:
          "Too many attempts. Please wait ten minutes or email us directly.",
      };
    if (secretKey) {
      const token = data.get("cf-turnstile-response");
      if (
        typeof token !== "string" ||
        !token ||
        token.length > 2048 ||
        !(await verifyTurnstile({
          secretKey,
          token,
          clientIp,
          fetchImpl: fetch,
        }))
      )
        return { error: "Please complete the verification and try again." };
    }
    return deliverInquiry(inquiry, reference, delivery);
  }
  return (
    <section className="mx-auto grid max-w-6xl gap-8 px-6 py-12 md:grid-cols-[1fr_1.35fr] md:gap-16 md:px-10 md:py-16">
      <div className="min-w-0 text-burgundy">
        <h1 className="mb-5 font-heading text-4xl sm:text-5xl">Get in touch</h1>
        <p className="font-serif text-xl leading-relaxed">
          Have a question about a piece or an order? Looking for something
          special? We’d love to hear from you.
        </p>
        <aside className="mt-8 border-t border-burgundy/15 pt-6 text-sm [overflow-wrap:anywhere]">
          <p className="mb-2 text-xs font-semibold uppercase tracking-widest">
            Prefer to email us?
          </p>
          {!details?.toLowerCase().includes(supportEmail) && (
            <a
              href={`mailto:${supportEmail}`}
              className="underline underline-offset-4"
            >
              {supportEmail}
            </a>
          )}
          {details && (
            <div className="mt-6">
              <Prose html={details} />
            </div>
          )}
        </aside>
      </div>
      {config ? (
        <ContactForm
          key={piece?.toString()}
          title={title}
          missing={!!piece && !title}
          submit={submit}
          siteKey={siteKey}
          preview={config === "preview"}
        />
      ) : (
        <p>Please email us directly while the contact form is unavailable.</p>
      )}
    </section>
  );
}
