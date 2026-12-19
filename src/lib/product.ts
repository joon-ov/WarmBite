/**
 * Single source of truth for the one product.
 * ALL values below are placeholders — replace with approved content before launch.
 * Price and shipping are in centavos (10000 = PHP 100.00).
 */
export const product = {
  name: "[P: Product name]",
  tagline: "[P: One-line tagline]",
  description:
    "[P: Short product description. Replace with approved copy before launch.]",
  imageAlt: "[P: Description of the hero image]",
  priceCentavos: 10000,
  shippingCentavos: 0,
  currency: "PHP",
  deliveryNote: "[P: Dispatch window and estimated delivery time]",
  highlights: [
    "[P: Key benefit 1]",
    "[P: Key benefit 2]",
    "[P: Key benefit 3]",
  ],
  isPlaceholder: true,
} as const;

export function formatMoney(centavos: number): string {
  return new Intl.NumberFormat("en-PH", {
    style: "currency",
    currency: product.currency,
  }).format(centavos / 100);
}
