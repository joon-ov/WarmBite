import Stripe from "stripe";
import { metric } from "@vercel/functions";

export function isStripeConfigured(): boolean {
  return Boolean(process.env.STRIPE_SECRET_KEY?.startsWith("sk_test_"));
}

function getStripe(): Stripe {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) throw new Error("Missing STRIPE_SECRET_KEY");
  // Use SDK default API version pinned by the installed stripe package.
  return new Stripe(key);
}

export async function createCheckoutSession(input: {
  referenceNumber: string;
  amountCentavos: number;
  currency: string;
  description: string;
  quantity: number;
  successUrl: string;
  cancelUrl: string;
  email: string;
  name: string;
}): Promise<Stripe.Checkout.Session> {
  const stripe = getStripe();
  const started = performance.now();
  let outcome = "error";
  try {
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      client_reference_id: input.referenceNumber,
      customer_email: input.email,
      success_url: input.successUrl,
      cancel_url: input.cancelUrl,
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency: input.currency.toLowerCase(),
            unit_amount: input.amountCentavos,
            product_data: {
              name: input.quantity > 1 ? `${input.description} x${input.quantity}` : input.description,
              description: `Reference ${input.referenceNumber}`,
            },
          },
        },
      ],
      metadata: {
        reference_number: input.referenceNumber,
        customer_name: input.name,
      },
      payment_intent_data: {
        metadata: {
          reference_number: input.referenceNumber,
        },
      },
    });
    outcome = "success";
    return session;
  } finally {
    metric("stripe.checkout_session.created", 1, { outcome });
    metric("stripe.checkout_session.duration_ms", performance.now() - started, { outcome });
  }
}

export function constructStripeEvent(rawBody: string, signature: string): Stripe.Event {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!secret) throw new Error("Missing STRIPE_WEBHOOK_SECRET");
  return getStripe().webhooks.constructEvent(rawBody, signature, secret);
}
