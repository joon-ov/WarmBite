import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { CheckoutForm } from "@/components/checkout-form";
import { formatMoney, product } from "@/lib/product";

export const metadata = { title: "Checkout" };

export default function CheckoutPage() {
  return (
    <div className="form-wrap">
      <p><Link href="/" className="ghost-btn" style={{ paddingLeft: 0 }}><ArrowLeft size={15} aria-hidden /> Back to product</Link></p>
      <h1 style={{ maxWidth: "none", fontSize: "clamp(2rem, 4vw, 3.2rem)" }}>Checkout</h1>
      <p className="lead">
        Complete your delivery details for <strong>{product.name}</strong>. You&apos;ll be redirected to
        Stripe&apos;s hosted sandbox checkout to finish payment.
      </p>
      <div className="card" style={{ padding: "1rem", marginBottom: "1rem" }}>
        <div style={{ display: "flex", justifyContent: "space-between", gap: "1rem", flexWrap: "wrap" }}>
          <div>
            <div style={{ fontWeight: 700 }}>{product.name}</div>
            <div className="muted">{product.deliveryNote}</div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontWeight: 700 }}>{formatMoney(product.priceCentavos)}</div>
            <div className="muted">Shipping {formatMoney(product.shippingCentavos)}</div>
          </div>
        </div>
      </div>
      <CheckoutForm />
    </div>
  );
}
