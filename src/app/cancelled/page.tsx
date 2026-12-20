import { XCircle } from "lucide-react";
import Link from "next/link";
import { connection } from "next/server";
import { getOrder } from "@/lib/orders";

export const instant = false;

export const metadata = { title: "Payment cancelled" };

export default async function CancelledPage(props: PageProps<"/cancelled">) {
  await connection();
  const searchParams = await props.searchParams;
  const ref = typeof searchParams.ref === "string" ? searchParams.ref : "";
  const order = ref ? await getOrder(ref) : undefined;

  return (
    <div className="status-page card" style={{ padding: "1.5rem" }}>
      <div className="status-icon" style={{ color: "var(--danger)", background: "color-mix(in srgb, var(--danger) 12%, transparent)" }} aria-hidden>
        <XCircle size={28} />
      </div>
      <p className="eyebrow">Checkout cancelled</p>
      <h1 style={{ maxWidth: "none", fontSize: "clamp(2rem, 4vw, 3rem)", marginBottom: "0.75rem" }}>No payment completed</h1>
      <p className="muted">
        Your Stripe checkout was cancelled or not completed. No order has been marked as paid.
      </p>
      <dl className="status-meta">
        <div><dt>Reference</dt><dd>{order?.reference_number ?? (ref || "Not provided")}</dd></div>
        <div><dt>Status</dt><dd><span className={`badge ${order?.status ?? "pending"}`}>{order?.status ?? "pending"}</span></dd></div>
      </dl>
      <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
        <Link href="/?checkout=1" className="btn btn-primary">Try again</Link>
        <Link href="/" className="btn btn-secondary">Back to store</Link>
      </div>
    </div>
  );
}
