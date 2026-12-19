const DEFAULT_AUTH_DESTINATION = "/dashboard";
const AUTH_FLOW_PREFIXES = [
  "/login",
  "/signup",
  "/reset",
  "/update-password",
  "/auth/callback",
];

export function sanitizeRedirectPath(
  value: string | null | undefined,
  fallback = DEFAULT_AUTH_DESTINATION,
  options: { allowAuthFlow?: boolean } = {}
): string {
  const candidate = value?.trim();
  if (!candidate || !candidate.startsWith("/") || candidate.startsWith("//")) {
    return fallback;
  }

  try {
    const url = new URL(candidate, "https://vinylvault.local");
    if (url.origin !== "https://vinylvault.local") {
      return fallback;
    }
    if (
      !options.allowAuthFlow &&
      AUTH_FLOW_PREFIXES.some((prefix) => url.pathname.startsWith(prefix))
    ) {
      return fallback;
    }
    return `${url.pathname}${url.search}${url.hash}`;
  } catch {
    return fallback;
  }
}

export function buildLoginRedirectPath(pathname: string, search = ""): string {
  const params = new URLSearchParams();
  params.set("next", sanitizeRedirectPath(`${pathname}${search}`));
  return `/login?${params.toString()}`;
}

export function getAuthCallbackUrl(nextPath: string, origin: string): string {
  const url = new URL("/auth/callback", origin);
  url.searchParams.set(
    "next",
    sanitizeRedirectPath(nextPath, DEFAULT_AUTH_DESTINATION, { allowAuthFlow: true })
  );
  return url.toString();
}

export function getLoginCallbackErrorMessage(code: string | null): string {
  switch (code) {
    case "missing_code":
      return "This sign-in link is missing a verification code. Request a new link and try again.";
    case "exchange_failed":
      return "This sign-in link is invalid or has expired. Request a new link and try again.";
    default:
      return "";
  }
}
