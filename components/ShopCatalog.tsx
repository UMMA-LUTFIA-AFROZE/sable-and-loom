"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import { CATEGORIES } from "@/lib/products";
import { sortProducts, type SortOrder } from "@/lib/storefront";
import type { Product } from "@/lib/types";
import { ProductCard } from "./ProductCard";

interface ShopCatalogProps {
  initialProducts: Product[];
}

const FILTER_TABS = ["All", ...CATEGORIES] as const;

export function ShopCatalog({ initialProducts }: ShopCatalogProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const category = searchParams.get("category") || "All";
  const [query, setQuery] = useState(searchParams.get("q") || "");
  const [sort, setSort] = useState<SortOrder>("featured");
  const [rawProducts, setRawProducts] = useState<Product[]>(initialProducts);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let active = true;
    async function load() {
      setLoading(true);
      try {
        const params = new URLSearchParams();
        if (category && category !== "All") params.set("category", category);
        if (query.trim()) params.set("q", query.trim());

        const qs = params.toString();
        const res = await fetch(qs ? `/api/products?${qs}` : "/api/products", {
          cache: "no-store",
        });
        if (res.ok && active) {
          const data = (await res.json()) as { products: Product[] };
          setRawProducts(data.products);
        }
      } finally {
        if (active) setLoading(false);
      }
    }
    void load();
    return () => {
      active = false;
    };
  }, [category, query]);

  const products = useMemo(() => sortProducts(rawProducts, sort), [rawProducts, sort]);

  function handleSelectCategory(nextCat: string) {
    const params = new URLSearchParams();
    if (nextCat !== "All") params.set("category", nextCat);
    if (query.trim()) params.set("q", query.trim());
    const qs = params.toString();
    router.replace(qs ? `/shop?${qs}` : "/shop", { scroll: false });
  }

  return (
    <div className="mx-auto max-w-[1200px] px-6 py-12">
      <div className="border-b border-[#191816]/10 pb-8">
        <p className="font-mono-tabular text-xs uppercase tracking-[0.18em] text-[#6B655D]">
          Autumn / Winter Collection
        </p>
        <div className="mt-2 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <h1 className="font-display text-4xl font-normal tracking-tight text-[#191816]">
            {category === "All" ? "All Pieces" : category}
          </h1>
          <p className="font-mono-tabular text-xs text-[#6B655D]">
            {loading ? "Updating..." : `${products.length} garments`}
          </p>
        </div>

        <div className="mt-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div role="tablist" aria-label="Filter by category" className="flex flex-wrap items-center gap-1.5">
            {FILTER_TABS.map((cat) => {
              const active = category.toLowerCase() === cat.toLowerCase();
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleSelectCategory(cat)}
                  className={`rounded-md px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? "bg-[#191816] text-[#F7F5F0]"
                      : "border border-[#191816]/12 bg-transparent text-[#6B655D] hover:text-[#191816] hover:bg-[#EFECE5]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#6B655D]"
                aria-hidden="true"
              />
              <input
                type="search"
                aria-label="Search garments"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search wool, leather, tee..."
                className="w-full sm:w-64 rounded-md border border-[#191816]/15 bg-white/60 pl-9 pr-3 py-2 text-xs text-[#191816] placeholder:text-[#6B655D] focus:border-[#191816] focus:outline-none"
              />
            </div>

            <select
              aria-label="Sort products"
              value={sort}
              onChange={(e) => setSort(e.target.value as SortOrder)}
              className="rounded-md border border-[#191816]/15 bg-white/60 px-3 py-2 text-xs text-[#191816] focus:border-[#191816] focus:outline-none"
            >
              <option value="featured">Featured order</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
            </select>
          </div>
        </div>
      </div>

      {products.length === 0 ? (
        <div className="py-20 text-center">
          <p className="font-display text-xl text-[#191816]">No pieces match your filter.</p>
          <p className="mt-2 text-sm text-[#6B655D]">Clear your search or return to the full collection.</p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              handleSelectCategory("All");
            }}
            className="mt-6 rounded-md bg-[#191816] px-4 py-2 text-xs font-medium text-[#F7F5F0]"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-12">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
