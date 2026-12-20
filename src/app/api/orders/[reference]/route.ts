import { NextResponse } from "next/server";
import { getOrder } from "@/lib/orders";

export async function GET(
  _request: Request,
  ctx: RouteContext<"/api/orders/[reference]">,
) {
  const { reference } = await ctx.params;
  const order = await getOrder(reference);
  if (!order) return NextResponse.json({ error: "Not found" }, { status: 404 });
  // Keep this endpoint minimal and non-sensitive.
  return NextResponse.json({
    referenceNumber: order.reference_number,
    status: order.status,
    amountCentavos: order.amount_centavos,
    currency: order.currency,
    paidAt: order.paid_at,
  });
}
