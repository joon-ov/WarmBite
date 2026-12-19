import { getDb } from "./db";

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

export function createOrder(order: Omit<Order, "payment_id" | "status" | "paid_at">): void {
  getDb().prepare(`
    INSERT INTO orders (
      reference_number, session_id, status, name, email, phone,
      address_line1, address_line2, city, province, postal_code, country,
      quantity, amount_centavos, currency, created_at
    ) VALUES (
      @reference_number, @session_id, 'pending', @name, @email, @phone,
      @address_line1, @address_line2, @city, @province, @postal_code, @country,
      @quantity, @amount_centavos, @currency, @created_at
    )
  `).run(order);
}

export function getOrder(reference: string): Order | undefined {
  return getDb().prepare("SELECT * FROM orders WHERE reference_number = ?").get(reference) as
    | Order
    | undefined;
}

export function listOrders(limit = 100): Order[] {
  const safe = Math.max(1, Math.min(limit, 500));
  return getDb().prepare("SELECT * FROM orders ORDER BY created_at DESC LIMIT ?").all(safe) as Order[];
}

export function attachCheckoutSession(reference: string, sessionId: string): void {
  getDb().prepare("UPDATE orders SET session_id = ? WHERE reference_number = ?").run(sessionId, reference);
}

export function markOrderPaid(reference: string, sessionId: string | null, paymentId: string | null): void {
  getDb().prepare(
    `UPDATE orders
     SET status = 'paid',
         session_id = COALESCE(?, session_id),
         payment_id = COALESCE(?, payment_id),
         paid_at = COALESCE(paid_at, ?)
     WHERE reference_number = ?`,
  ).run(sessionId, paymentId, new Date().toISOString(), reference);
}

export function rememberEvent(eventId: string, eventType: string): boolean {
  const result = getDb().prepare(
    "INSERT OR IGNORE INTO processed_events (event_id, event_type, created_at) VALUES (?, ?, ?)",
  ).run(eventId, eventType, new Date().toISOString());
  return result.changes === 1;
}
