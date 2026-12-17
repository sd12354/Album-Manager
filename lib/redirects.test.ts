import { describe, expect, it } from "vitest";
import { getSafeRedirectPath } from "./redirects";

describe("getSafeRedirectPath", () => {
  it("keeps relative app paths with query and hash", () => {
    expect(getSafeRedirectPath("/albums/123?tab=photos#cover")).toBe(
      "/albums/123?tab=photos#cover"
    );
  });

  it("rejects external and protocol-relative redirects", () => {
    expect(getSafeRedirectPath("https://evil.example/dashboard")).toBe("/dashboard");
    expect(getSafeRedirectPath("//evil.example/dashboard")).toBe("/dashboard");
    expect(getSafeRedirectPath("javascript:alert(1)")).toBe("/dashboard");
  });

  it("uses the provided fallback when the requested path is unsafe", () => {
    expect(getSafeRedirectPath("https://evil.example", "/login")).toBe("/login");
    expect(getSafeRedirectPath(null, "/login")).toBe("/login");
  });

  it("normalizes unsafe fallback values", () => {
    expect(getSafeRedirectPath(null, "https://evil.example")).toBe("/dashboard");
  });
});
