"use client";

import { createContext, useContext, useEffect, useMemo, useState } from 'react';

type FavoritesContextType = {
  favorites: Set<string>;
  isFavorite: (id: string) => boolean;
  toggleFavorite: (id: string) => void;
};

const FavoritesContext = createContext<FavoritesContextType | null>(null);

export function FavoritesProvider({ children }: { children: React.ReactNode }) {
  const [favorites, setFavorites] = useState<Set<string>>(new Set());

  // hydrate from localStorage
  useEffect(() => {
    try {
      const raw = localStorage.getItem('favorites');
      if (raw) {
        const arr: string[] = JSON.parse(raw);
        setFavorites(new Set(arr));
      }
    } catch {}
  }, []);

  // persist to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('favorites', JSON.stringify([...favorites]));
    } catch {}
  }, [favorites]);

  const api = useMemo<FavoritesContextType>(() => ({
    favorites,
    isFavorite: (id: string) => favorites.has(id),
    toggleFavorite: (id: string) => {
      setFavorites((prev) => {
        const next = new Set(prev);
        if (next.has(id)) next.delete(id); else next.add(id);
        return next;
      });
    },
  }), [favorites]);

  return (
    <FavoritesContext.Provider value={api}>{children}</FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const ctx = useContext(FavoritesContext);
  if (!ctx) throw new Error('useFavorites must be used within FavoritesProvider');
  return ctx;
}