import { NextResponse } from "next/server";
import { getProduct } from "@/lib/products";

// GET /api/products/{id} — accepts id (sl-001) or slug (meridian-wool-wrap-coat)
export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const product = getProduct(id);
  if (!product) {
    return NextResponse.json(
      { error: { code: "NOT_FOUND", message: `No product with id or slug '${id}'` } },
      { status: 404 }
    );
  }
  return NextResponse.json({ product });
}
