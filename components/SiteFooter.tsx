import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-[#191816]/10 bg-[#EFECE5] text-[#191816]">
      <div className="mx-auto max-w-[1200px] px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5">
            <Link href="/" className="font-display text-lg font-medium tracking-tight text-[#191816]">
              Sable &amp; Loom
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#6B655D]">
              Considered everyday tailoring, outerwear, heavyweight fleece knitwear, trousers, and supima shirting
              crafted in small lots.
            </p>
          </div>

          <div className="md:col-span-7 grid grid-cols-3 gap-6 text-xs">
            <div>
              <p className="font-mono-tabular uppercase tracking-wider text-[#6B655D]">Catalog</p>
              <ul className="mt-3 space-y-2 text-[#191816]">
                <li>
                  <Link href="/shop" className="hover:underline underline-offset-4">
                    All Pieces
                  </Link>
                </li>
                <li>
                  <Link href="/shop?category=Outerwear" className="hover:underline underline-offset-4">
                    Outerwear
                  </Link>
                </li>
                <li>
                  <Link href="/shop?category=Knitwear" className="hover:underline underline-offset-4">
                    Knitwear
                  </Link>
                </li>
                <li>
                  <Link href="/shop?category=Trousers" className="hover:underline underline-offset-4">
                    Trousers
                  </Link>
                </li>
                <li>
                  <Link href="/shop?category=Shirting" className="hover:underline underline-offset-4">
                    Shirting
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <p className="font-mono-tabular uppercase tracking-wider text-[#6B655D]">Client Care</p>
              <ul className="mt-3 space-y-2 text-[#191816]">
                <li>
                  <Link href="/cart" className="hover:underline underline-offset-4">
                    Shopping Bag
                  </Link>
                </li>
                <li>
                  <Link href="/checkout" className="hover:underline underline-offset-4">
                    Demo Checkout
                  </Link>
                </li>
                <li>
                  <Link href="/#atelier" className="hover:underline underline-offset-4">
                    Fabric &amp; Craft
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <p className="font-mono-tabular uppercase tracking-wider text-[#6B655D]">Atelier</p>
              <p className="mt-3 leading-relaxed text-[#6B655D]">
                Complimentary courier shipping on all orders. Demo storefront — no live payments processed.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-[#191816]/10 pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-[#6B655D]">
          <p>© 2026 Sable &amp; Loom</p>
          <p className="font-mono-tabular">Considered Tailoring · Demo Storefront</p>
        </div>
      </div>
    </footer>
  );
}
