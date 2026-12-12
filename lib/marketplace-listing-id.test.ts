import { describe, expect, it } from "vitest";
import { isLocalMarketplaceListingId } from "./marketplace-listing-id";

describe("isLocalMarketplaceListingId", () => {
  it("recognizes manually tracked and stub listing ids", () => {
    expect(isLocalMarketplaceListingId("manual-ebay-123")).toBe(true);
    expect(isLocalMarketplaceListingId("STUB-123")).toBe(true);
  });

  it("does not mark real marketplace ids as local", () => {
    expect(isLocalMarketplaceListingId("123456789")).toBe(false);
    expect(isLocalMarketplaceListingId(null)).toBe(false);
  });
});
