const DEFAULT_REDIRECT_PATH = "/dashboard";
const APP_ORIGIN = "https://vinylvault.local";

const AUTH_PATHS = new Set(["/login", "/signup"]);

export function getSafeRedirectPath(
  value: string | null | undefined,
  fallback = DEFAULT_REDIRECT_PATH
) {
  if (!value) return fallback;

  const trimmed = value.trim();
  if (!trimmed || trimmed.startsWith("//") || /[\u0000-\u001F\u007F]/.test(trimmed)) {
    return fallback;
  }

  try {
    const url = new URL(trimmed, APP_ORIGIN);
    if (url.origin !== APP_ORIGIN || !url.pathname.startsWith("/")) {
      return fallback;
    }
    if (AUTH_PATHS.has(url.pathname)) {
      return fallback;
    }
    return `${url.pathname}${url.search}${url.hash}`;
  } catch {
    return fallback;
  }
}
