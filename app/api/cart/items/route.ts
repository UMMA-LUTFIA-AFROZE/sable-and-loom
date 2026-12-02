import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { addToCart } from "@/lib/cart";
import { getProduct } from "@/lib/products";

const BodySchema = z.object({
  productId: z.string().min(1),
  size: z.string().min(1).optional(),
  qty: z.number().int().min(1).max(10).optional().default(1),
});

// POST /api/cart/items { productId, qty?=1, size? }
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

  const { productId, qty } = parsed.data;
  const product = getProduct(productId);
  if (!product) {
    return NextResponse.json(
      { error: { code: "NOT_FOUND", message: `No product '${productId}'` } },
      { status: 404 }
    );
  }
  if (!product.inStock) {
    return NextResponse.json(
      { error: { code: "OUT_OF_STOCK", message: `'${product.name}' is currently out of stock` } },
      { status: 409 }
    );
  }

  const size = parsed.data.size ?? product.sizes[0];
  if (!product.sizes.includes(size)) {
    return NextResponse.json(
      { error: { code: "INVALID_SIZE", message: `Size '${size}' not available. Options: ${product.sizes.join(", ")}` } },
      { status: 400 }
    );
  }

  const cart = await addToCart(product.id, size, qty);
  return NextResponse.json(cart, { status: 201 });
}
