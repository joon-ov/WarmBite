import { redirect } from "next/navigation";
import { connection } from "next/server";
import { isAdminAuthed, isAdminConfigured } from "@/lib/admin";
import { listOrders } from "@/lib/orders";
import { formatMoney } from "@/lib/product";
import { site } from "@/lib/site";

export const instant = false;

export const metadata = { title: "Orders" };

export default async function AdminOrdersPage() {
  await connection();
  if (!site.adminEnabled) redirect("/");
  if (!isAdminConfigured()) {
    return (
      <div className="card" style={{ padding: "1.25rem" }}>
        <h1 style={{ maxWidth: "none", fontSize: "2rem" }}>Orders</h1>
        <p className="muted">Set <code>ADMIN_PASSWORD</code> to enable the read-only admin view.</p>
      </div>
    );
  }
  if (!(await isAdminAuthed())) redirect("/admin/login");

  const orders = await listOrders(100);

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", gap: "1rem", alignItems: "end", flexWrap: "wrap", marginBottom: "1rem" }}>
        <div>
          <p className="eyebrow">Admin</p>
          <h1 style={{ maxWidth: "none", fontSize: "clamp(2rem, 4vw, 3rem)" }}>Orders</h1>
          <p className="muted">Read-only. Status changes come from verified Stripe webhooks.</p>
        </div>
        <form action="/api/admin/logout" method="post">
          <button className="btn btn-secondary" type="submit">Sign out</button>
        </form>
      </div>

      <div className="card table-wrap" style={{ padding: "0.5rem 1rem" }}>
        <table>
          <thead>
            <tr>
              <th>Reference</th>
              <th>Status</th>
              <th>Amount</th>
              <th>Customer</th>
              <th>Delivery address</th>
              <th>Created</th>
            </tr>
          </thead>
          <tbody>
            {orders.length === 0 ? (
              <tr><td colSpan={6} className="muted">No orders yet.</td></tr>
            ) : orders.map((order) => (
              <tr key={order.reference_number}>
                <td><code>{order.reference_number}</code></td>
                <td><span className={`badge ${order.status}`}>{order.status}</span></td>
                <td>{formatMoney(order.amount_centavos)}</td>
                <td>
                  <div>{order.name}</div>
                  <div className="muted">{order.email}</div>
                  <div className="muted">{order.phone}</div>
                </td>
                <td>
                  <div>{order.address_line1}</div>
                  {order.address_line2 && <div>{order.address_line2}</div>}
                  <div className="muted">{order.city}, {order.province} {order.postal_code}</div>
                  <div className="muted">{order.country}</div>
                </td>
                <td>{new Date(order.created_at).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
