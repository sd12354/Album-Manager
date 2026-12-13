import { describe, expect, it } from "vitest";
import { resolveListingPrice } from "./listing-price";

describe("resolveListingPrice", () => {
  it("uses the requested price first", () => {
    expect(resolveListingPrice({ list_price: 20, suggested_price: 15 }, 18)).toBe(18);
  });

  it("falls back to stored list and suggested prices", () => {
    expect(resolveListingPrice({ list_price: 20, suggested_price: 15 })).toBe(20);
    expect(resolveListingPrice({ list_price: null, suggested_price: 15 })).toBe(15);
  });

  it("rejects missing, zero, negative, and non-finite prices", () => {
    expect(resolveListingPrice({ list_price: null, suggested_price: null })).toBeNull();
    expect(resolveListingPrice({ list_price: 0, suggested_price: null })).toBeNull();
    expect(resolveListingPrice({ list_price: -1, suggested_price: null })).toBeNull();
    expect(resolveListingPrice({ list_price: Number.NaN, suggested_price: null })).toBeNull();
  });
});
