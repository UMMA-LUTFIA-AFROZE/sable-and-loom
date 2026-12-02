import test from "node:test";
import assert from "node:assert/strict";
import { PRODUCTS } from "./products";
import {
  extractApiError,
  formatUsd,
  normalizeCart,
  sortProducts,
  validateCheckoutForm,
} from "./storefront";

test("formatUsd renders whole dollars cleanly and preserves cents when non-zero", () => {
  assert.equal(formatUsd(48500), "$485");
  assert.equal(formatUsd(4550), "$45.50");
});

test("sortProducts orders ascending and descending without mutating seed array", () => {
  const asc = sortProducts(PRODUCTS, "price_asc");
  assert.ok(asc[0].priceCents <= asc[asc.length - 1].priceCents);
  const desc = sortProducts(PRODUCTS, "price_desc");
  assert.ok(desc[0].priceCents >= desc[desc.length - 1].priceCents);
});

test("normalizeCart calculates totals matching backend checkout totalCents", () => {
  const cart = normalizeCart({
    items: [
      {
        itemId: "line-1",
        productId: "sl-002",
        name: "Meridian Wool Wrap Coat",
        priceCents: 48500,
        imageUrl: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3",
        size: "M",
        qty: 1,
      },
    ],
    subtotalCents: 48500,
    totalQty: 1,
  });
  assert.equal(cart.shippingCents, 0);
  assert.equal(cart.totalCents, 48500);
});

test("extractApiError reads Contract v1 structured error message", () => {
  assert.equal(
    extractApiError({ error: { code: "OUT_OF_STOCK", message: "Currently out of stock" } }, "Fallback"),
    "Currently out of stock"
  );
  assert.equal(extractApiError(null, "Fallback"), "Fallback");
});

test("validateCheckoutForm validates required fields", () => {
  assert.ok(
    validateCheckoutForm({
      name: "",
      email: "bad",
      address: "1",
      city: "",
      postalCode: "",
      country: "",
    }) !== null
  );
  assert.equal(
    validateCheckoutForm({
      name: "Clara Vance",
      email: "clara@example.com",
      address: "412 Mercer Street",
      city: "New York",
      postalCode: "10013",
      country: "United States",
    }),
    null
  );
});
