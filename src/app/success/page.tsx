import { CheckCircle2, Clock3 } from "lucide-react";
import Link from "next/link";
import { connection } from "next/server";
import { getOrder } from "@/lib/orders";
import { formatMoney } from "@/lib/product";

export const instant = false;

export const metadata = { title: "Payment status" };

export default async function SuccessPage(props: PageProps<"/success">) {
  await connection();
  const searchParams = await props.searchParams;
  const ref = typeof searchParams.ref === "string" ? searchParams.ref : "";
  const order = ref ? await getOrder(ref) : undefined;
  const paid = order?.status === "paid";

  return (
    <div className="status-page card" style={{ padding: "1.5rem" }}>
      <div className="status-icon" aria-hidden>
        {paid ? <CheckCircle2 size={28} /> : <Clock3 size={28} />}
      </div>
      <p className="eyebrow">{paid ? "Payment confirmed" : "Payment received by redirect"}</p>
      <h1 style={{ maxWidth: "none", fontSize: "clamp(2rem, 4vw, 3rem)", marginBottom: "0.75rem" }}>
        {paid ? "Order paid" : "Awaiting payment confirmation"}
      </h1>
      <p className="muted">
        {paid
          ? "Your test payment was confirmed by a verified Stripe webhook."
          : "You returned from Stripe. This page does not mark orders paid; the verified webhook is the source of truth. Refresh in a moment if the webhook is still processing."}
      </p>

      <dl className="status-meta">
        <div><dt>Reference</dt><dd>{order?.reference_number ?? (ref || "Not provided")}</dd></div>
        <div><dt>Status</dt><dd><span className={`badge ${order ? order.status : "pending"}`}>{order?.status ?? "unknown"}</span></dd></div>
        <div><dt>Amount</dt><dd>{order ? formatMoney(order.amount_centavos) : "—"}</dd></div>
        <div><dt>Paid at</dt><dd>{order?.paid_at ? new Date(order.paid_at).toLocaleString() : "Pending webhook"}</dd></div>
      </dl>

      <div className="notice" style={{ marginBottom: "1rem" }}>
        {paid
          ? "Your test order is confirmed. Delivery timing will be shared before launch."
          : "Your test order is recorded. This page will update once the verified Stripe webhook confirms payment."}
      </div>
      <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
        <Link href="/" className="btn btn-primary">Back to store</Link>
        <Link href="/?checkout=1" className="btn btn-secondary">Place another test order</Link>
      </div>
    </div>
  );
}
