"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { extractApiError, normalizeCart, type NormalizedCart } from "@/lib/storefront";
import type { Cart } from "@/lib/types";

interface AddResult {
  ok: boolean;
  error?: string;
}

interface CartContextValue {
  cart: NormalizedCart;
  loading: boolean;
  addToCart: (input: { productId: string; qty?: number; size?: string }) => Promise<AddResult>;
  updateQty: (itemId: string, qty: number) => Promise<void>;
  removeItem: (itemId: string) => Promise<void>;
  clearCart: () => Promise<void>;
  refreshCart: () => Promise<void>;
}

const EMPTY_CART: NormalizedCart = {
  items: [],
  subtotalCents: 0,
  shippingCents: 0,
  totalCents: 0,
  totalQty: 0,
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<NormalizedCart>(EMPTY_CART);
  const [loading, setLoading] = useState(true);

  const refreshCart = useCallback(async () => {
    try {
      const res = await fetch("/api/cart", { cache: "no-store" });
      if (res.ok) {
        const data = (await res.json()) as Partial<Cart>;
        setCart(normalizeCart(data));
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshCart();
  }, [refreshCart]);

  const addToCart = useCallback(
    async (input: { productId: string; qty?: number; size?: string }): Promise<AddResult> => {
      try {
        const res = await fetch("/api/cart/items", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            productId: input.productId,
            qty: input.qty ?? 1,
            ...(input.size ? { size: input.size } : {}),
          }),
        });
        const data = (await res.json()) as Partial<Cart> & { error?: unknown };
        if (!res.ok) {
          return { ok: false, error: extractApiError(data, "Unable to add item to bag.") };
        }
        setCart(normalizeCart(data));
        return { ok: true };
      } catch {
        return { ok: false, error: "Network error adding item to bag." };
      }
    },
    []
  );

  const updateQty = useCallback(async (itemId: string, qty: number) => {
    if (qty <= 0) {
      const res = await fetch(`/api/cart/items/${encodeURIComponent(itemId)}`, {
        method: "DELETE",
      });
      if (res.ok) {
        setCart(normalizeCart((await res.json()) as Partial<Cart>));
      }
      return;
    }
    const clamped = Math.min(qty, 10);
    const res = await fetch(`/api/cart/items/${encodeURIComponent(itemId)}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ qty: clamped }),
    });
    if (res.ok) {
      setCart(normalizeCart((await res.json()) as Partial<Cart>));
    }
  }, []);

  const removeItem = useCallback(async (itemId: string) => {
    const res = await fetch(`/api/cart/items/${encodeURIComponent(itemId)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setCart(normalizeCart((await res.json()) as Partial<Cart>));
    }
  }, []);

  const clearCart = useCallback(async () => {
    const res = await fetch("/api/cart", { method: "DELETE" });
    if (res.ok) {
      setCart(normalizeCart((await res.json()) as Partial<Cart>));
    }
  }, []);

  return (
    <CartContext.Provider
      value={{ cart, loading, addToCart, updateQty, removeItem, clearCart, refreshCart }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within CartProvider");
  }
  return ctx;
}
