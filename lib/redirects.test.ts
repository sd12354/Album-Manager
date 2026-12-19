import { describe, expect, it } from "vitest";
import {
  buildLoginRedirectPath,
  getAuthCallbackUrl,
  getLoginCallbackErrorMessage,
  sanitizeRedirectPath,
} from "./redirects";

describe("redirect helpers", () => {
  it("keeps safe internal destinations with query and hash", () => {
    expect(sanitizeRedirectPath("/albums/123?tab=photos#top")).toBe(
      "/albums/123?tab=photos#top"
    );
  });

  it("rejects external and protocol-relative destinations", () => {
    expect(sanitizeRedirectPath("https://evil.example/albums")).toBe("/dashboard");
    expect(sanitizeRedirectPath("//evil.example/albums")).toBe("/dashboard");
    expect(sanitizeRedirectPath("javascript:alert(1)")).toBe("/dashboard");
  });

  it("rejects auth-flow destinations to avoid redirect loops", () => {
    expect(sanitizeRedirectPath("/login?next=/albums")).toBe("/dashboard");
    expect(sanitizeRedirectPath("/auth/callback?next=/albums")).toBe("/dashboard");
    expect(sanitizeRedirectPath("/update-password")).toBe("/dashboard");
  });

  it("builds a login redirect that preserves the protected path", () => {
    expect(buildLoginRedirectPath("/albums/abc", "?tab=photos")).toBe(
      "/login?next=%2Falbums%2Fabc%3Ftab%3Dphotos"
    );
  });

  it("builds canonical auth callback URLs with sanitized destinations", () => {
    expect(getAuthCallbackUrl("/update-password", "https://vinyl.example")).toBe(
      "https://vinyl.example/auth/callback?next=%2Fupdate-password"
    );
    expect(getAuthCallbackUrl("/settings", "https://vinyl.example")).toBe(
      "https://vinyl.example/auth/callback?next=%2Fsettings"
    );
    expect(getAuthCallbackUrl("https://evil.example", "https://vinyl.example")).toBe(
      "https://vinyl.example/auth/callback?next=%2Fdashboard"
    );
  });

  it("maps known callback errors without reflecting arbitrary text", () => {
    expect(getLoginCallbackErrorMessage("missing_code")).toContain("missing");
    expect(getLoginCallbackErrorMessage("exchange_failed")).toContain("expired");
    expect(getLoginCallbackErrorMessage("Anything from a URL")).toBe("");
  });
});
