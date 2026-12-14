import { describe, expect, it } from "vitest";
import { authCallbackUrl, sanitizeInternalRedirect } from "./redirects";

describe("sanitizeInternalRedirect", () => {
  it("preserves internal paths with query strings and hashes", () => {
    expect(sanitizeInternalRedirect("/albums/abc?tab=pricing#history")).toBe(
      "/albums/abc?tab=pricing#history"
    );
  });

  it("rejects external and malformed destinations", () => {
    expect(sanitizeInternalRedirect("https://evil.example/steal")).toBe("/dashboard");
    expect(sanitizeInternalRedirect("//evil.example/steal")).toBe("/dashboard");
    expect(sanitizeInternalRedirect("javascript:alert(1)")).toBe("/dashboard");
    expect(sanitizeInternalRedirect("/\\evil.example/steal")).toBe("/dashboard");
    expect(sanitizeInternalRedirect(null, "/login")).toBe("/login");
  });
});

describe("authCallbackUrl", () => {
  it("builds a callback URL with a sanitized next destination", () => {
    expect(authCallbackUrl("/settings", "https://vinyl.example/")).toBe(
      "https://vinyl.example/auth/callback?next=%2Fsettings"
    );
    expect(authCallbackUrl("https://evil.example", "https://vinyl.example")).toBe(
      "https://vinyl.example/auth/callback?next=%2Fdashboard"
    );
  });
});
