"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { useStore } from "@/contexts/store-context";

const STORAGE_KEY = "erp17-wishlist";

const WishlistContext = createContext(null);

/** Saved lines whose product the store no longer sells (or older demo data) are dropped. */
function onlyStoreProducts(saved, products) {
  if (!Array.isArray(saved)) return [];
  if (products.length === 0) return saved; // API unavailable: keep, don't wipe.
  const known = new Set(products.map((p) => p.id));
  return saved.filter((line) => known.has(line.productId));
}

export function WishlistProvider({ children }) {
  const { products } = useStore();
  const [items, setItems] = useState([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    /* eslint-disable react-hooks/set-state-in-effect -- one-time rehydrate */
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setItems(onlyStoreProducts(JSON.parse(raw), products));
    } catch {
      /* ignore */
    }
    setReady(true);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, [products]);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items, ready]);

  const addItem = useCallback((payload) => {
    const {
      productId,
      slug,
      name,
      price,
      currency,
      image,
    } = payload;
    setItems((prev) => {
      if (prev.some((i) => i.productId === productId)) return prev;
      return [
        ...prev,
        { productId, slug, name, price, currency, image: image ?? null },
      ];
    });
  }, []);

  const removeItem = useCallback((productId) => {
    setItems((prev) => prev.filter((i) => i.productId !== productId));
  }, []);

  const toggleItem = useCallback(
    (payload) => {
      const { productId } = payload;
      setItems((prev) => {
        if (prev.some((i) => i.productId === productId)) {
          return prev.filter((i) => i.productId !== productId);
        }
        const {
          slug,
          name,
          price,
          currency,
          image,
        } = payload;
        return [
          ...prev,
          { productId, slug, name, price, currency, image: image ?? null },
        ];
      });
    },
    [],
  );

  const isWishlisted = useCallback(
    (productId) => items.some((i) => i.productId === productId),
    [items],
  );

  const totalItems = items.length;

  const value = useMemo(
    () => ({
      items,
      ready,
      addItem,
      removeItem,
      toggleItem,
      isWishlisted,
      totalItems,
    }),
    [
      items,
      ready,
      addItem,
      removeItem,
      toggleItem,
      isWishlisted,
      totalItems,
    ],
  );

  return (
    <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>
  );
}

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error("useWishlist must be used within WishlistProvider");
  return ctx;
}
