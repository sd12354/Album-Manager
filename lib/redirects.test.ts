import { describe, expect, it } from "vitest";
import { getCurrentPathWithSearch, getSafeRedirectPath } from "./redirects";

describe("redirect safety", () => {
  it("keeps relative app paths including query strings and hashes", () => {
    expect(getSafeRedirectPath("/albums/abc?tab=pricing#notes")).toBe(
      "/albums/abc?tab=pricing#notes"
    );
  });

  it("rejects absolute, protocol-relative, and invalid redirect destinations", () => {
    expect(getSafeRedirectPath("https://evil.test/albums", "/login")).toBe("/login");
    expect(getSafeRedirectPath("//evil.test/albums", "/login")).toBe("/login");
    expect(getSafeRedirectPath("dashboard", "/login")).toBe("/login");
  });

  it("builds a return path from the current request URL", () => {
    expect(getCurrentPathWithSearch("/albums/abc", "?tab=pricing")).toBe(
      "/albums/abc?tab=pricing"
    );
  });
});
