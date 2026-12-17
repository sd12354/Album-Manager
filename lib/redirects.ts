const DEFAULT_REDIRECT = "/dashboard";
const SAFE_ORIGIN = "https://vinylvault.local";

function normalizeFallback(fallback: string) {
  return fallback.startsWith("/") && !fallback.startsWith("//") ? fallback : DEFAULT_REDIRECT;
}

export function getSafeRedirectPath(
  value: string | null | undefined,
  fallback = DEFAULT_REDIRECT
) {
  const safeFallback = normalizeFallback(fallback);
  if (!value) return safeFallback;

  const trimmed = value.trim();
  if (
    !trimmed.startsWith("/") ||
    trimmed.startsWith("//") ||
    trimmed.startsWith("/\\")
  ) {
    return safeFallback;
  }

  try {
    const url = new URL(trimmed, SAFE_ORIGIN);
    if (url.origin !== SAFE_ORIGIN) return safeFallback;
    return `${url.pathname}${url.search}${url.hash}`;
  } catch {
    return safeFallback;
  }
}
