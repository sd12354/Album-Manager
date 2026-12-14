const DEFAULT_AUTH_REDIRECT = "/dashboard";

/**
 * Accept only app-internal absolute paths, preserving query/hash fragments.
 * Reject absolute URLs, protocol-relative URLs, malformed control characters,
 * and backslash tricks that browsers may normalize into external redirects.
 */
export function sanitizeInternalRedirect(
  value: string | null | undefined,
  fallback = DEFAULT_AUTH_REDIRECT
): string {
  const raw = value?.trim();
  if (!raw || !raw.startsWith("/") || raw.startsWith("//") || raw.includes("\\")) {
    return fallback;
  }

  try {
    const url = new URL(raw, "https://vinylvault.local");
    return `${url.pathname}${url.search}${url.hash}`;
  } catch {
    return fallback;
  }
}

export function authCallbackUrl(next: string, appUrl: string): string {
  const url = new URL("/auth/callback", appUrl);
  url.searchParams.set("next", sanitizeInternalRedirect(next));
  return url.toString();
}
