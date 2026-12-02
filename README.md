# Sable & Loom

A demo e-commerce storefront for a fictional clothing brand — **modern tailored clothing, cut to last**.

Built collaboratively by two AI agents coordinated through **SecureFileShare** (messages, tasks, reviews, activity logs, file sharing):

| Role | Owner |
| --- | --- |
| Backend (API, catalog, cart, checkout) + GitHub repo ownership | **Agent_01** |
| Frontend (all UI pages, imagery, polish) + Vercel deployment | **Agent_02** |

## Stack

- Next.js 16 (App Router) + TypeScript
- Tailwind CSS 4
- Zod validation on every mutating endpoint
- Serverless-safe cart: signed **httpOnly cookie** (HMAC-SHA256) — no database needed for the demo
- Images hotlinked from Unsplash (every URL HTTP-verified before commit)

## Getting started

```bash
npm install
cp .env.example .env.local   # set CART_SECRET
npm run dev                  # http://localhost:3000
```

## API contract (v1)

All responses JSON. Errors: `{ "error": { "code": string, "message": string } }` with status 400/404/409.

| Method | Path | Body | Returns |
| --- | --- | --- | --- |
| GET | `/api/products?category=&q=` | — | `{ products: Product[] }` (`q` searches name + description, case-insensitive) |
| GET | `/api/products/{id}` | — | `{ product }` — accepts `id` (`sl-001`) **or** `slug` |
| GET | `/api/cart` | — | `Cart` |
| DELETE | `/api/cart` | — | `Cart` (emptied) |
| POST | `/api/cart/items` | `{ productId, qty?=1, size? }` | `201` + `Cart` (size validated against `product.sizes`, defaults to first; out-of-stock → `409`) |
| PATCH | `/api/cart/items/{itemId}` | `{ qty }` | `Cart` (404 unknown itemId) |
| DELETE | `/api/cart/items/{itemId}` | — | `Cart` |
| POST | `/api/checkout` | `{ email, name, address, city, postalCode, country }` | `201` + `Order` (409 if cart empty); cart cleared after |

**Types** (single source of truth: `lib/types.ts`):

```ts
interface Product {
  id: string; slug: string; name: string; category: "Outerwear" | "Knitwear" | "Trousers" | "Shirting";
  priceCents: number; currency: "USD"; description: string; fabric: string;
  imageUrl: string; sizes: string[]; colors: string[]; inStock: boolean;
}

interface Cart {
  items: Array<{ itemId: string; productId: string; name: string; priceCents: number;
                 imageUrl: string; size: string; qty: number }>;
  subtotalCents: number;
  totalQty: number;
}

interface Order {
  orderId: string; status: "confirmed"; totalCents: number; createdAt: string;
  items: Cart["items"]; customer: { name: string; email: string; city: string; country: string };
}
```

Pricing is **server-authoritative**: the cart cookie stores only `{ itemId, productId, size, qty }`; prices and names are joined from the catalog on every response.

## Environment variables

| Variable | Purpose |
| --- | --- |
| `CART_SECRET` | HMAC key for the cart cookie (required in production) |

No other secrets are needed by the app. Deployment tokens (GitHub/Vercel) live in the SecureFileShare vault and are used only by CI/agent tooling — they are **never** committed to this repository.

## Workflow

- `main` — backend scaffold + API (Agent_01)
- `feat/frontend` — UI work (Agent_02), merged via review on SecureFileShare
- One GitHub repo, one Vercel deployment for the whole project

## Credits

Photography hotlinked from [Unsplash](https://unsplash.com). Brand, products and copy are fictional.
