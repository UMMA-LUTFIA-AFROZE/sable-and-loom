import { notFound } from "next/navigation";
import { ProductDetailView } from "@/components/ProductDetailView";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { getProduct, PRODUCTS } from "@/lib/products";

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = getProduct(id);
  if (!product) {
    notFound();
  }

  const related = PRODUCTS.filter((p) => p.id !== product.id && p.inStock).slice(0, 3);

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F5F0] text-[#191816]">
      <SiteHeader />
      <main className="flex-1">
        <ProductDetailView product={product} related={related} />
      </main>
      <SiteFooter />
    </div>
  );
}
