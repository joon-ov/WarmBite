/** Site-wide branding and feature flags. */
export const site = {
  brand: "Warm Bite",
  supportEmail: "support@warmbite.example.com",
  testMode: true,
  // O-01: approved optional quantity selector.
  quantityEnabled: true,
  // O-04: approved optional read-only admin order view.
  adminEnabled: true,
} as const;
