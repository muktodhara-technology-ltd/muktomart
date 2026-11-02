"use client";

import { createContext, useContext, useMemo } from "react";
import { getShopEdit } from "@/data/shop-edits";
import { getCategoryLabel, getProductBySlug } from "@/lib/products";

const StoreContext = createContext(null);

const SITE_PAGES = ["/exchange-refund", "/return-policy", "/shipping-policy", "/faqs", "/privacy-policy"];

/** Store data loaded on the server (lib/api/server.js) and handed to client components. */
export function StoreProvider({ store, children }) {
  const value = useMemo(
    () => ({
      ...store,
      getProductBySlug: (slug) => getProductBySlug(store.products, slug),
      getCategoryLabel: (id) => getCategoryLabel(store.categories, id),
      getShopEdit: (slug) => getShopEdit(slug, store.categories),
      // Info pages (policies, FAQs) are linked only when the store has published them.
      hasPage: (href) => !SITE_PAGES.includes(href) || (store.pages ?? []).includes(href),
    }),
    [store],
  );
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used within StoreProvider");
  return ctx;
}
