/**
 * Money & shared formatting. Prices are stored as plain numbers (dollars)
 * in the content layer; all display formatting happens here.
 */

/** $8.90 — two decimals, used for à-la-carte items and totals. */
export function formatPrice(amount: number): string {
  return `$${amount.toFixed(2)}`;
}

/** $108 — whole-dollar display, used for platters/passes where cents are noise. */
export function formatWhole(amount: number): string {
  return `$${Math.round(amount)}`;
}
