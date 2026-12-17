import assert from "node:assert/strict";
import { test } from "node:test";
import { readInquiry, supportEmail } from "../lib/contact.ts";
import { deliverInquiry } from "../lib/contact-delivery.ts";
import { normalizeEmail } from "../lib/subscribers/service.ts";

function parse(fields = {}) {
  const data = new FormData();
  for (const [key, value] of Object.entries({
    email: "guest@example.org",
    message: " Can you help? ",
    ...fields,
  }))
    data.set(key, value);
  return readInquiry(data, normalizeEmail);
}
const config = {
  from: "contact@example.org",
  to: supportEmail,
  apiKey: "fixture",
};

test("only email and a nonempty message are required", () => {
  assert.equal(parse().message, "Can you help?");
  assert.equal(parse({ message: "a".repeat(5000) }).message.length, 5000);
  for (const fields of [
    { email: "" },
    { email: "invalid" },
    { email: "x,y@example.org" },
    { message: "   " },
    { message: "a".repeat(5001) },
    { subject: "unknown" },
    { website: "spam" },
  ])
    assert.ok(parse(fields).error);
});

test("product inquiry goes to support with the customer as Reply-To", async () => {
  let payload;
  const piece = "Sample\nhttps://example.org/product/sample";
  const result = await deliverInquiry(
    parse(),
    piece,
    config,
    async (_, init) => {
      payload = JSON.parse(init.body);
      return Response.json({ id: "accepted" });
    },
  );
  assert.equal(result, "sent");
  assert.equal(payload.from, config.from);
  assert.deepEqual(payload.to, [supportEmail]);
  assert.equal(payload.reply_to, "guest@example.org");
  assert.ok(payload.text.includes(piece));
  assert.ok(payload.text.includes("Can you help?"));
});

test("failed or unconfirmed delivery never reports success", async () => {
  for (const send of [
    async () => new Response(null, { status: 503 }),
    async () => Response.json({}),
    async () => {
      throw new Error("timeout");
    },
  ])
    assert.ok((await deliverInquiry(parse(), null, config, send)).error);
});
