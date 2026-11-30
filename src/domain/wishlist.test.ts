import { describe, expect, it } from 'vitest';
import { toggleWishlistId } from './wishlist';

describe('toggleWishlistId', () => {
  it('adds an item id when not already saved', () => {
    const res = toggleWishlistId(['tour-a'], 'tour-b');
    expect(res).toEqual({ nextIds: ['tour-a', 'tour-b'], added: true });
  });

  it('removes an item id when already saved', () => {
    const res = toggleWishlistId(['tour-a', 'tour-b'], 'tour-a');
    expect(res).toEqual({ nextIds: ['tour-b'], added: false });
  });
});
