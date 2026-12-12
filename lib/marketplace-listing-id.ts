export function isLocalMarketplaceListingId(id: string | null | undefined) {
  return id?.startsWith("manual-") === true || id?.startsWith("STUB-") === true;
}
