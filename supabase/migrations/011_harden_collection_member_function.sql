-- ============================================================================
-- 011 — Restrict collection membership helper execution
-- ============================================================================
-- SECURITY DEFINER functions are executable by PUBLIC unless explicitly
-- revoked. This helper is only intended for authenticated RLS checks.
-- ============================================================================

revoke all on function public.is_collection_member(uuid, boolean) from public;
grant execute on function public.is_collection_member(uuid, boolean) to authenticated;
