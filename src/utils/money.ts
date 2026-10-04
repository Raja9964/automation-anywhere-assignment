// Prices are handled in integer cents so totals never drift through float rounding.

export function parsePrice(text: string): number {
  const match = /\$(\d+)\.(\d{2})/.exec(text);
  if (!match) {
    throw new Error(`No price found in "${text}"`);
  }
  return Number(match[1]) * 100 + Number(match[2]);
}

export const formatPrice = (cents: number): string => `$${(cents / 100).toFixed(2)}`;
