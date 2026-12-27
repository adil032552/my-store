/**
 * Currency & formatting helpers.
 * Marwat Shop operates in Pakistan — all prices are PKR.
 */

export const CURRENCY = "PKR";

const numberFormat = new Intl.NumberFormat("en-PK", {
  maximumFractionDigits: 0,
});

/** 12999 -> "12,999" */
export function formatNumber(value: number): string {
  return numberFormat.format(Math.round(value));
}

/** 12999 -> "Rs. 12,999" */
export function formatPKR(value: number): string {
  return `Rs. ${formatNumber(value)}`;
}

/** 12999 -> "₨ 12,999" */
export function formatPKRSign(value: number): string {
  return `₨ ${formatNumber(value)}`;
}

/** Free shipping over 5000 Rs, otherwise 250 Rs flat. */
export const FREE_SHIPPING_THRESHOLD = 5000;
export const FLAT_SHIPPING_FEE = 250;

export function getShippingFee(subtotal: number): number {
  if (subtotal <= 0) return 0;
  return subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : FLAT_SHIPPING_FEE;
}

export function discountPercent(price: number, originalPrice: number): number {
  if (!originalPrice || originalPrice <= price) return 0;
  return Math.round(((originalPrice - price) / originalPrice) * 100);
}
