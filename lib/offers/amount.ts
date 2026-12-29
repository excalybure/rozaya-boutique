// Both buyer forms use the first capture for the amount, without the optional $.
export const offerAmountPattern =
  /^(?:\$\s*)?((?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d{1,2})?)$/;

export function offerAmountCents(input: string) {
  const amount = input.trim().match(offerAmountPattern)?.[1];
  if (!amount) return null;
  const cents = Math.round(Number(amount.replaceAll(",", "")) * 100);
  return Number.isSafeInteger(cents) ? cents : null;
}
