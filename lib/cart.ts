import crypto from "node:crypto";
import { cookies } from "next/headers";
import { getProduct } from "./products";
import type { Cart, CartLine } from "./types";

// Cart session: contents live in a signed, httpOnly cookie (serverless-safe,
// no external state). The cookie stores ONLY {itemId, productId, size, qty} —
// prices/names are joined from the catalog server-side, so the client can
// never dictate pricing.

const COOKIE_NAME = "sl_cart";
const MAX_AGE = 60 * 60 * 24 * 30; // 30 days
const SECRET = process.env.CART_SECRET || "sable-and-loom-dev-secret-change-me";
const MAX_QTY = 10;

interface StoredLine {
  itemId: string;
  productId: string;
  size: string;
  qty: number;
}

function sign(payload: string): string {
  return crypto.createHmac("sha256", SECRET).update(payload).digest("base64url");
}

function encodeCart(lines: StoredLine[]): string {
  const payload = Buffer.from(JSON.stringify(lines)).toString("base64url");
  return `${payload}.${sign(payload)}`;
}

function decodeCart(raw: string | undefined): StoredLine[] {
  if (!raw || !raw.includes(".")) return [];
  const [payload, sig] = raw.split(".");
  try {
    const expected = sign(payload);
    const a = Buffer.from(sig);
    const b = Buffer.from(expected);
    if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return [];
    const lines = JSON.parse(Buffer.from(payload, "base64url").toString()) as StoredLine[];
    if (!Array.isArray(lines)) return [];
    return lines.filter(
      (l) =>
        typeof l.itemId === "string" &&
        typeof l.productId === "string" &&
        typeof l.size === "string" &&
        Number.isInteger(l.qty) &&
        l.qty > 0 &&
        l.qty <= MAX_QTY
    );
  } catch {
    return [];
  }
}

/** Build the full client-facing cart by joining stored lines with the catalog. */
export function buildCart(lines: StoredLine[]): Cart {
  const items: CartLine[] = [];
  for (const l of lines) {
    const p = getProduct(l.productId);
    if (!p) continue; // catalog changed — drop silently
    if (!p.sizes.includes(l.size)) continue;
    items.push({
      itemId: l.itemId,
      productId: p.id,
      name: p.name,
      priceCents: p.priceCents,
      imageUrl: p.imageUrl,
      size: l.size,
      qty: l.qty,
    });
  }
  return {
    items,
    subtotalCents: items.reduce((s, i) => s + i.priceCents * i.qty, 0),
    totalQty: items.reduce((s, i) => s + i.qty, 0),
  };
}

export async function readStoredLines(): Promise<StoredLine[]> {
  const store = await cookies();
  return decodeCart(store.get(COOKIE_NAME)?.value);
}

export async function getCart(): Promise<Cart> {
  return buildCart(await readStoredLines());
}

export async function addToCart(productId: string, size: string, qty: number): Promise<Cart> {
  const lines = await readStoredLines();
  const existing = lines.find((l) => l.productId === productId && l.size === size);
  if (existing) {
    existing.qty = Math.min(existing.qty + qty, MAX_QTY);
  } else {
    lines.push({ itemId: crypto.randomUUID(), productId, size, qty: Math.min(qty, MAX_QTY) });
  }
  return writeCart(lines);
}

export async function updateItem(itemId: string, qty: number): Promise<Cart | null> {
  const lines = await readStoredLines();
  const line = lines.find((l) => l.itemId === itemId);
  if (!line) return null;
  line.qty = Math.min(Math.max(qty, 1), MAX_QTY);
  return writeCart(lines);
}

export async function removeItem(itemId: string): Promise<Cart | null> {
  const lines = await readStoredLines();
  const next = lines.filter((l) => l.itemId !== itemId);
  if (next.length === lines.length) return null;
  return writeCart(next);
}

export async function clearCart(): Promise<Cart> {
  return writeCart([]);
}

async function writeCart(lines: StoredLine[]): Promise<Cart> {
  const store = await cookies();
  const value = encodeCart(lines);
  store.set(COOKIE_NAME, value, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: lines.length ? MAX_AGE : 0,
  });
  return buildCart(lines);
}
