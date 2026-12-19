/** Site-wide placeholder branding and feature flags. */
export const site = {
  brand: "[P: Brand name]",
  supportEmail: "[P: support@example.com]",
  testMode: true,
  // O-01: approved optional quantity selector.
  quantityEnabled: true,
  // O-04: approved optional read-only admin order view.
  adminEnabled: true,
} as const;
