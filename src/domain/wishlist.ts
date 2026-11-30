/** Pure wishlist toggle helper (framework-agnostic). */

export function toggleWishlistId(ids: string[], id: string): { nextIds: string[]; added: boolean } {
  if (ids.includes(id)) {
    return { nextIds: ids.filter((item) => item !== id), added: false };
  }
  return { nextIds: [...ids, id], added: true };
}
