interface ListingPriceInput {
  requestedPrice?: number | null;
  listPrice?: number | null;
  suggestedPrice?: number | null;
}

export function resolveListingPrice({
  requestedPrice,
  listPrice,
  suggestedPrice,
}: ListingPriceInput): number | null {
  for (const candidate of [requestedPrice, listPrice, suggestedPrice]) {
    if (candidate == null) continue;
    const price = Number(candidate);
    if (Number.isFinite(price) && price > 0) return price;
  }
  return null;
}
