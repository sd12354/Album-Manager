import { describe, expect, it } from "vitest";
import { resolveListingPrice } from "./listing-price";
import type { Album } from "@/types";

const album = {
  id: "album-1",
  user_id: "user-1",
  artist: "Artist",
  title: "Title",
  condition: "Good",
  status: "unlisted",
  created_at: "2026-01-01T00:00:00.000Z",
  updated_at: "2026-01-01T00:00:00.000Z",
} as Album;

describe("resolveListingPrice", () => {
  it("uses a requested price before stored prices", () => {
    expect(resolveListingPrice({ ...album, list_price: 12 }, 15)).toBe(15);
  });

  it("uses list and suggested prices when no requested price is supplied", () => {
    expect(resolveListingPrice({ ...album, list_price: 12, suggested_price: 9 })).toBe(12);
    expect(resolveListingPrice({ ...album, suggested_price: 9 })).toBe(9);
  });

  it("rejects missing, zero, and invalid prices instead of inventing a fallback", () => {
    expect(resolveListingPrice(album)).toBeNull();
    expect(resolveListingPrice({ ...album, suggested_price: 0 })).toBeNull();
    expect(resolveListingPrice(album, Number.NaN)).toBeNull();
  });
});
