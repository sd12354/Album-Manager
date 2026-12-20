import { NextResponse, type NextRequest } from "next/server";
import { safeNextFromSearchParams } from "@/lib/redirects";
import { createClient } from "@/lib/supabase/server";

function loginWithError(request: NextRequest, error: string) {
  const url = new URL("/login", request.url);
  url.searchParams.set("error", error);
  return NextResponse.redirect(url);
}

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const code = searchParams.get("code");
  const next = safeNextFromSearchParams(searchParams);

  if (!code) {
    return loginWithError(request, "auth_link_expired");
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.exchangeCodeForSession(code);
  if (error) {
    return loginWithError(request, "auth_callback_failed");
  }

  return NextResponse.redirect(new URL(next, request.url));
}
