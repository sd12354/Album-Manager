import { describe, expect, it } from "vitest";
import { getSafeRedirectPath } from "./redirects";

describe("getSafeRedirectPath", () => {
  it("keeps relative app paths with query strings and hashes", () => {
    expect(getSafeRedirectPath("/albums/abc?tab=pricing#history")).toBe(
      "/albums/abc?tab=pricing#history"
    );
  });

  it("falls back for empty or non-path values", () => {
    expect(getSafeRedirectPath(null)).toBe("/dashboard");
    expect(getSafeRedirectPath("")).toBe("/dashboard");
    expect(getSafeRedirectPath("dashboard")).toBe("/dashboard");
    expect(getSafeRedirectPath("https://evil.example/dashboard")).toBe(
      "/dashboard"
    );
  });

  it("rejects protocol-relative and backslash-normalized destinations", () => {
    expect(getSafeRedirectPath("//evil.example/dashboard")).toBe("/dashboard");
    expect(getSafeRedirectPath("/\\evil.example/dashboard")).toBe(
      "/dashboard"
    );
  });

  it("supports a custom fallback", () => {
    expect(getSafeRedirectPath("https://evil.example", "/login")).toBe(
      "/login"
    );
  });
});
