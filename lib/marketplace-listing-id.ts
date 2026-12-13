export function isLocalMarketplaceListingId(id: string | null | undefined): boolean {
  return id?.startsWith("manual-") === true || id?.startsWith("STUB-") === true;
}
