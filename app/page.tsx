import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ProductCard } from "@/components/ProductCard";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { PRODUCTS } from "@/lib/products";

const HERO_IMAGE_URL =
  "https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=1400&q=85";

const FEATURED_IDS = ["sl-002", "sl-001", "sl-004", "sl-007", "sl-009", "sl-012"];

export default function HomePage() {
  const featured = FEATURED_IDS.map((id) => PRODUCTS.find((p) => p.id === id)).filter(
    (p): p is NonNullable<typeof p> => Boolean(p)
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F5F0] text-[#191816]">
      <SiteHeader />

      <main className="flex-1">
        <section className="mx-auto max-w-[1200px] px-6 pt-10 pb-16 md:pt-14 md:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-between py-2">
              <div>
                <p className="font-mono-tabular text-xs uppercase tracking-[0.2em] text-[#6B655D]">
                  Autumn / Winter Collection
                </p>
                <h1 className="mt-4 font-display text-[clamp(2.25rem,4vw,3.5rem)] font-normal leading-[1.08] tracking-tight text-[#191816] [text-wrap:balance]">
                  Considered tailoring for quiet permanence.
                </h1>
                <p className="mt-5 max-w-[46ch] text-base leading-relaxed text-[#6B655D]">
                  Brushed virgin wool coats, full-grain lambskin, heavyweight organic fleece, and supima shirting cut
                  in small numbered runs.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <Link
                    href="/shop"
                    className="inline-flex items-center gap-2 rounded-md bg-[#191816] px-5 py-3 text-sm font-medium text-[#F7F5F0] transition-colors hover:bg-[#33302B] whitespace-nowrap shrink-0"
                  >
                    <span>Explore Collection</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/shop?category=Outerwear"
                    className="inline-flex items-center rounded-md border border-[#191816]/15 px-5 py-3 text-sm font-medium text-[#191816] transition-colors hover:bg-[#EFECE5] whitespace-nowrap shrink-0"
                  >
                    Shop Outerwear
                  </Link>
                </div>
              </div>

              <div className="mt-10 border-t border-[#191816]/10 pt-5 grid grid-cols-3 gap-4 text-xs">
                <div>
                  <p className="font-mono-tabular text-[#6B655D]">Categories</p>
                  <p className="mt-1 font-medium text-[#191816]">Four Silhouettes</p>
                </div>
                <div>
                  <p className="font-mono-tabular text-[#6B655D]">Courier</p>
                  <p className="mt-1 font-medium text-[#191816]">Complimentary</p>
                </div>
                <div>
                  <p className="font-mono-tabular text-[#6B655D]">Catalog</p>
                  <p className="mt-1 font-mono-tabular font-medium text-[#191816]">{PRODUCTS.length} pieces</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 relative min-h-[380px] lg:min-h-[520px] overflow-hidden rounded-md border border-[#191816]/10 bg-[#EAE6DC]">
              <Image
                src={HERO_IMAGE_URL}
                alt="Sable & Loom Autumn Winter tailored coats and garments on atelier rail"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 60vw"
                referrerPolicy="no-referrer"
                className="object-cover"
              />
            </div>
          </div>
        </section>

        <section className="border-t border-[#191816]/10 py-16 md:py-20">
          <div className="mx-auto max-w-[1200px] px-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="font-mono-tabular text-xs uppercase tracking-[0.18em] text-[#6B655D]">
                  Curated Silhouettes
                </p>
                <h2 className="mt-2 font-display text-3xl font-normal tracking-tight text-[#191816]">
                  Featured Collection
                </h2>
              </div>
              <Link
                href="/shop"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#191816] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
              >
                <span>View all {PRODUCTS.length} pieces</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-12">
              {featured.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>

        <section id="atelier" className="border-t border-[#191816]/10 bg-[#EFECE5] py-16 md:py-20">
          <div className="mx-auto max-w-[1200px] px-6 grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
            <div className="md:col-span-5">
              <p className="font-mono-tabular text-xs uppercase tracking-[0.18em] text-[#6B655D]">
                The Atelier Standard
              </p>
              <h2 className="mt-2 font-display text-3xl font-normal tracking-tight text-[#191816] [text-wrap:balance]">
                Natural fibers cut to wear in, never out.
              </h2>
            </div>

            <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-8">
              <div>
                <p className="font-mono-tabular text-xs text-[#6B655D]">01</p>
                <h3 className="mt-2 text-sm font-semibold text-[#191816]">Brushed Wool &amp; Lambskin</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#6B655D]">
                  Virgin wool blends, cupro-viscose satin, and full-grain lambskin selected for drape and longevity.
                </p>
              </div>
              <div>
                <p className="font-mono-tabular text-xs text-[#6B655D]">02</p>
                <h3 className="mt-2 text-sm font-semibold text-[#191816]">400gsm Fleece &amp; Supima</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#6B655D]">
                  Garment-washed organic fleece and 220gsm supima jersey knitted for clean structure after every wash.
                </p>
              </div>
              <div>
                <p className="font-mono-tabular text-xs text-[#6B655D]">03</p>
                <h3 className="mt-2 text-sm font-semibold text-[#191816]">Selvedge &amp; Suiting</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#6B655D]">
                  Peached cotton twill, 12oz indigo denim, and pressed wool trousers tailored to move cleanly.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
