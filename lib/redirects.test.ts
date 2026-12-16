import { describe, expect, it } from "vitest";
import { getSafeRedirectPath } from "./redirects";

describe("getSafeRedirectPath", () => {
  it("keeps internal relative destinations", () => {
    expect(getSafeRedirectPath("/albums?id=abc#photos")).toBe("/albums?id=abc#photos");
    expect(getSafeRedirectPath("settings")).toBe("/settings");
  });

  it("rejects external or malformed destinations", () => {
    expect(getSafeRedirectPath("https://evil.example/albums")).toBe("/dashboard");
    expect(getSafeRedirectPath("//evil.example/albums")).toBe("/dashboard");
    expect(getSafeRedirectPath("/albums\nSet-Cookie:x")).toBe("/dashboard");
  });

  it("avoids redirecting authenticated users back into auth pages", () => {
    expect(getSafeRedirectPath("/login?next=/albums")).toBe("/dashboard");
    expect(getSafeRedirectPath("/signup")).toBe("/dashboard");
  });
});
