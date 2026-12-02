"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useCart } from "@/components/CartContext";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { formatUsd } from "@/lib/storefront";

export default function CartPage() {
  const { cart, loading, updateQty, removeItem, clearCart } = useCart();

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F5F0] text-[#191816]">
      <SiteHeader />

      <main className="flex-1 mx-auto w-full max-w-[1200px] px-6 py-12">
        <div className="border-b border-[#191816]/10 pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="font-mono-tabular text-xs uppercase tracking-[0.18em] text-[#6B655D]">
              Order Review
            </p>
            <h1 className="mt-2 font-display text-3xl md:text-4xl font-normal tracking-tight text-[#191816]">
              Shopping Bag
            </h1>
          </div>
          <div className="flex items-center gap-4">
            <p className="font-mono-tabular text-xs text-[#6B655D]">
              {cart.totalQty} {cart.totalQty === 1 ? "item" : "items"}
            </p>
            {cart.items.length > 0 && (
              <button
                type="button"
                onClick={() => void clearCart()}
                className="text-xs text-[#6B655D] hover:text-[#191816] underline underline-offset-4"
              >
                Clear bag
              </button>
            )}
          </div>
        </div>

        {loading ? (
          <div className="py-16 text-sm text-[#6B655D]">Loading your shopping bag...</div>
        ) : cart.items.length === 0 ? (
          <div className="py-20 text-center">
            <ShoppingBag className="mx-auto h-7 w-7 text-[#6B655D]" aria-hidden="true" />
            <h2 className="mt-4 font-display text-2xl text-[#191816]">Your bag is empty</h2>
            <p className="mt-2 text-sm text-[#6B655D]">
              Explore brushed wool outerwear, organic fleece knitwear, selvedge denim, and supima shirting.
            </p>
            <Link
              href="/shop"
              className="mt-6 inline-flex items-center gap-2 rounded-md bg-[#191816] px-5 py-2.5 text-xs font-medium text-[#F7F5F0] hover:bg-[#33302B]"
            >
              <span>Browse Collection</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-8 divide-y divide-[#191816]/10 border-t border-b border-[#191816]/10">
              {cart.items.map((item) => {
                const productHref = `/products/${item.productId}`;
                return (
                  <div key={item.itemId} className="py-6 flex gap-5">
                    <Link
                      href={productHref}
                      className="relative h-28 w-22 shrink-0 overflow-hidden rounded border border-[#191816]/10 bg-[#EAE6DC]"
                    >
                      <Image
                        src={item.imageUrl}
                        alt={item.name}
                        fill
                        sizes="88px"
                        referrerPolicy="no-referrer"
                        className="object-cover"
                      />
                    </Link>

                    <div className="flex flex-1 flex-col justify-between gap-3">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <h2 className="text-sm font-semibold text-[#191816]">
                            <Link href={productHref} className="hover:underline underline-offset-4">
                              {item.name}
                            </Link>
                          </h2>
                          <p className="mt-1 font-mono-tabular text-xs text-[#6B655D]">
                            Size {item.size} · {formatUsd(item.priceCents)} each
                          </p>
                        </div>
                        <p className="font-mono-tabular text-sm font-medium text-[#191816] whitespace-nowrap">
                          {formatUsd(item.priceCents * item.qty)}
                        </p>
                      </div>

                      <div className="flex items-center justify-between gap-4">
                        <div className="inline-flex items-center rounded border border-[#191816]/15 bg-white/50">
                          <button
                            type="button"
                            aria-label={`Decrease quantity of ${item.name}`}
                            onClick={() => void updateQty(item.itemId, item.qty - 1)}
                            className="p-2 text-[#191816] hover:bg-[#EFECE5]"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="w-8 text-center font-mono-tabular text-xs">{item.qty}</span>
                          <button
                            type="button"
                            aria-label={`Increase quantity of ${item.name}`}
                            onClick={() => void updateQty(item.itemId, item.qty + 1)}
                            className="p-2 text-[#191816] hover:bg-[#EFECE5]"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => void removeItem(item.itemId)}
                          aria-label={`Remove ${item.name}`}
                          className="inline-flex items-center gap-1.5 text-xs text-[#6B655D] hover:text-red-700"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Remove</span>
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <aside className="lg:col-span-4 rounded-md border border-[#191816]/10 bg-[#EFECE5] p-6 space-y-5">
              <h2 className="text-sm font-semibold text-[#191816]">Order Summary</h2>

              <div className="space-y-2.5 text-xs border-b border-[#191816]/10 pb-4">
                <div className="flex justify-between">
                  <span className="text-[#6B655D]">Subtotal</span>
                  <span className="font-mono-tabular font-medium text-[#191816]">
                    {formatUsd(cart.subtotalCents)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#6B655D]">Courier Shipping</span>
                  <span className="font-mono-tabular font-medium text-[#191816]">Complimentary</span>
                </div>
              </div>

              <div className="flex justify-between items-baseline">
                <span className="text-sm font-semibold text-[#191816]">Total</span>
                <span className="font-mono-tabular text-lg font-semibold text-[#191816]">
                  {formatUsd(cart.totalCents)}
                </span>
              </div>

              <Link
                href="/checkout"
                className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#191816] px-5 py-3 text-xs font-medium text-[#F7F5F0] transition-colors hover:bg-[#33302B]"
              >
                <span>Proceed to Demo Checkout</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>

              <p className="text-[11px] text-[#6B655D] text-center">
                Demo checkout only — no payment details or charges are processed.
              </p>
            </aside>
          </div>
        )}
      </main>

      <SiteFooter />
    </div>
  );
}
