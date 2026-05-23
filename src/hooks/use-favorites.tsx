import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

type FavoritesCtx = {
  favorites: string[];
  toggle: (id: string) => void;
  isFavorite: (id: string) => boolean;
  compare: string[];
  toggleCompare: (id: string) => void;
  clearCompare: () => void;
};

const Ctx = createContext<FavoritesCtx | null>(null);

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [favorites, setFavorites] = useState<string[]>([]);
  const [compare, setCompare] = useState<string[]>([]);

  useEffect(() => {
    try {
      const f = JSON.parse(localStorage.getItem("favorites") || "[]");
      const c = JSON.parse(localStorage.getItem("compare") || "[]");
      if (Array.isArray(f)) setFavorites(f);
      if (Array.isArray(c)) setCompare(c);
    } catch {}
  }, []);

  useEffect(() => {
    try { localStorage.setItem("favorites", JSON.stringify(favorites)); } catch {}
  }, [favorites]);
  useEffect(() => {
    try { localStorage.setItem("compare", JSON.stringify(compare)); } catch {}
  }, [compare]);

  const value = useMemo<FavoritesCtx>(
    () => ({
      favorites,
      isFavorite: (id) => favorites.includes(id),
      toggle: (id) =>
        setFavorites((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id])),
      compare,
      toggleCompare: (id) =>
        setCompare((prev) =>
          prev.includes(id) ? prev.filter((x) => x !== id) : prev.length >= 4 ? prev : [...prev, id],
        ),
      clearCompare: () => setCompare([]),
    }),
    [favorites, compare],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useFavorites() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useFavorites must be used inside FavoritesProvider");
  return ctx;
}
