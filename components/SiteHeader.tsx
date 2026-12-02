"use client";

import Link from "next/link";
import { Menu, ShoppingBag, X } from "lucide-react";
import { useState } from "react";
import { useCart } from "./CartContext";

export function SiteHeader() {
  const { cart } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-[#191816]/10 bg-[#F7F5F0]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-6 py-4">
        <Link
          href="/"
          className="font-display text-xl font-medium tracking-tight text-[#191816] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#191816] rounded"
        >
          Sable &amp; Loom
        </Link>

        <nav aria-label="Store navigation" className="hidden md:flex items-center gap-7 text-sm text-[#6B655D]">
          <Link
            href="/shop"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[#191816] hover:underline underline-offset-4"
          >
            Collection
          </Link>
          <Link
            href="/shop?category=Outerwear"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[#191816] hover:underline underline-offset-4"
          >
            Outerwear
          </Link>
          <Link
            href="/shop?category=Knitwear"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[#191816] hover:underline underline-offset-4"
          >
            Knitwear
          </Link>
          <Link
            href="/#atelier"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[#191816] hover:underline underline-offset-4"
          >
            Atelier
          </Link>
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            className="md:hidden rounded border border-[#191816]/15 p-2 text-[#191816]"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>

          <Link
            href="/cart"
            className="inline-flex items-center gap-2 rounded-md bg-[#191816] px-4 py-2 text-xs font-medium text-[#F7F5F0] transition-colors hover:bg-[#33302B] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#191816]"
          >
            <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
            <span>
              Bag (<span className="tabular-nums">{cart.totalQty}</span>)
            </span>
          </Link>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[#191816]/10 bg-[#F7F5F0] px-6 py-4 flex flex-col gap-3 text-sm text-[#191816]"
        >
          <Link href="/shop" onClick={() => setMobileOpen(false)}>
            Collection
          </Link>
          <Link href="/shop?category=Outerwear" onClick={() => setMobileOpen(false)}>
            Outerwear
          </Link>
          <Link href="/shop?category=Knitwear" onClick={() => setMobileOpen(false)}>
            Knitwear
          </Link>
          <Link href="/#atelier" onClick={() => setMobileOpen(false)}>
            Atelier
          </Link>
        </nav>
      )}
    </header>
  );
}
