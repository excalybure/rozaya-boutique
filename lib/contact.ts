export const supportEmail = "support@rozaya-boutique.com";
export const subjects = [
  "Question about a piece",
  "Order inquiry",
  "Shipping and delivery",
  "Returns and refunds",
  "Looking for a particular piece",
  "General inquiry",
];

export type ContactResult = "sent" | "preview" | { error: string };
export type Inquiry = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

export function readInquiry(
  data: FormData,
  normalizeEmail: (value: unknown) => string | null,
): Inquiry | { error: string } {
  const email = normalizeEmail(data.get("email"));
  const name = data.get("name") ?? "";
  const subject = data.get("subject") ?? "";
  const message = data.get("message");
  if (
    !email ||
    !/^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@/i.test(email) ||
    email.includes("..") ||
    email.startsWith(".") ||
    email.includes(".@")
  )
    return { error: "Please enter a valid email address." };
  if (typeof message !== "string" || !message.trim() || message.length > 5000)
    return { error: "Please enter a message of up to 5,000 characters." };
  if (
    typeof name !== "string" ||
    name.length > 100 ||
    /[\r\n]/.test(name) ||
    typeof subject !== "string" ||
    (subject && !subjects.includes(subject)) ||
    data.get("website")
  )
    return { error: "Please check your details and try again." };
  return {
    email,
    name: name.trim(),
    subject: subject || "General inquiry",
    message: message.trim(),
  };
}
