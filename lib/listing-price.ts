export function resolveListingPrice(
  requestedPrice: number | null | undefined,
  savedListPrice: number | null | undefined,
  suggestedPrice: number | null | undefined
): number | null {
  for (const candidate of [requestedPrice, savedListPrice, suggestedPrice]) {
    if (candidate == null) continue;
    const price = Number(candidate);
    if (Number.isFinite(price) && price > 0) return price;
    return null;
  }
  return null;
}
