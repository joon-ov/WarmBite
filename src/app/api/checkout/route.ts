import { NextResponse } from "next/server";
import { metric } from "@vercel/functions";
import { product } from "@/lib/product";
import { site } from "@/lib/site";
import { validateCheckout } from "@/lib/validation";
import { attachCheckoutSession, createOrder } from "@/lib/orders";
import { createCheckoutSession, isStripeConfigured } from "@/lib/stripe";
import { absoluteUrl, createReferenceNumber } from "@/lib/order-utils";

export async function POST(request: Request) {
  const started = performance.now();
  let outcome = "error";
  try {
    if (!isStripeConfigured()) {
      return NextResponse.json(
        { error: "Stripe sandbox is not configured. Add STRIPE_SECRET_KEY (sk_test_...)."},
        { status: 503 },
      );
    }

    const body = await request.json().catch(() => null);
    const parsed = validateCheckout(body);
    if (!parsed.ok) {
      return NextResponse.json({ error: "Please check your details.", fields: parsed.errors }, { status: 400 });
    }

    const { value } = parsed;
    const quantity = site.quantityEnabled ? value.quantity : 1;
    // Server-side pricing only — never trust client totals.
    const amountCentavos = (product.priceCentavos + product.shippingCentavos) * quantity;
    const referenceNumber = createReferenceNumber();

    await createOrder({
      reference_number: referenceNumber,
      session_id: null,
      name: value.name,
      email: value.email,
      phone: value.phone,
      address_line1: value.addressLine1,
      address_line2: value.addressLine2 || null,
      city: value.city,
      province: value.province,
      postal_code: value.postalCode,
      country: value.country,
      quantity,
      amount_centavos: amountCentavos,
      currency: product.currency,
      created_at: new Date().toISOString(),
    });
    metric("order.created", 1, { outcome: "pending" });

    const session = await createCheckoutSession({
      referenceNumber,
      amountCentavos,
      currency: product.currency,
      description: product.name,
      quantity,
      successUrl: absoluteUrl(`/success?ref=${encodeURIComponent(referenceNumber)}`),
      cancelUrl: absoluteUrl(`/cancelled?ref=${encodeURIComponent(referenceNumber)}`),
      email: value.email,
      name: value.name,
    });

    await attachCheckoutSession(referenceNumber, session.id);
    if (!session.url) throw new Error("Stripe did not return a checkout URL.");
    outcome = "success";
    return NextResponse.json({ checkoutUrl: session.url, referenceNumber });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unable to start checkout.";
    return NextResponse.json({ error: message }, { status: 500 });
  } finally {
    metric("checkout.request", 1, { outcome });
    metric("checkout.request.duration_ms", performance.now() - started, { outcome });
  }
}
