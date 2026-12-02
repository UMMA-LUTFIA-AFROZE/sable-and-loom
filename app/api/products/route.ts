import { NextRequest, NextResponse } from "next/server";
import { listProducts } from "@/lib/products";

// GET /api/products?category=Outerwear&q=wool
export async function GET(req: NextRequest) {
  const sp = req.nextUrl.searchParams;
  const products = listProducts({
    category: sp.get("category") ?? undefined,
    q: sp.get("q") ?? undefined,
  });
  return NextResponse.json({ products });
}
