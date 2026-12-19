export type CheckoutInput = {
  name: string;
  email: string;
  phone: string;
  addressLine1: string;
  addressLine2: string;
  city: string;
  province: string;
  postalCode: string;
  country: string;
  quantity: number;
};

type Errors = Partial<Record<keyof CheckoutInput, string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE = /^\+?[0-9][0-9\s()-]{6,19}$/;
const POSTAL = /^[A-Za-z0-9][A-Za-z0-9\s-]{2,11}$/;

function text(value: unknown, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export function validateCheckout(raw: unknown):
  | { ok: true; value: CheckoutInput }
  | { ok: false; errors: Errors } {
  const input = (raw ?? {}) as Record<string, unknown>;
  const value: CheckoutInput = {
    name: text(input.name, 100),
    email: text(input.email, 160).toLowerCase(),
    phone: text(input.phone, 25),
    addressLine1: text(input.addressLine1, 160),
    addressLine2: text(input.addressLine2, 160),
    city: text(input.city, 100),
    province: text(input.province, 100),
    postalCode: text(input.postalCode, 15),
    country: text(input.country, 60) || "Philippines",
    quantity: Number(input.quantity),
  };

  const errors: Errors = {};
  if (value.name.length < 2) errors.name = "Please enter your full name.";
  if (!EMAIL.test(value.email)) errors.email = "Please enter a valid email address.";
  if (!PHONE.test(value.phone)) errors.phone = "Please enter a valid phone number.";
  if (value.addressLine1.length < 4) errors.addressLine1 = "Please enter your street address.";
  if (value.city.length < 2) errors.city = "Please enter your city or municipality.";
  if (value.province.length < 2) errors.province = "Please enter your province or state.";
  if (!POSTAL.test(value.postalCode)) errors.postalCode = "Please enter a valid postal code.";
  if (!Number.isInteger(value.quantity) || value.quantity < 1 || value.quantity > 10) {
    errors.quantity = "Quantity must be between 1 and 10.";
  }
  if (value.country.length < 2) errors.country = "Please enter your country.";

  if (Object.keys(errors).length > 0) return { ok: false, errors };
  return { ok: true, value };
}
