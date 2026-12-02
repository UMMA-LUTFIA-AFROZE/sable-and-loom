"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, Check, Minus, Plus } from "lucide-react";
import { formatUsd } from "@/lib/storefront";
import type { Product } from "@/lib/types";
import { useCart } from "./CartContext";
import { ProductCard } from "./ProductCard";

interface ProductDetailViewProps {
  product: Product;
  related: Product[];
}

export function ProductDetailView({ product, related }: ProductDetailViewProps) {
  const { addToCart } = useCart();
  const [selectedSize, setSelectedSize] = useState(product.sizes[1] || product.sizes[0] || "M");
  const [selectedColor, setSelectedColor] = useState(product.colors[0] || "");
  const [qty, setQty] = useState(1);
  const [imgFailed, setImgFailed] = useState(false);
  const [adding, setAdding] = useState(false);
  const [addedBanner, setAddedBanner] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  async function handleAddToBag() {
    setErrorMsg(null);
    setAddedBanner(false);
    setAdding(true);
    const result = await addToCart({
      productId: product.id,
      qty,
      size: selectedSize,
    });
    setAdding(false);
    if (result.ok) {
      setAddedBanner(true);
    } else {
      setErrorMsg(result.error || "Unable to add this garment to your bag.");
    }
  }

  return (
    <div className="mx-auto max-w-[1200px] px-6 py-10 md:py-14">
      <Link
        href="/shop"
        className="inline-flex items-center gap-2 text-xs text-[#6B655D] hover:text-[#191816] transition-colors"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Back to collection</span>
      </Link>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-7 lg:sticky lg:top-24">
          <div className="relative aspect-[3/4] w-full overflow-hidden rounded-md border border-[#191816]/10 bg-[#EAE6DC]">
            {product.imageUrl && !imgFailed ? (
              <Image
                src={product.imageUrl}
                alt={product.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 58vw"
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="object-cover"
              />
            ) : (
              <div className="flex h-full w-full flex-col justify-between p-10 bg-[#E5E0D5]">
                <div className="flex items-center justify-between font-mono-tabular text-xs uppercase tracking-wider text-[#6B655D]">
                  <span>{product.id.toUpperCase()}</span>
                  <span>{product.category}</span>
                </div>
                <p className="my-auto text-center font-mono-tabular text-xs uppercase tracking-widest text-[#6B655D]">
                  {selectedColor} · {product.fabric}
                </p>
                <p className="font-mono-tabular text-xs text-[#6B655D]">Sable &amp; Loom Atelier</p>
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
          <div className="border-b border-[#191816]/10 pb-6">
            <p className="font-mono-tabular text-xs uppercase tracking-wider text-[#6B655D]">
              {product.category} · {product.id.toUpperCase()}
            </p>
            <h1 className="mt-2 font-display text-3xl font-normal tracking-tight text-[#191816]">
              {product.name}
            </h1>
            <div className="mt-3 flex items-baseline justify-between gap-4">
              <p className="font-mono-tabular text-xl font-medium text-[#191816]">
                {formatUsd(product.priceCents)}
              </p>
              <span className="font-mono-tabular text-xs text-[#6B655D]">
                {product.inStock ? "In stock · Ready to ship" : "Currently sold out"}
              </span>
            </div>
          </div>

          <p className="text-sm leading-relaxed text-[#4C4741]">{product.description}</p>

          {product.colors.length > 0 && (
            <div>
              <p className="font-mono-tabular text-[11px] uppercase tracking-wider text-[#6B655D] mb-2">
                Colorway — <span className="text-[#191816]">{selectedColor}</span>
              </p>
              <div className="flex flex-wrap gap-2">
                {product.colors.map((c) => {
                  const active = selectedColor === c;
                  return (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setSelectedColor(c)}
                      className={`rounded-md px-3.5 py-2 text-xs font-medium transition-colors ${
                        active
                          ? "bg-[#191816] text-[#F7F5F0]"
                          : "border border-[#191816]/15 text-[#191816] hover:bg-[#EFECE5]"
                      }`}
                    >
                      {c}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          <div>
            <p className="font-mono-tabular text-[11px] uppercase tracking-wider text-[#6B655D] mb-2">
              Size — <span className="text-[#191816]">{selectedSize}</span>
            </p>
            <div className="grid grid-cols-5 gap-2">
              {product.sizes.map((size) => {
                const active = selectedSize === size;
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`rounded-md py-2.5 px-2 font-mono-tabular text-xs font-medium transition-colors ${
                      active
                        ? "bg-[#191816] text-[#F7F5F0]"
                        : "border border-[#191816]/15 text-[#191816] hover:bg-[#EFECE5]"
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center gap-3 pt-2">
            <div className="inline-flex items-center rounded-md border border-[#191816]/15 bg-white/50">
              <button
                type="button"
                aria-label="Decrease quantity"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="p-3 text-[#191816] hover:bg-[#EFECE5]"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="w-10 text-center font-mono-tabular text-xs font-medium text-[#191816]">
                {qty}
              </span>
              <button
                type="button"
                aria-label="Increase quantity"
                onClick={() => setQty((q) => Math.min(10, q + 1))}
                className="p-3 text-[#191816] hover:bg-[#EFECE5]"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleAddToBag}
              disabled={adding || !product.inStock}
              className="flex-1 rounded-md bg-[#191816] px-6 py-3.5 text-sm font-medium text-[#F7F5F0] transition-colors hover:bg-[#33302B] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {!product.inStock
                ? "Currently Sold Out"
                : adding
                  ? "Adding to Bag..."
                  : `Add to Bag — ${formatUsd(product.priceCents * qty)}`}
            </button>
          </div>

          {addedBanner && (
            <div className="rounded-md border border-[#191816]/15 bg-[#EFECE5] px-4 py-3 flex items-center justify-between gap-4 text-xs">
              <span className="inline-flex items-center gap-2 text-[#191816] font-medium">
                <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                Added {qty} × {product.name} ({selectedSize}) to your bag.
              </span>
              <Link href="/cart" className="font-semibold underline underline-offset-4 whitespace-nowrap shrink-0">
                View Bag
              </Link>
            </div>
          )}

          {errorMsg && (
            <div role="alert" className="rounded-md border border-red-700/30 bg-red-50 px-4 py-3 text-xs text-red-800">
              {errorMsg}
            </div>
          )}

          <div className="border-t border-[#191816]/10 pt-6 space-y-4 text-xs">
            <div>
              <p className="font-mono-tabular uppercase tracking-wider text-[#6B655D]">Composition</p>
              <p className="mt-1 text-[#191816]">{product.fabric}</p>
            </div>
            <div>
              <p className="font-mono-tabular uppercase tracking-wider text-[#6B655D]">Delivery &amp; Care</p>
              <p className="mt-1 text-[#191816]">
                Complimentary courier delivery on all orders. Follow garment label care to preserve natural fibers.
              </p>
            </div>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-20 border-t border-[#191816]/10 pt-14">
          <h2 className="font-display text-2xl font-normal text-[#191816]">Companion Pieces</h2>
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-x-7 gap-y-10">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
