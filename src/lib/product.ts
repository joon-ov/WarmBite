/**
 * Single source of truth for the one product.
 * Price and shipping are in centavos (10000 = PHP 100.00).
 */
export const product = {
  name: "Smart Lunch Box",
  tagline: "A warm lunch, wherever your day takes you.",
  description:
    "A compact lunch box with a built-in heating base, a front temperature display, and a removable stainless steel food tray — so your meal is ready when you are.",
  imageAlt:
    "White and grey smart lunch box with a light lid and a front digital temperature display showing 55°C",
  priceCentavos: 10000,
  shippingCentavos: 0,
  currency: "PHP",
  deliveryNote: "Physical delivery within the Philippines. Dispatch timing confirmed before launch.",
  highlights: [
    "Built-in heating base",
    "Digital temperature display",
    "Removable stainless steel tray",
  ],
  isPlaceholder: false,
} as const;

export type ProductImage = {
  src: string;
  alt: string;
  label: string;
  caption: string;
  fit: "cover" | "contain";
};

/** Transparent cutouts staged from product-images/smart lunch box/v2-PNG/. */
export const productImages: readonly ProductImage[] = [
  {
    src: "/images/hero-cutout.webp",
    alt: "White and grey smart lunch box with a light lid and front temperature display showing 55°C",
    label: "The box",
    caption: "White body, grey frame, and a display that reads 55°C.",
    fit: "contain",
  },
  {
    src: "/images/open-lid-cutout.webp",
    alt: "Smart lunch box opened with its lid raised, showing the interior and control buttons",
    label: "Open it",
    caption: "Lift the lid and the interior is right there.",
    fit: "contain",
  },
  {
    src: "/images/heating-base-cutout.webp",
    alt: "Smart lunch box heating base with a digital display showing 55°C and power and up-arrow buttons",
    label: "Warm it",
    caption: "A temperature readout with power and up-arrow controls.",
    fit: "contain",
  },
  {
    src: "/images/lid-cutout.webp",
    alt: "Close-up of the smart lunch box lid with a white interior surface and grey outer frame",
    label: "The lid",
    caption: "A white-lined lid framed in grey.",
    fit: "contain",
  },
  {
    src: "/images/tray-cutout.webp",
    alt: "Removable stainless steel food tray from the smart lunch box",
    label: "The tray",
    caption: "A removable metal tray for the main meal.",
    fit: "contain",
  },
  {
    src: "/images/tray-three-compartment-cutout.webp",
    alt: "Dark grey smart lunch box tray divided into three compartments",
    label: "Three compartments",
    caption: "A divided tray keeps different parts of the meal apart.",
    fit: "contain",
  },
] as const;

export type ProductFeature = {
  number: string;
  title: string;
  body: string;
  image: string;
  imageAlt: string;
};

export const productFeatures: readonly ProductFeature[] = [
  {
    number: "01",
    title: "Heat stays with you",
    body: "A built-in heating base sits under the food tray. The front display shows 55°C in the product photos, with power and up-arrow buttons beside it.",
    image: "/images/heating-base-cutout.webp",
    imageAlt: "Heating base with a display showing 55°C and two control buttons",
  },
  {
    number: "02",
    title: "A tray you can lift out",
    body: "The stainless steel food tray removes from the base, making it straightforward to fill, carry, and clean after lunch.",
    image: "/images/tray-cutout.webp",
    imageAlt: "Removable stainless steel food tray",
  },
  {
    number: "03",
    title: "Room for a balanced meal",
    body: "A dark grey tray divided into three compartments keeps mains and sides separate until you are ready to eat.",
    image: "/images/tray-three-compartment-cutout.webp",
    imageAlt: "Dark grey food tray divided into three compartments",
  },
] as const;

export function formatMoney(centavos: number): string {
  return new Intl.NumberFormat("en-PH", {
    style: "currency",
    currency: product.currency,
  }).format(centavos / 100);
}
