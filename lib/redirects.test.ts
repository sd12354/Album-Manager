import { describe, expect, it } from "vitest";
import { sanitizeRedirectPath } from "./redirects";

describe("sanitizeRedirectPath", () => {
  it("keeps relative app paths with query strings and hashes", () => {
    expect(sanitizeRedirectPath("/albums/abc?tab=pricing#history")).toBe(
      "/albums/abc?tab=pricing#history"
    );
  });

  it("falls back for empty or malformed values", () => {
    expect(sanitizeRedirectPath(null)).toBe("/dashboard");
    expect(sanitizeRedirectPath("")).toBe("/dashboard");
    expect(sanitizeRedirectPath("albums/abc")).toBe("/dashboard");
  });

  it("rejects external redirect targets", () => {
    expect(sanitizeRedirectPath("https://evil.example/phish")).toBe("/dashboard");
    expect(sanitizeRedirectPath("//evil.example/phish")).toBe("/dashboard");
    expect(sanitizeRedirectPath("javascript:alert(1)")).toBe("/dashboard");
  });

  it("rejects backslash-normalized destinations", () => {
    expect(sanitizeRedirectPath("\\\\evil.example\\phish")).toBe("/dashboard");
    expect(sanitizeRedirectPath("/\\evil.example")).toBe("/dashboard");
  });
});
