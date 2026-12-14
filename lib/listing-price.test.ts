import { describe, expect, it } from "vitest";
import { resolveListingPrice } from "./listing-price";

describe("resolveListingPrice", () => {
  it("uses requested price before stored list and suggested prices", () => {
    expect(
      resolveListingPrice({
        requestedPrice: 18,
        listPrice: 20,
        suggestedPrice: 22,
      })
    ).toBe(18);
  });

  it("falls back to the first positive stored price", () => {
    expect(
      resolveListingPrice({
        requestedPrice: null,
        listPrice: 0,
        suggestedPrice: 12.5,
      })
    ).toBe(12.5);
  });

  it("does not invent a default marketplace price", () => {
    expect(
      resolveListingPrice({
        requestedPrice: null,
        listPrice: null,
        suggestedPrice: null,
      })
    ).toBeNull();
    expect(
      resolveListingPrice({
        requestedPrice: -1,
        listPrice: 0,
        suggestedPrice: Number.NaN,
      })
    ).toBeNull();
  });
});
