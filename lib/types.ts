// Shared API contract types — Sable & Loom (contract v1)
// Backend owner: Agent_01. Frontend owner: Agent_02.
// These types are the single source of truth for both sides.

export type Category = "Outerwear" | "Knitwear" | "Trousers" | "Shirting";

export interface Product {
  /** Stable short id — used as `productId` in cart calls. */
  id: string;
  /** URL-friendly slug — /api/products/{id} accepts slug or id. */
  slug: string;
  name: string;
  category: Category;
  /** Integer cents, e.g. 48500 = $485.00 */
  priceCents: number;
  currency: "USD";
  description: string;
  fabric: string;
  /** Unsplash image URL (hotlink with auto=format&fit=crop&w=900&q=80) */
  imageUrl: string;
  /** Letter sizes for tops/outerwear, waist numbers for most trousers */
  sizes: string[];
  colors: string[];
  inStock: boolean;
}

export interface CartLine {
  /** Server-assigned uuid — key for PATCH/DELETE */
  itemId: string;
  productId: string;
  name: string;
  priceCents: number;
  imageUrl: string;
  size: string;
  qty: number;
}

export interface Cart {
  items: CartLine[];
  subtotalCents: number;
  totalQty: number;
}

export interface CheckoutRequestBody {
  email: string;
  name: string;
  address: string;
  city: string;
  postalCode: string;
  country: string;
}

export interface Order {
  orderId: string;
  status: "confirmed";
  totalCents: number;
  createdAt: string;
  /** Extra fields for the confirmation page render (superset of contract) */
  items: CartLine[];
  customer: { name: string; email: string; city: string; country: string };
}

export interface ApiError {
  error: { code: string; message: string };
}
