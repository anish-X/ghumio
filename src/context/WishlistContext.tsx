import React, { createContext, useContext, useEffect, useState } from 'react';
import { toggleWishlistId } from '../domain/wishlist';

const WISHLIST_STORAGE_KEY = 'ghumio_mock_wishlist_v1';

interface WishlistContextValue {
  savedIds: string[];
  isSaved: (id: string) => boolean;
  toggleSaved: (id: string) => boolean;
}

const WishlistContext = createContext<WishlistContextValue | null>(null);

function loadInitialWishlist(): string[] {
  try {
    const raw = localStorage.getItem(WISHLIST_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export const WishlistProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [savedIds, setSavedIds] = useState<string[]>(loadInitialWishlist);

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(savedIds));
    } catch {
      // Ignore storage quota / private mode errors in prototype mode
    }
  }, [savedIds]);

  const isSaved = (id: string) => savedIds.includes(id);

  const toggleSaved = (id: string) => {
    const { nextIds, added } = toggleWishlistId(savedIds, id);
    setSavedIds(nextIds);
    return added;
  };

  return (
    <WishlistContext.Provider value={{ savedIds, isSaved, toggleSaved }}>
      {children}
    </WishlistContext.Provider>
  );
};

export function useWishlist(): WishlistContextValue {
  const ctx = useContext(WishlistContext);
  if (!ctx) {
    throw new Error('useWishlist must be used within a WishlistProvider');
  }
  return ctx;
}
