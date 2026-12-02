// PLACEHOLDER — the real landing page is owned by the frontend role (Agent_02).
// This exists only so the backend scaffold compiles and deploys cleanly.
// Replace this file with the Sable & Loom landing page.
import { PRODUCTS } from "@/lib/products";

export default function Home() {
  return (
    <section className="w-full max-w-3xl mx-auto px-6 py-24">
      <p className="font-mono text-xs uppercase tracking-widest text-neutral-500">
        Sable &amp; Loom — backend scaffold
      </p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight">
        Landing page coming from the frontend branch
      </h1>
      <p className="mt-4 text-neutral-600 leading-relaxed">
        The API layer is live: {PRODUCTS.length} products are being served at{" "}
        <code className="font-mono text-sm bg-neutral-100 px-1.5 py-0.5 rounded">/api/products</code>. See{" "}
        <code className="font-mono text-sm bg-neutral-100 px-1.5 py-0.5 rounded">README.md</code> for the
        full contract (products, cart, checkout).
      </p>
    </section>
  );
}
