import { getAppUrl } from "./site-url";

const DEFAULT_REDIRECT = "/dashboard";

export function sanitizeRedirectPath(
  value: string | null | undefined,
  fallback = DEFAULT_REDIRECT
): string {
  if (!value) return fallback;

  const trimmed = value.trim();
  if (
    !trimmed.startsWith("/") ||
    trimmed.startsWith("//") ||
    trimmed.includes("\\")
  ) {
    return fallback;
  }

  try {
    const base = "https://vinylvault.local";
    const url = new URL(trimmed, base);
    if (url.origin !== base) return fallback;
    return `${url.pathname}${url.search}${url.hash}`;
  } catch {
    return fallback;
  }
}

export function authCallbackUrl(next: string): string {
  const url = new URL("/auth/callback", `${getAppUrl()}/`);
  url.searchParams.set("next", sanitizeRedirectPath(next));
  return url.toString();
}
