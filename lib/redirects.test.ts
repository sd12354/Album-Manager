import { describe, expect, it } from "vitest";
import {
  DEFAULT_SIGNED_IN_PATH,
  loginPathWithNext,
  safeInternalPath,
  safeNextFromSearchParams,
} from "./redirects";

describe("safeInternalPath", () => {
  it("keeps relative app paths with query strings and hashes", () => {
    expect(safeInternalPath("/albums/123?tab=pricing#notes")).toBe(
      "/albums/123?tab=pricing#notes"
    );
  });

  it("rejects absolute and protocol-relative destinations", () => {
    expect(safeInternalPath("https://evil.example/dashboard")).toBe(
      DEFAULT_SIGNED_IN_PATH
    );
    expect(safeInternalPath("//evil.example/dashboard")).toBe(
      DEFAULT_SIGNED_IN_PATH
    );
  });

  it("rejects empty and malformed destinations", () => {
    expect(safeInternalPath("")).toBe(DEFAULT_SIGNED_IN_PATH);
    expect(safeInternalPath("dashboard")).toBe(DEFAULT_SIGNED_IN_PATH);
    expect(safeInternalPath("   ")).toBe(DEFAULT_SIGNED_IN_PATH);
  });

  it("uses a provided fallback", () => {
    expect(safeInternalPath("https://evil.example", "/login")).toBe("/login");
  });
});

describe("safeNextFromSearchParams", () => {
  it("reads a safe next parameter", () => {
    const params = new URLSearchParams({ next: "/settings?tab=sharing" });
    expect(safeNextFromSearchParams(params)).toBe("/settings?tab=sharing");
  });

  it("falls back when next is unsafe", () => {
    const params = new URLSearchParams({ next: "//evil.example" });
    expect(safeNextFromSearchParams(params)).toBe(DEFAULT_SIGNED_IN_PATH);
  });
});

describe("loginPathWithNext", () => {
  it("encodes the sanitized next destination", () => {
    expect(loginPathWithNext("/albums?status=unlisted")).toBe(
      "/login?next=%2Falbums%3Fstatus%3Dunlisted"
    );
  });
});
