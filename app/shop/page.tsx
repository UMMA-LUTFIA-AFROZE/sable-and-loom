import { Suspense } from "react";
import { ShopCatalog } from "@/components/ShopCatalog";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { PRODUCTS } from "@/lib/products";

export default function ShopPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F7F5F0] text-[#191816]">
      <SiteHeader />
      <main className="flex-1">
        <Suspense
          fallback={
            <div className="mx-auto max-w-[1200px] px-6 py-16 text-sm text-[#6B655D]">
              Loading collection...
            </div>
          }
        >
          <ShopCatalog initialProducts={PRODUCTS} />
        </Suspense>
      </main>
      <SiteFooter />
    </div>
  );
}
