import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { clearCart, getCart } from "@/lib/cart";
import type { Order } from "@/lib/types";

const BodySchema = z.object({
  email: z.string().regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "email must be a valid address"),
  name: z.string().min(1, "name is required").max(120),
  address: z.string().min(1, "address is required").max(240),
  city: z.string().min(1, "city is required").max(120),
  postalCode: z.string().min(1, "postalCode is required").max(32),
  country: z.string().min(1, "country is required").max(120),
});

// POST /api/checkout — demo order: validates, charges nothing, clears cart.
export async function POST(req: NextRequest) {
  let json: unknown;
  try {
    json = await req.json();
  } catch {
    return NextResponse.json(
      { error: { code: "INVALID_JSON", message: "Body must be valid JSON" } },
      { status: 400 }
    );
  }

  const parsed = BodySchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json(
      { error: { code: "INVALID_BODY", message: parsed.error.issues[0]?.message ?? "Invalid body" } },
      { status: 400 }
    );
  }

  const cart = await getCart();
  if (cart.items.length === 0) {
    return NextResponse.json(
      { error: { code: "CART_EMPTY", message: "Cannot check out with an empty cart" } },
      { status: 409 }
    );
  }

  const order: Order = {
    orderId: `SL-${crypto.randomBytes(4).toString("hex").toUpperCase()}`,
    status: "confirmed",
    totalCents: cart.subtotalCents,
    createdAt: new Date().toISOString(),
    items: cart.items,
    customer: {
      name: parsed.data.name,
      email: parsed.data.email,
      city: parsed.data.city,
      country: parsed.data.country,
    },
  };

  await clearCart();
  return NextResponse.json(order, { status: 201 });
}
