-- Restrict the SECURITY DEFINER helper used by collection-sharing RLS to the
-- application roles that need it. PostgreSQL grants EXECUTE to PUBLIC by
-- default for new functions, so be explicit.
revoke all on function public.is_collection_member(uuid, boolean) from public;
grant execute on function public.is_collection_member(uuid, boolean) to authenticated;
