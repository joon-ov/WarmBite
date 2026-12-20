"use client";

import { LoaderCircle, Lock, ShoppingBag } from "lucide-react";
import { useMemo, useState } from "react";
import { formatMoney, product } from "@/lib/product";
import { site } from "@/lib/site";

type Errors = Record<string, string | undefined>;

type CheckoutFormProps = {
  quantity?: number;
  onQuantityChange?: (quantity: number) => void;
};

export function CheckoutForm({ quantity: controlledQuantity, onQuantityChange }: CheckoutFormProps = {}) {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Errors>({});
  const [internalQuantity, setInternalQuantity] = useState(1);

  const quantity = controlledQuantity ?? internalQuantity;
  const setQuantity = onQuantityChange ?? setInternalQuantity;

  const total = useMemo(
    () => (product.priceCentavos + product.shippingCentavos) * (site.quantityEnabled ? quantity : 1),
    [quantity],
  );

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError(null);
    setFieldErrors({});

    const form = new FormData(event.currentTarget);
    const payload = Object.fromEntries(form.entries());
    payload.quantity = String(site.quantityEnabled ? quantity : 1);

    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await response.json().catch(() => ({}));
      if (!response.ok) {
        setFieldErrors(json.fields ?? {});
        setError(json.error ?? "Unable to start checkout. Please try again.");
        return;
      }
      if (typeof json.checkoutUrl === "string") {
        window.location.href = json.checkoutUrl;
        return;
      }
      setError("Checkout session did not return a redirect URL.");
    } catch {
      setError("Unable to start checkout. Please check your connection and try again.");
    } finally {
      setPending(false);
    }
  }

  const submitLabel = pending
    ? "Redirecting to Stripe..."
    : site.testMode
      ? "Proceed to secure test checkout"
      : "Proceed to secure checkout";

  return (
    <form className="card" style={{ padding: "1.25rem" }} onSubmit={onSubmit} noValidate>
      <div className="form-grid">
        <div className="field">
          <label htmlFor="name">Full name</label>
          <input id="name" name="name" autoComplete="name" required maxLength={100} />
          <p className="error">{fieldErrors.name}</p>
        </div>
        <div className="field">
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" autoComplete="email" required maxLength={160} />
          <p className="error">{fieldErrors.email}</p>
        </div>
        <div className="field full">
          <label htmlFor="phone">Phone number</label>
          <input id="phone" name="phone" autoComplete="tel" inputMode="tel" required maxLength={25} />
          <p className="error">{fieldErrors.phone}</p>
        </div>

        <div className="field full">
          <label htmlFor="addressLine1">Address line 1</label>
          <input id="addressLine1" name="addressLine1" autoComplete="address-line1" required maxLength={160} />
          <p className="error">{fieldErrors.addressLine1}</p>
        </div>
        <div className="field full">
          <label htmlFor="addressLine2">Address line 2 <span className="muted">(optional)</span></label>
          <input id="addressLine2" name="addressLine2" autoComplete="address-line2" maxLength={160} />
          <p className="error">{fieldErrors.addressLine2}</p>
        </div>
        <div className="field">
          <label htmlFor="city">City / Municipality</label>
          <input id="city" name="city" autoComplete="address-level2" required maxLength={100} />
          <p className="error">{fieldErrors.city}</p>
        </div>
        <div className="field">
          <label htmlFor="province">Province / State</label>
          <input id="province" name="province" autoComplete="address-level1" required maxLength={100} />
          <p className="error">{fieldErrors.province}</p>
        </div>
        <div className="field">
          <label htmlFor="postalCode">Postal code</label>
          <input id="postalCode" name="postalCode" autoComplete="postal-code" inputMode="numeric" required maxLength={15} />
          <p className="error">{fieldErrors.postalCode}</p>
        </div>
        <div className="field">
          <label htmlFor="country">Country</label>
          <input id="country" name="country" autoComplete="country-name" defaultValue="Philippines" required maxLength={60} />
          <p className="error">{fieldErrors.country}</p>
        </div>

        {site.quantityEnabled && (
          <div className="field">
            <label htmlFor="quantity">Quantity</label>
            <select
              id="quantity"
              name="quantity-display"
              value={quantity}
              onChange={(e) => setQuantity(Number(e.target.value))}
            >
              {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
                <option key={n} value={n}>{n}</option>
              ))}
            </select>
            <p className="error">{fieldErrors.quantity}</p>
          </div>
        )}

        <div className="field full">
          <div className="notice" role="status">
            <strong>Total: {formatMoney(total)}</strong>
            <div className="muted" style={{ marginTop: "0.25rem" }}>
              Server-calculated from the product price and shipping. You will be redirected to Stripe&apos;s
              hosted {site.testMode ? "test " : ""}checkout.
            </div>
          </div>
        </div>

        {error && <div className="field full"><div className="notice error" role="alert">{error}</div></div>}

        <div className="field full">
          <button type="submit" className="btn btn-primary btn-block" disabled={pending}>
            {pending ? <LoaderCircle size={18} className="animate-spin" aria-hidden /> : <ShoppingBag size={18} aria-hidden />}
            {submitLabel}
          </button>
          <p className="muted" style={{ fontSize: "0.82rem", display: "flex", gap: "0.4rem", alignItems: "center", marginTop: "0.75rem" }}>
            <Lock size={14} aria-hidden /> Card details are collected by Stripe, not this site.
          </p>
        </div>
      </div>
    </form>
  );
}
