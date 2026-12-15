export function isLocalMarketplaceListingId(id: string | null | undefined): boolean {
  return id?.startsWith("manual-") || id?.startsWith("STUB-") || false;
}
