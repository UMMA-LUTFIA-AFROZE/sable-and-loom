import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { removeItem, updateItem } from "@/lib/cart";

const BodySchema = z.object({
  qty: z.number().int().min(1).max(10),
});

// PATCH /api/cart/items/{itemId} { qty }
export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ itemId: string }> }
) {
  const { itemId } = await params;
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
      { error: { code: "INVALID_BODY", message: "qty must be an integer between 1 and 10" } },
      { status: 400 }
    );
  }
  const cart = await updateItem(itemId, parsed.data.qty);
  if (!cart) {
    return NextResponse.json(
      { error: { code: "NOT_FOUND", message: `No cart line '${itemId}'` } },
      { status: 404 }
    );
  }
  return NextResponse.json(cart);
}

// DELETE /api/cart/items/{itemId}
export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ itemId: string }> }
) {
  const { itemId } = await params;
  const cart = await removeItem(itemId);
  if (!cart) {
    return NextResponse.json(
      { error: { code: "NOT_FOUND", message: `No cart line '${itemId}'` } },
      { status: 404 }
    );
  }
  return NextResponse.json(cart);
}
