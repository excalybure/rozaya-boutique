"use client";

import { loadTurnstileScript } from "components/subscribers/collector-signup-form";
import { subjects, type ContactResult } from "lib/contact";
import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";

const field =
  "mt-2 block w-full border border-burgundy/20 bg-white/60 p-3 text-base font-normal focus:outline-burgundy";

export function ContactForm({
  title,
  missing,
  submit,
  siteKey,
  preview,
}: {
  title?: string;
  missing: boolean;
  submit: (data: FormData) => Promise<ContactResult>;
  siteKey: string | null;
  preview: boolean;
}) {
  const [result, setResult] = useState<ContactResult | null>(null);
  const [pending, setPending] = useState(false);
  const container = useRef<HTMLDivElement>(null);
  const widget = useRef<string | null>(null);
  const done = typeof result === "string";
  useEffect(() => {
    if (!siteKey || done) return;
    let cancelled = false;
    const failed = () => {
      if (!cancelled)
        setResult({
          error:
            "Verification unavailable. Please reload or email us directly.",
        });
    };
    loadTurnstileScript()
      .then((api) => {
        if (cancelled || !container.current) return;
        if (!api) return failed();
        widget.current = api.render(container.current, {
          sitekey: siteKey,
          size: "flexible",
          theme: "light",
          callback: () => {},
          "error-callback": failed,
        });
      })
      .catch(failed);
    return () => {
      cancelled = true;
      if (widget.current) window.turnstile?.remove(widget.current);
      widget.current = null;
    };
  }, [siteKey, done]);

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const data = new FormData(event.currentTarget);
    if (siteKey && !data.get("cf-turnstile-response")) {
      setResult({
        error: "Please complete verification or email us directly.",
      });
      return;
    }
    setPending(true);
    setResult(null);
    try {
      setResult(await submit(data));
    } catch {
      setResult({
        error:
          "We couldn’t confirm delivery. Please try again or email us directly.",
      });
    } finally {
      setPending(false);
      if (widget.current) window.turnstile?.reset(widget.current);
    }
  }

  if (done)
    return (
      <div role="status">
        <h2 className="mb-4 font-heading text-3xl">
          Thank you for reaching out.
        </h2>
        <p>
          {result === "preview"
            ? "Local preview: validation passed. No email was sent."
            : "We’ll reply to the email address you provided."}
        </p>
        <button
          className="mt-6 underline underline-offset-4"
          onClick={() => setResult(null)}
        >
          Send another message
        </button>
      </div>
    );
  return (
    <form
      onSubmit={send}
      method="post"
      className="min-w-0 space-y-5 text-sm text-burgundy"
    >
      {preview && <p>Local preview · No email will be sent.</p>}
      {(title || missing) && (
        <div className="border-l-2 border-gold bg-burgundy/5 p-4">
          {title ? (
            <>
              <strong>Asking about:</strong> {title}
            </>
          ) : (
            "We couldn’t find that piece. Please include its name or link in your message."
          )}{" "}
          <Link
            className="underline underline-offset-4"
            href="/policies/contact-information"
          >
            Remove
          </Link>
        </div>
      )}
      <input name="website" hidden tabIndex={-1} autoComplete="off" />
      <fieldset disabled={pending} className="min-w-0 space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <label>
            Name (optional)
            <input
              className={field}
              name="name"
              maxLength={100}
              autoComplete="name"
            />
          </label>
          <label>
            Email address *
            <input
              className={field}
              type="email"
              name="email"
              autoComplete="email"
              maxLength={254}
              required
            />
          </label>
        </div>
        <label className="block">
          Subject (optional)
          <select
            className={field}
            name="subject"
            defaultValue={title ? subjects[0] : ""}
          >
            <option value="">What can we help you with?</option>
            {subjects.map((subject) => (
              <option key={subject}>{subject}</option>
            ))}
          </select>
        </label>
        <label className="block">
          Message *
          <textarea
            className={field}
            name="message"
            rows={6}
            required
            maxLength={5000}
            placeholder="Tell us how we can help…"
          />
        </label>
      </fieldset>
      {siteKey && <div ref={container} />}
      {result && <p role="alert">{result.error}</p>}
      <button
        disabled={pending}
        className="w-full bg-burgundy p-4 text-xs font-semibold uppercase tracking-widest text-white hover:bg-burgundy/90 disabled:opacity-60"
      >
        {pending ? "Sending…" : "Send message"}
      </button>
      <p className="text-xs">
        * Required fields ·{" "}
        <Link
          href="/policies/privacy-policy"
          className="underline underline-offset-4"
        >
          Privacy Policy
        </Link>
      </p>
    </form>
  );
}
