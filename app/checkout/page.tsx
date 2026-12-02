"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { useCart } from "@/components/CartContext";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { extractApiError, formatUsd, validateCheckoutForm } from "@/lib/storefront";
import type { Order } from "@/lib/types";

export default function CheckoutPage() {
  const { cart, refreshCart } = useCart();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [country, setCountry] = useState("United States");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmedOrder, setConfirmedOrder] = useState<(Order & { fullAddress?: string; postalCode?: string }) | null>(
    null
  );

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const validationErr = validateCheckoutForm({
      name,
      email,
      address,
      city,
      postalCode,
      country,
    });
    if (validationErr) {
      setError(validationErr);
      return;
    }

    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          address: address.trim(),
          city: city.trim(),
          postalCode: postalCode.trim(),
          country: country.trim(),
        }),
      });
      const data = (await res.json()) as Order | { error?: unknown };
      if (!res.ok) {
        setError(extractApiError(data, "Unable to place demo order."));
        return;
      }
      setConfirmedOrder({
        ...(data as Order),
        fullAddress: address.trim(),
        postalCode: postalCode.trim(),
      });
      await refreshCart();
    } catch {
      setError("Network error while submitting demo checkout.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F5F0] text-[#191816]">
      <SiteHeader />

      <main className="flex-1 mx-auto w-full max-w-[1200px] px-6 py-12">
        {confirmedOrder ? (
          <div className="mx-auto max-w-xl rounded-md border border-[#191816]/12 bg-[#EFECE5] p-8 space-y-6">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="h-6 w-6 text-[#191816] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="font-mono-tabular text-xs uppercase tracking-wider text-[#6B655D]">
                  Demo Order Confirmed
                </p>
                <h1 className="mt-1 font-display text-3xl font-normal text-[#191816]">
                  Order {confirmedOrder.orderId}
                </h1>
                <p className="mt-2 text-sm text-[#4C4741]">
                  Confirmation prepared for {confirmedOrder.customer.name} ({confirmedOrder.customer.email}). No real
                  payment was processed.
                </p>
              </div>
            </div>

            <div className="border-t border-b border-[#191816]/10 py-4 space-y-2 text-xs">
              {confirmedOrder.items.map((item) => (
                <div key={item.itemId} className="flex justify-between gap-4">
                  <span className="text-[#191816]">
                    {item.qty} × {item.name} ({item.size})
                  </span>
                  <span className="font-mono-tabular text-[#191816]">
                    {formatUsd(item.priceCents * item.qty)}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex justify-between items-baseline text-sm">
              <span className="font-semibold text-[#191816]">Demo Total</span>
              <span className="font-mono-tabular text-lg font-semibold text-[#191816]">
                {formatUsd(confirmedOrder.totalCents)}
              </span>
            </div>

            <div className="text-xs text-[#6B655D]">
              Shipping to:{" "}
              {confirmedOrder.fullAddress ? `${confirmedOrder.fullAddress}, ` : ""}
              {confirmedOrder.customer.city}{" "}
              {confirmedOrder.postalCode ? `${confirmedOrder.postalCode}, ` : ""}
              {confirmedOrder.customer.country}
            </div>

            <Link
              href="/shop"
              className="inline-flex items-center justify-center rounded-md bg-[#191816] px-5 py-2.5 text-xs font-medium text-[#F7F5F0] hover:bg-[#33302B]"
            >
              Continue Exploring Collection
            </Link>
          </div>
        ) : (
          <>
            <Link
              href="/cart"
              className="inline-flex items-center gap-2 text-xs text-[#6B655D] hover:text-[#191816]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Return to bag</span>
            </Link>

            <div className="mt-6 border-b border-[#191816]/10 pb-6">
              <p className="font-mono-tabular text-xs uppercase tracking-[0.18em] text-[#6B655D]">
                Simulated Order Flow · No Real Payments
              </p>
              <h1 className="mt-2 font-display text-3xl md:text-4xl font-normal tracking-tight text-[#191816]">
                Demo Checkout
              </h1>
            </div>

            {cart.items.length === 0 ? (
              <div className="py-16">
                <p className="text-sm text-[#6B655D]">Your bag is empty. Add garments before checking out.</p>
                <Link
                  href="/shop"
                  className="mt-4 inline-flex rounded-md bg-[#191816] px-4 py-2 text-xs font-medium text-[#F7F5F0]"
                >
                  Browse Collection
                </Link>
              </div>
            ) : (
              <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                <form onSubmit={handleSubmit} className="lg:col-span-7 space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="co-name"
                        className="block font-mono-tabular text-[11px] uppercase tracking-wider text-[#6B655D] mb-1.5"
                      >
                        Full Name
                      </label>
                      <input
                        id="co-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Clara Vance"
                        className="w-full rounded-md border border-[#191816]/15 bg-white/70 px-3.5 py-2.5 text-sm text-[#191816] focus:border-[#191816] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="co-email"
                        className="block font-mono-tabular text-[11px] uppercase tracking-wider text-[#6B655D] mb-1.5"
                      >
                        Email
                      </label>
                      <input
                        id="co-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="clara@example.com"
                        className="w-full rounded-md border border-[#191816]/15 bg-white/70 px-3.5 py-2.5 text-sm text-[#191816] focus:border-[#191816] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="co-address"
                      className="block font-mono-tabular text-[11px] uppercase tracking-wider text-[#6B655D] mb-1.5"
                    >
                      Street Address
                    </label>
                    <input
                      id="co-address"
                      type="text"
                      required
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="412 Mercer Street, Apt 4B"
                      className="w-full rounded-md border border-[#191816]/15 bg-white/70 px-3.5 py-2.5 text-sm text-[#191816] focus:border-[#191816] focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label
                        htmlFor="co-city"
                        className="block font-mono-tabular text-[11px] uppercase tracking-wider text-[#6B655D] mb-1.5"
                      >
                        City
                      </label>
                      <input
                        id="co-city"
                        type="text"
                        required
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="New York"
                        className="w-full rounded-md border border-[#191816]/15 bg-white/70 px-3.5 py-2.5 text-sm text-[#191816] focus:border-[#191816] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="co-postal"
                        className="block font-mono-tabular text-[11px] uppercase tracking-wider text-[#6B655D] mb-1.5"
                      >
                        Postal Code
                      </label>
                      <input
                        id="co-postal"
                        type="text"
                        required
                        value={postalCode}
                        onChange={(e) => setPostalCode(e.target.value)}
                        placeholder="10013"
                        className="w-full rounded-md border border-[#191816]/15 bg-white/70 px-3.5 py-2.5 text-sm text-[#191816] focus:border-[#191816] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="co-country"
                        className="block font-mono-tabular text-[11px] uppercase tracking-wider text-[#6B655D] mb-1.5"
                      >
                        Country
                      </label>
                      <input
                        id="co-country"
                        type="text"
                        required
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                        className="w-full rounded-md border border-[#191816]/15 bg-white/70 px-3.5 py-2.5 text-sm text-[#191816] focus:border-[#191816] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="rounded-md border border-[#191816]/12 bg-[#EFECE5] px-4 py-3 text-xs text-[#4C4741]">
                    Demo mode notice: No credit card is requested and no real payment is collected.
                  </div>

                  {error && (
                    <div
                      role="alert"
                      className="rounded-md border border-red-700/30 bg-red-50 px-4 py-2.5 text-xs text-red-800"
                    >
                      {error}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full rounded-md bg-[#191816] px-6 py-3.5 text-sm font-medium text-[#F7F5F0] transition-colors hover:bg-[#33302B] disabled:opacity-50"
                  >
                    {submitting ? "Confirming Demo Order..." : `Place Demo Order — ${formatUsd(cart.totalCents)}`}
                  </button>
                </form>

                <aside className="lg:col-span-5 rounded-md border border-[#191816]/10 bg-[#EFECE5] p-6 space-y-4">
                  <h2 className="text-sm font-semibold text-[#191816]">Bag Summary</h2>
                  <div className="divide-y divide-[#191816]/10">
                    {cart.items.map((item) => (
                      <div key={item.itemId} className="py-3 flex justify-between gap-4 text-xs">
                        <div>
                          <p className="font-medium text-[#191816]">{item.name}</p>
                          <p className="text-[#6B655D]">
                            Size {item.size} · Qty {item.qty}
                          </p>
                        </div>
                        <span className="font-mono-tabular text-[#191816]">
                          {formatUsd(item.priceCents * item.qty)}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="border-t border-[#191816]/10 pt-3 space-y-2 text-xs">
                    <div className="flex justify-between">
                      <span className="text-[#6B655D]">Subtotal</span>
                      <span className="font-mono-tabular">{formatUsd(cart.subtotalCents)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#6B655D]">Shipping</span>
                      <span className="font-mono-tabular">Complimentary</span>
                    </div>
                    <div className="flex justify-between pt-2 border-t border-[#191816]/10 text-sm font-semibold">
                      <span>Total</span>
                      <span className="font-mono-tabular">{formatUsd(cart.totalCents)}</span>
                    </div>
                  </div>
                </aside>
              </div>
            )}
          </>
        )}
      </main>

      <SiteFooter />
    </div>
  );
}
