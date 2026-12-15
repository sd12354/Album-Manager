import type { Album } from "@/types";

export function resolveListingPrice(album: Album, requestedPrice?: number): number | null {
  const raw = requestedPrice ?? album.list_price ?? album.suggested_price;
  const price = Number(raw);
  return Number.isFinite(price) && price > 0 ? price : null;
}
