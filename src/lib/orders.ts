import { getSql } from "./db";

export type OrderStatus = "pending" | "paid" | "failed";
export type Order = {
  reference_number: string;
  session_id: string | null;
  payment_id: string | null;
  status: OrderStatus;
  name: string;
  email: string;
  phone: string;
  address_line1: string;
  address_line2: string | null;
  city: string;
  province: string;
  postal_code: string;
  country: string;
  quantity: number;
  amount_centavos: number;
  currency: string;
  created_at: string;
  paid_at: string | null;
};

export async function createOrder(
  order: Omit<Order, "payment_id" | "status" | "paid_at">,
): Promise<void> {
  const sql = await getSql();
  await sql`
    INSERT INTO orders (
      reference_number, session_id, status, name, email, phone,
      address_line1, address_line2, city, province, postal_code, country,
      quantity, amount_centavos, currency, created_at
    ) VALUES (
      ${order.reference_number}, ${order.session_id}, 'pending', ${order.name},
      ${order.email}, ${order.phone}, ${order.address_line1},
      ${order.address_line2}, ${order.city}, ${order.province},
      ${order.postal_code}, ${order.country}, ${order.quantity},
      ${order.amount_centavos}, ${order.currency}, ${order.created_at}
    )
  `;
}

export async function getOrder(reference: string): Promise<Order | undefined> {
  const sql = await getSql();
  const rows = await sql`SELECT * FROM orders WHERE reference_number = ${reference}`;
  return rows[0] as Order | undefined;
}

export async function listOrders(limit = 100): Promise<Order[]> {
  const safe = Math.max(1, Math.min(limit, 500));
  const sql = await getSql();
  const rows = await sql`
    SELECT * FROM orders ORDER BY created_at DESC LIMIT ${safe}
  `;
  return rows as Order[];
}

export async function attachCheckoutSession(reference: string, sessionId: string): Promise<void> {
  const sql = await getSql();
  await sql`
    UPDATE orders SET session_id = ${sessionId} WHERE reference_number = ${reference}
  `;
}

export async function markOrderPaid(
  reference: string,
  sessionId: string | null,
  paymentId: string | null,
): Promise<void> {
  const sql = await getSql();
  await sql`
    UPDATE orders
    SET status = 'paid',
        session_id = COALESCE(${sessionId}, session_id),
        payment_id = COALESCE(${paymentId}, payment_id),
        paid_at = COALESCE(paid_at, ${new Date().toISOString()})
    WHERE reference_number = ${reference}
  `;
}

export async function rememberEvent(eventId: string, eventType: string): Promise<boolean> {
  const sql = await getSql();
  const rows = await sql`
    INSERT INTO processed_events (event_id, event_type, created_at)
    VALUES (${eventId}, ${eventType}, ${new Date().toISOString()})
    ON CONFLICT (event_id) DO NOTHING
    RETURNING event_id
  `;
  return rows.length === 1;
}
