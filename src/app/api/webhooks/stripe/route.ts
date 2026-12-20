import { NextResponse } from "next/server";
import { metric } from "@vercel/functions";
import { markOrderPaid, rememberEvent } from "@/lib/orders";
import { constructStripeEvent } from "@/lib/stripe";

export async function POST(request: Request) {
  const rawBody = await request.text();
  const signature = request.headers.get("stripe-signature");
  if (!signature) {
    metric("webhook.stripe", 1, { outcome: "missing_signature" });
    return NextResponse.json({ error: "Missing signature" }, { status: 400 });
  }

  let event;
  try {
    event = constructStripeEvent(rawBody, signature);
  } catch {
    metric("webhook.stripe", 1, { outcome: "invalid_signature" });
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  // Sandbox/test build only: ignore live-mode events.
  if (event.livemode === true) {
    metric("webhook.stripe", 1, { outcome: "ignored_livemode" });
    return NextResponse.json({ ok: true, ignored: "livemode" });
  }

  const isNew = await rememberEvent(event.id, event.type);
  if (!isNew) {
    metric("webhook.stripe", 1, { outcome: "duplicate" });
    return NextResponse.json({ ok: true, duplicate: true });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object;
    const paid = session.payment_status === "paid";
    const reference =
      session.client_reference_id ??
      (typeof session.metadata?.reference_number === "string" ? session.metadata.reference_number : null);
    const sessionId = session.id;
    const paymentId = typeof session.payment_intent === "string" ? session.payment_intent : session.payment_intent?.id ?? null;

    if (paid && reference) {
      await markOrderPaid(reference, sessionId, paymentId);
      metric("webhook.stripe", 1, { outcome: "paid" });
      metric("order.paid", 1, { source: "webhook" });
    } else {
      metric("webhook.stripe", 1, { outcome: paid ? "missing_reference" : "unpaid" });
    }
  } else {
    metric("webhook.stripe", 1, { outcome: "ignored_type" });
  }

  return NextResponse.json({ ok: true });
}
