"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Check, Plus } from "lucide-react";
import { formatUsd } from "@/lib/storefront";
import type { Product } from "@/lib/types";
import { useCart } from "./CartContext";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const [imgFailed, setImgFailed] = useState(false);
  const [added, setAdded] = useState(false);
  const [adding, setAdding] = useState(false);

  async function handleQuickAdd(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    if (!product.inStock) return;
    setAdding(true);
    const result = await addToCart({
      productId: product.id,
      qty: 1,
      size: product.sizes[1] || product.sizes[0],
    });
    setAdding(false);
    if (result.ok) {
      setAdded(true);
      setTimeout(() => setAdded(false), 1400);
    }
  }

  return (
    <article className="group flex flex-col transition-transform duration-200 hover:-translate-y-0.5">
      <Link
        href={`/products/${product.slug}`}
        className="relative block aspect-[3/4] w-full overflow-hidden rounded-md border border-[#191816]/10 bg-[#EAE6DC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#191816]"
      >
        {product.imageUrl && !imgFailed ? (
          <Image
            src={product.imageUrl}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
        ) : (
          <div className="flex h-full w-full flex-col justify-between p-6 bg-[#E5E0D5]">
            <div className="flex items-center justify-between font-mono-tabular text-[11px] uppercase tracking-wider text-[#6B655D]">
              <span>{product.id.toUpperCase()}</span>
              <span>{product.category}</span>
            </div>
            <p className="my-auto text-center font-mono-tabular text-[11px] uppercase tracking-widest text-[#6B655D]">
              {product.colors[0] || product.category} Study
            </p>
            <p className="font-mono-tabular text-[11px] text-[#6B655D] truncate">{product.fabric}</p>
          </div>
        )}

        <button
          type="button"
          onClick={handleQuickAdd}
          disabled={adding || !product.inStock}
          aria-label={product.inStock ? `Quick add ${product.name} to bag` : `${product.name} is sold out`}
          className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-md border border-[#191816]/15 bg-[#F7F5F0]/95 px-3 py-1.5 text-xs font-medium text-[#191816] shadow-sm transition-colors hover:bg-[#191816] hover:text-[#F7F5F0] disabled:cursor-not-allowed disabled:bg-[#EFECE5]/95 disabled:text-[#6B655D]"
        >
          {!product.inStock ? (
            <span>Sold out</span>
          ) : added ? (
            <>
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Added</span>
            </>
          ) : (
            <>
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{adding ? "Adding..." : "Quick add"}</span>
            </>
          )}
        </button>
      </Link>

      <div className="mt-3.5 flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="font-mono-tabular text-[11px] uppercase tracking-wider text-[#6B655D]">
            {product.category}
          </p>
          <h3 className="mt-1 text-base font-semibold text-[#191816] leading-snug">
            <Link href={`/products/${product.slug}`} className="hover:underline underline-offset-4">
              {product.name}
            </Link>
          </h3>
          <p className="mt-0.5 text-xs text-[#6B655D]">{product.colors.join(" · ")}</p>
        </div>
        <p className="font-mono-tabular text-[15px] font-medium text-[#191816] whitespace-nowrap shrink-0 pt-4">
          {formatUsd(product.priceCents)}
        </p>
      </div>
    </article>
  );
}
