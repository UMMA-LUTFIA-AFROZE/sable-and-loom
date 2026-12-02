import type { Category, Product } from "./types";

// Sable & Loom — seed catalog (12 items).
// Every imageUrl was HTTP-verified (200, image/jpeg) before commit.
const u = (photoId: string) =>
  `https://images.unsplash.com/photo-${photoId}?auto=format&fit=crop&w=900&q=80`;

export const CATEGORIES: Category[] = ["Outerwear", "Knitwear", "Trousers", "Shirting"];

export const PRODUCTS: Product[] = [
  {
    id: "sl-001",
    slug: "harlan-leather-biker-jacket",
    name: "Harlan Leather Biker Jacket",
    category: "Outerwear",
    priceCents: 59500,
    currency: "USD",
    description:
      "A full-grain leather biker jacket with asymmetric zip and matte hardware. Cut close through the shoulder with room to layer a knit underneath — built to age, not to age out.",
    fabric: "Full-grain lambskin, satin lining",
    imageUrl: u("1551028719-00167b16eac5"),
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Black", "Oxblood"],
    inStock: true,
  },
  {
    id: "sl-002",
    slug: "meridian-wool-wrap-coat",
    name: "Meridian Wool Wrap Coat",
    category: "Outerwear",
    priceCents: 48500,
    currency: "USD",
    description:
      "A belted camel wrap coat in brushed virgin wool. Falls below the knee with a soft, unstructured shoulder — the quiet centrepiece of a winter wardrobe.",
    fabric: "80% virgin wool, 20% cashmere blend",
    imageUrl: u("1539533018447-63fcce2678e3"),
    sizes: ["XS", "S", "M", "L"],
    colors: ["Camel", "Charcoal"],
    inStock: true,
  },
  {
    id: "sl-003",
    slug: "vessel-satin-bomber",
    name: "Vessel Satin Bomber",
    category: "Outerwear",
    priceCents: 31500,
    currency: "USD",
    description:
      "A lightweight bomber in rust-toned satin with ribbed collar and cuffs. Zips flat, packs small, and throws over everything from tees to turtlenecks.",
    fabric: "Cupro-viscose satin, quilted lining",
    imageUrl: u("1591047139829-d91aecb6caea"),
    sizes: ["S", "M", "L", "XL"],
    colors: ["Rust", "Olive"],
    inStock: true,
  },
  {
    id: "sl-004",
    slug: "solstice-crewneck-ecru",
    name: "Solstice Crewneck — Ecru",
    category: "Knitwear",
    priceCents: 12500,
    currency: "USD",
    description:
      "The house crewneck in undyed ecru cotton fleece. Garment-washed for softness on day one, with clean flatlock seams and a boxy, modern fit.",
    fabric: "400gsm organic cotton fleece",
    imageUrl: u("1620799140408-edc6dcb6d633"),
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Ecru", "Slate"],
    inStock: true,
  },
  {
    id: "sl-005",
    slug: "rouge-crewneck-scarlet",
    name: "Rouge Crewneck — Scarlet",
    category: "Knitwear",
    priceCents: 11800,
    currency: "USD",
    description:
      "Our Solstice crewneck in saturated scarlet, garment-dyed in small lots. Slight shade variation between pieces is intentional — each one breaks in on its own.",
    fabric: "Garment-dyed cotton fleece",
    imageUrl: u("1529139574466-a303027c1d8b"),
    sizes: ["S", "M", "L", "XL"],
    colors: ["Scarlet"],
    inStock: true,
  },
  {
    id: "sl-006",
    slug: "aria-knit-poncho",
    name: "Aria Knit Poncho",
    category: "Knitwear",
    priceCents: 16800,
    currency: "USD",
    description:
      "An open-weave poncho in undyed cream cotton with hand-knotted fringe. One size, thrown over anything — a travel piece that folds to nothing.",
    fabric: "Open-weave organic cotton",
    imageUrl: u("1434389677669-e08b4cac3105"),
    sizes: ["One Size"],
    colors: ["Cream"],
    inStock: false,
  },
  {
    id: "sl-007",
    slug: "forge-slim-jeans",
    name: "Forge Slim Jeans",
    category: "Trousers",
    priceCents: 13800,
    currency: "USD",
    description:
      "Deep-indigo 12oz selvedge-look denim with a clean slim leg. Rigid at first, broken in by week two — stitched with copper hardware and a hidden coin pocket.",
    fabric: "12oz indigo denim, 2% elastane",
    imageUrl: u("1542272604-787c3835535d"),
    sizes: ["28", "30", "32", "34", "36"],
    colors: ["Indigo", "Washed Black"],
    inStock: true,
  },
  {
    id: "sl-008",
    slug: "beacon-chino-khaki",
    name: "Beacon Chino — Khaki",
    category: "Trousers",
    priceCents: 11800,
    currency: "USD",
    description:
      "A tapered chino in peached cotton twill with a hint of stretch. Mid-rise, hidden extension waistband, hem left long so you finish it your way.",
    fabric: "Peached cotton twill",
    imageUrl: u("1473966968600-fa801b869a1a"),
    sizes: ["28", "30", "32", "34", "36"],
    colors: ["Khaki", "Stone", "Navy"],
    inStock: true,
  },
  {
    id: "sl-009",
    slug: "vera-wide-leg-trouser",
    name: "Vera Wide-Leg Trouser",
    category: "Trousers",
    priceCents: 14200,
    currency: "USD",
    description:
      "High-rise, wide-leg trousers in a pinstripe wool blend that moves like jersey. Pressed to a column from waist to floor — tailoring without the stiffness.",
    fabric: "Wool-blend suiting, full lining",
    imageUrl: u("1509631179647-0177331693ae"),
    sizes: ["28", "30", "32", "34"],
    colors: ["Pinstripe", "Black"],
    inStock: true,
  },
  {
    id: "sl-010",
    slug: "core-cotton-tee-white",
    name: "Core Cotton Tee — White",
    category: "Shirting",
    priceCents: 4500,
    currency: "USD",
    description:
      "The reference tee: heavyweight 220gsm supima cotton, ribbed collar that holds its shape, cut straight through the body. Buy one, then buy four more.",
    fabric: "220gsm supima cotton",
    imageUrl: u("1521572163474-6864f9cf17ab"),
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["White", "Black", "Heather Grey"],
    inStock: true,
  },
  {
    id: "sl-011",
    slug: "sable-script-tee-black",
    name: "Sable Script Tee — Black",
    category: "Shirting",
    priceCents: 5200,
    currency: "USD",
    description:
      "Our Core tee with a tonal charcoal script across the chest. Printed water-based so it sits into the fabric, not on top of it.",
    fabric: "220gsm supima cotton, water-based print",
    imageUrl: u("1583743814966-8936f5b7be1a"),
    sizes: ["S", "M", "L", "XL"],
    colors: ["Black"],
    inStock: true,
  },
  {
    id: "sl-012",
    slug: "chambray-button-down",
    name: "Chambray Button-Down",
    category: "Shirting",
    priceCents: 9800,
    currency: "USD",
    description:
      "A soft-washed chambray shirt with a spread collar and single patch pocket. Light enough for August, sharp enough under the Meridian coat in November.",
    fabric: "4.5oz washed chambray",
    imageUrl: u("1596755094514-f87e34085b2c"),
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Washed Indigo"],
    inStock: true,
  },
];

const byId = new Map(PRODUCTS.map((p) => [p.id, p]));
const bySlug = new Map(PRODUCTS.map((p) => [p.slug, p]));

export function getProduct(idOrSlug: string): Product | undefined {
  return byId.get(idOrSlug) ?? bySlug.get(idOrSlug);
}

export function listProducts(opts: { category?: string; q?: string } = {}): Product[] {
  let out = PRODUCTS;
  if (opts.category) {
    const c = opts.category.toLowerCase();
    out = out.filter((p) => p.category.toLowerCase() === c);
  }
  if (opts.q) {
    const q = opts.q.toLowerCase();
    out = out.filter(
      (p) => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)
    );
  }
  return out;
}
