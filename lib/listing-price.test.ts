import { describe, expect, it } from "vitest";
import { resolveListingPrice } from "./listing-price";

describe("resolveListingPrice", () => {
  it("uses the first explicit positive price", () => {
    expect(resolveListingPrice(12, 10, 8)).toBe(12);
    expect(resolveListingPrice(undefined, 10, 8)).toBe(10);
    expect(resolveListingPrice(undefined, null, 8)).toBe(8);
  });

  it("does not invent a fallback price", () => {
    expect(resolveListingPrice(undefined, null, undefined)).toBeNull();
  });

  it("rejects invalid explicit prices instead of falling through", () => {
    expect(resolveListingPrice(0, 10, 8)).toBeNull();
    expect(resolveListingPrice(Number.NaN, 10, 8)).toBeNull();
    expect(resolveListingPrice(undefined, -1, 8)).toBeNull();
  });
});
