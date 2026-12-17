import type { ContactResult, Inquiry } from "./contact";

export async function deliverInquiry(
  inquiry: Inquiry,
  piece: string | null,
  config: { from: string; to: string; apiKey: string },
  fetchImpl = fetch,
): Promise<ContactResult> {
  const { name, email, subject, message } = inquiry;
  const text = [
    name && `Name: ${name}`,
    `Email: ${email}`,
    piece,
    `\n${message}`,
  ]
    .filter(Boolean)
    .join("\n");
  try {
    const response = await fetchImpl("https://api.resend.com/emails", {
      method: "POST",
      redirect: "error",
      cache: "no-store",
      signal: AbortSignal.timeout(10000),
      headers: {
        Authorization: `Bearer ${config.apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: config.from,
        to: [config.to],
        reply_to: email,
        subject: `Rozaya Boutique · ${subject}`,
        text,
      }),
    });
    if (response.ok && (await response.json()).id) return "sent";
  } catch {
    // Do not log provider payloads or customer data.
  }
  return {
    error:
      "We couldn’t confirm delivery. Please try again or email us directly.",
  };
}
