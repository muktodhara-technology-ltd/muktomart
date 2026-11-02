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

const STORAGE_KEY = "erp17-cart";

const CartContext = createContext(null);

export function makeLineId(productId, size, color) {
  return `${productId}::${size}::${color}`;
}

/** Saved lines whose product the store no longer sells (or older demo data) are dropped. */
function onlyStoreProducts(saved, products) {
  if (!Array.isArray(saved)) return [];
  if (products.length === 0) return saved; // API unavailable: keep, don't wipe.
  const known = new Set(products.map((p) => p.id));
  return saved.filter((line) => known.has(line.productId));
}

export function CartProvider({ children }) {
  const { products } = useStore();
  const [items, setItems] = useState([]);
  const [ready, setReady] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);

  useEffect(() => {
    // Hydrate from localStorage after mount (SSR has no window; avoids hydration mismatch).
    /* eslint-disable react-hooks/set-state-in-effect -- intentional one-time rehydrate */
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
      compareAtPrice,
      currency,
      image,
      size,
      color,
      quantity = 1,
    } = payload;
    const lineId = makeLineId(productId, size, color);
    setItems((prev) => {
      const idx = prev.findIndex((i) => i.lineId === lineId);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = {
          ...next[idx],
          quantity: next[idx].quantity + quantity,
          compareAtPrice: compareAtPrice ?? next[idx].compareAtPrice ?? null,
        };
        return next;
      }
      return [
        ...prev,
        {
          lineId,
          productId,
          slug,
          name,
          price,
          compareAtPrice: compareAtPrice ?? null,
          currency,
          image,
          size,
          color,
          quantity,
        },
      ];
    });
    setCartOpen(true);
  }, []);

  const updateQuantity = useCallback((lineId, quantity) => {
    if (quantity < 1) {
      setItems((prev) => prev.filter((i) => i.lineId !== lineId));
      return;
    }
    setItems((prev) =>
      prev.map((i) => (i.lineId === lineId ? { ...i, quantity } : i)),
    );
  }, []);

  const removeItem = useCallback((lineId) => {
    setItems((prev) => prev.filter((i) => i.lineId !== lineId));
  }, []);

  const changeSize = useCallback((lineId, size) => {
    setItems((prev) => {
      const line = prev.find((item) => item.lineId === lineId);
      if (!line || line.size === size) return prev;
      const nextId = makeLineId(line.productId, size, line.color);
      const rest = prev.filter((item) => item.lineId !== lineId);
      const existing = rest.find((item) => item.lineId === nextId);
      if (existing) {
        return rest.map((item) =>
          item.lineId === nextId
            ? { ...item, quantity: item.quantity + line.quantity }
            : item,
        );
      }
      return [...rest, { ...line, size, lineId: nextId }];
    });
  }, []);

  const openCart = useCallback(() => setCartOpen(true), []);
  const closeCart = useCallback(() => setCartOpen(false), []);

  const clearCart = useCallback(() => setItems([]), []);

  const totalItems = useMemo(
    () => items.reduce((s, i) => s + i.quantity, 0),
    [items],
  );

  const subtotal = useMemo(
    () => items.reduce((s, i) => s + i.price * i.quantity, 0),
    [items],
  );

  const value = useMemo(
    () => ({
      items,
      ready,
      cartOpen,
      openCart,
      closeCart,
      addItem,
      updateQuantity,
      changeSize,
      removeItem,
      clearCart,
      totalItems,
      subtotal,
    }),
    [
      items,
      ready,
      cartOpen,
      openCart,
      closeCart,
      addItem,
      updateQuantity,
      changeSize,
      removeItem,
      clearCart,
      totalItems,
      subtotal,
    ],
  );

  return (
    <CartContext.Provider value={value}>{children}</CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
