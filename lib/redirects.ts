export const DEFAULT_SIGNED_IN_PATH = "/dashboard";

const INTERNAL_PATH_RE = /^\/(?!\/)/;

export function safeInternalPath(
  value: string | null | undefined,
  fallback = DEFAULT_SIGNED_IN_PATH
): string {
  const candidate = value?.trim();
  if (!candidate || !INTERNAL_PATH_RE.test(candidate)) {
    return fallback;
  }

  try {
    const parsed = new URL(candidate, "https://vinylvault.local");
    if (parsed.origin !== "https://vinylvault.local") {
      return fallback;
    }
    return `${parsed.pathname}${parsed.search}${parsed.hash}`;
  } catch {
    return fallback;
  }
}

export function safeNextFromSearchParams(
  searchParams: URLSearchParams,
  fallback = DEFAULT_SIGNED_IN_PATH
): string {
  return safeInternalPath(searchParams.get("next"), fallback);
}

export function loginPathWithNext(next: string): string {
  const safeNext = safeInternalPath(next);
  return `/login?next=${encodeURIComponent(safeNext)}`;
}
