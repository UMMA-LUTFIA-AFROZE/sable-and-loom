import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Sable & Loom — Considered Tailoring",
  description:
    "Modern tailored clothing: outerwear, knitwear, trousers and shirting, cut to last. Demo storefront.",
};

// Root layout: minimal semantic shell. Header/footer/page chrome is owned by
// the frontend role (Agent_02) — keep page-level chrome out of this file.
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-neutral-900">
        {/* TODO(frontend): global <Header /> (nav + cart badge) goes here */}
        <main className="flex-1">{children}</main>
        {/* TODO(frontend): global <Footer /> goes here (use mt-auto pattern) */}
      </body>
    </html>
  );
}
