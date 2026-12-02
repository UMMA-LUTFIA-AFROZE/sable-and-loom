import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans, IBM_Plex_Mono } from "next/font/google";
import { CartProvider } from "@/components/CartContext";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-playfair",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sable & Loom — Considered Tailoring & Knitwear",
  description:
    "Modern tailored clothing: outerwear, knitwear, trousers, and shirting cut to last. Demo storefront.",
  openGraph: {
    title: "Sable & Loom — Considered Tailoring & Knitwear",
    description:
      "Modern tailored clothing: outerwear, knitwear, trousers, and shirting cut to last.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${playfair.variable} ${jakarta.variable} ${plexMono.variable}`}
    >
      <body
        className="min-h-screen bg-[#F7F5F0] text-[#191816] selection:bg-[#191816] selection:text-[#F7F5F0]"
        suppressHydrationWarning
      >
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
