const DEFAULT_AUTH_REDIRECT = "/dashboard";
const BASE_URL = "https://vinylvault.local";

export function getSafeRedirectPath(
  value: string | null | undefined,
  fallback = DEFAULT_AUTH_REDIRECT
): string {
  const raw = value?.trim();
  if (!raw) return fallback;

  if (!raw.startsWith("/") || raw.startsWith("//") || raw.includes("\\")) {
    return fallback;
  }

  try {
    const url = new URL(raw, BASE_URL);
    if (url.origin !== BASE_URL) return fallback;
    return `${url.pathname}${url.search}${url.hash}`;
  } catch {
    return fallback;
  }
}
