import { NextResponse } from "next/server";
import { clearCart, getCart } from "@/lib/cart";

// GET /api/cart — current cart (creates session cookie only on first mutation)
export async function GET() {
  return NextResponse.json(await getCart());
}

// DELETE /api/cart — clear the cart entirely
export async function DELETE() {
  return NextResponse.json(await clearCart());
}
