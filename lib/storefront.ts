import type { Cart, CartLine, Order, Product } from "./types";

export type SortOrder = "featured" | "price_asc" | "price_desc";

export interface NormalizedCart extends Cart {
  shippingCents: number;
  totalCents: number;
}

export function formatUsd(cents: number): string {
  const dollars = cents / 100;
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: dollars % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(dollars);
}

export function sortProducts(products: Product[], sort: SortOrder): Product[] {
  if (sort === "price_asc") {
    return [...products].sort((a, b) => a.priceCents - b.priceCents);
  }
  if (sort === "price_desc") {
    return [...products].sort((a, b) => b.priceCents - a.priceCents);
  }
  return products;
}

export function normalizeCart(raw: Partial<Cart> | null | undefined): NormalizedCart {
  const items: CartLine[] = Array.isArray(raw?.items) ? raw.items : [];
  const subtotalCents =
    typeof raw?.subtotalCents === "number"
      ? raw.subtotalCents
      : items.reduce((sum, item) => sum + item.priceCents * item.qty, 0);
  const totalQty =
    typeof raw?.totalQty === "number"
      ? raw.totalQty
      : items.reduce((sum, item) => sum + item.qty, 0);

  return {
    items,
    subtotalCents,
    totalQty,
    shippingCents: 0,
    totalCents: subtotalCents,
  };
}

export function extractApiError(payload: unknown, fallback: string): string {
  if (!payload || typeof payload !== "object") return fallback;
  const err = (payload as { error?: unknown }).error;
  if (typeof err === "string" && err.trim()) return err;
  if (err && typeof err === "object" && typeof (err as { message?: unknown }).message === "string") {
    return (err as { message: string }).message;
  }
  return fallback;
}

export function validateCheckoutForm(input: {
  name: string;
  email: string;
  address: string;
  city: string;
  postalCode: string;
  country: string;
}): string | null {
  if (input.name.trim().length < 2) return "Full name is required.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email.trim())) return "A valid email address is required.";
  if (input.address.trim().length < 4) return "Street address is required.";
  if (input.city.trim().length < 2) return "City is required.";
  if (input.postalCode.trim().length < 3) return "Postal code is required.";
  if (input.country.trim().length < 2) return "Country is required.";
  return null;
}

export type ConfirmedOrder = Order;
