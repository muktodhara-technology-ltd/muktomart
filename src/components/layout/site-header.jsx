"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useAuth } from "@/contexts/auth-context";
import { useStore } from "@/contexts/store-context";
import { useCart } from "@/contexts/cart-context";
import { useWishlist } from "@/contexts/wishlist-context";
import { ImageWithFallback } from "@/components/ui/image-with-fallback";
import { formatPrice } from "@/lib/format";
import { sizeOptionLabel } from "@/lib/size-chart";
import { QuickAddModal } from "@/components/product/quick-add-modal";
import { BrandLogo, BrandMark } from "@/components/layout/brand-logo";
import { StoreHeader } from "@/components/layout/store-header";
import {
  LuBike,
  LuBookOpen,
  LuCalendarCheck,
  LuClock,
  LuHeart,
  LuHouse,
  LuInfo,
  LuLayoutGrid,
  LuMail,
  LuPhone,
  LuShoppingCart,
  LuSparkles,
  LuUser,
} from "react-icons/lu";

function HeartIcon({ className }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  );
}

function UserIcon({ className }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}
function TrashIcon({ className }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <path d="M3 6h18" />
      <path d="M8 6V4h8v2" />
      <path d="M19 6l-1 14H6L5 6" />
      <path d="M10 11v6" />
      <path d="M14 11v6" />
    </svg>
  );
}

function CloseIcon({ className }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  );
}

// Pages grouped under the "Help" menu.
const HELP_LINKS = [
  { href: "/faqs", label: "FAQs", note: "Quick answers" },
  { href: "/shipping-policy", label: "Delivery Policy", note: "Areas, charges & times" },
  { href: "/exchange-refund", label: "Refund & Replacement", note: "If something's wrong" },
  { href: "/return-policy", label: "Cancellation Policy", note: "Change or cancel an order" },
  { href: "/privacy-policy", label: "Privacy Policy", note: "How we use your data" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const {
    totalItems,
    ready,
    items: cartItems,
    subtotal,
    updateQuantity,
    changeSize,
    removeItem: removeCartItem,
    cartOpen,
    openCart,
    closeCart,
  } = useCart();
  const {
    totalItems: wishCount,
    ready: wishReady,
    items: wishItems,
    removeItem: removeWishlistItem,
  } = useWishlist();
  const { user, isAuthenticated, ready: authReady } = useAuth();
  const { getProductBySlug, settings, hasPage } = useStore();
  const accountHref = isAuthenticated ? "/account" : "/login";
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [wishlistFromBottom, setWishlistFromBottom] = useState(true);
  const cartMounted = cartOpen;
  const [quickAddProduct, setQuickAddProduct] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const bottomBarPanelOpen =
    wishlistOpen || cartMounted || searchOpen || menuOpen;
  const wishlistPopoverRef = useRef(null);
  const mobileWishlistRef = useRef(null);
  const searchAreaRef = useRef(null);
  const mobileSearchRef = useRef(null);
  const mobileSearchTriggerRef = useRef(null);

  useEffect(() => {
    if (!wishlistOpen) return;
    function onClick(event) {
      // Clicks inside the desktop popover or the mobile panel keep it open.
      if (wishlistPopoverRef.current?.contains(event.target)) return;
      if (mobileWishlistRef.current?.contains(event.target)) return;
      // The bottom bar's own button toggles it; don't close here first.
      if (bottomBarRef.current?.contains(event.target)) return;
      setWishlistOpen(false);
    }
    function onKey(event) {
      if (event.key === "Escape") setWishlistOpen(false);
    }
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [wishlistOpen]);

  useEffect(() => {
    if (!searchOpen) return;
    function onClick(event) {
      if (searchAreaRef.current?.contains(event.target)) return;
      if (mobileSearchRef.current?.contains(event.target)) return;
      if (mobileSearchTriggerRef.current?.contains(event.target)) return;
      setSearchOpen(false);
    }
    function onKey(event) {
      if (event.key === "Escape") setSearchOpen(false);
    }
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [searchOpen]);

  const wishlistPreview = wishItems ?? [];

  const openWishlist = () => {
    if (typeof window !== "undefined") {
      setWishlistFromBottom(window.matchMedia("(max-width: 639px)").matches);
    }
    setWishlistOpen(true);
  };

  const closeWishlist = () => {
    setWishlistOpen(false);
  };

  const closeBottomBarPanels = () => {
    if (searchOpen) setSearchOpen(false);
    if (wishlistOpen) closeWishlist();
    if (cartMounted) closeCart();
    if (menuOpen) setMenuOpen(false);
  };

  useEffect(() => {
    if (!wishlistOpen) return;
    const mq = window.matchMedia("(max-width: 639px)");
    const sync = () => setWishlistFromBottom(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, [wishlistOpen]);

  const bottomBarRef = useRef(null);
  // Which bottom-bar tab is highlighted: an open panel wins over the page.
  const bottomActive = cartMounted
    ? "cart"
    : wishlistOpen || pathname === "/wishlist"
      ? "wishlist"
      : pathname === "/"
        ? "home"
        : /^\/(shop|collections|products|search)/.test(pathname)
          ? "shop"
          : ["/account", "/login", "/signup"].includes(pathname)
            ? "account"
            : null;
  const tabState = (id) => (bottomActive === id ? "page" : undefined);

  const openWishlistFromBar = () => {
    if (wishlistOpen) {
      closeWishlist();
    } else {
      if (cartMounted) closeCart();
      if (menuOpen) setMenuOpen(false);
      if (searchOpen) setSearchOpen(false);
      openWishlist();
    }
  };

  const openCartFromBar = () => {
    if (cartMounted) {
      closeCart();
    } else {
      if (wishlistOpen) closeWishlist();
      if (menuOpen) setMenuOpen(false);
      if (searchOpen) setSearchOpen(false);
      openCart();
    }
  };

  if (pathname === "/account") return null;

  return (
    <>
      <StoreHeader />
      <AnimatePresence>
        {wishlistOpen && wishlistFromBottom && (
          <div className="fixed inset-0 z-50">
            <motion.button
              type="button"
              aria-label="Close wishlist"
              onClick={closeWishlist}
              className="absolute inset-0 bg-black/40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
            />
            <motion.aside
              ref={mobileWishlistRef}
              initial={{ y: "-100%", x: 0 }}
              animate={{ x: 0, y: 0 }}
              exit={{ y: "-100%", x: 0, transition: { duration: 0.45, ease: [0.7, 0, 0.84, 0] } }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="fixed left-0 right-0 top-0 z-50 flex h-[58vh] max-h-[calc(100dvh-6rem)] min-h-[24rem] flex-col rounded-b-2xl bg-[var(--surface-elevated)] pt-[env(safe-area-inset-top)] shadow-[0_12px_40px_rgba(0,0,0,0.15)] ring-1 ring-black/10"
            >
              <div className="flex shrink-0 items-baseline justify-between gap-2 border-b border-stone-200 px-5 py-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-stone-500">
                  Wishlist
                </p>
                <p className="text-xs text-stone-600">
                  <span className="font-semibold text-stone-900">
                    Total products
                  </span>{" "}
                  {wishCount}
                </p>
              </div>
              {wishCount === 0 ? (
                <div className="flex min-h-0 flex-1 flex-col px-5 py-4">
                  <p className="mt-2 text-xs text-stone-500">
                    No products in your wishlist yet.
                  </p>
                </div>
              ) : (
                <div className="min-h-0 flex-1 px-5 py-3">
                  <ul
                    className={`space-y-3 ${
                      wishCount > 4
                        ? "erp17-wishlist-scroll max-h-[17.75rem] overflow-y-scroll pr-1"
                        : ""
                    }`}
                  >
                    {wishlistPreview.map((item) => (
                      <li
                        key={item.productId}
                        className="flex items-center gap-3"
                      >
                        <button
                          type="button"
                          className="flex min-w-0 flex-1 cursor-pointer items-center gap-3 text-left"
                          onClick={() => {
                            const product = getProductBySlug(item.slug);
                            closeWishlist();
                            if (product) setQuickAddProduct(product);
                          }}
                        >
                          <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-md bg-stone-200">
                            <ImageWithFallback
                              src={item.image}
                              alt=""
                              useNative
                              imageClassName="object-cover"
                              fallbackClassName="flex h-full w-full items-center justify-center bg-stone-200 text-stone-500"
                              fallbackLabelClassName="text-[9px] font-semibold uppercase tracking-[0.14em]"
                            />
                          </div>
                          <div className="min-w-0">
                            <div className="flex h-12 flex-col justify-between">
                              <div className="truncate text-sm font-medium text-stone-900">
                                {item.name}
                              </div>
                              <div className="text-sm text-stone-700">
                                {formatPrice(item.price, item.currency)}
                              </div>
                            </div>
                          </div>
                        </button>
                        <button
                          type="button"
                          aria-label="Remove from wishlist"
                          onClick={() => removeWishlistItem(item.productId)}
                          className="ml-1 inline-flex h-7 w-7 items-center justify-center text-stone-400 hover:text-stone-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                        >
                          <span aria-hidden className="text-base leading-none">
                            ×
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              <Link
                href="/wishlist"
                className="mx-5 mb-3 mt-0.5 inline-flex w-auto shrink-0 items-center justify-center rounded-full bg-stone-900 px-4 py-2 text-sm font-semibold text-white hover:bg-stone-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                onClick={closeWishlist}
              >
                View all
              </Link>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {cartMounted && (
          <div className="fixed inset-0 z-[80]">
            <motion.button
              type="button"
              aria-label="Close cart"
              onClick={closeCart}
              className="absolute inset-0 bg-black/40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="absolute top-0 right-0 z-[80] flex h-full w-[calc(100%-2.5rem)] max-w-[24rem] flex-col overflow-hidden bg-[var(--surface)] pb-[calc(4.75rem+env(safe-area-inset-bottom))] shadow-2xl sm:w-full sm:pb-0"
              aria-label="Your order"
            >
              <div className="flex shrink-0 items-center justify-between gap-3 bg-[var(--primary)] px-5 py-4 text-white">
                <div className="flex items-center gap-3">
                  <BrandMark className="h-6 w-auto text-[var(--secondary)]" />
                  <div>
                    <h2 className="text-base font-bold leading-tight">
                      Your Order
                    </h2>
                    <p className="text-xs text-white/70">
                      {ready ? totalItems : 0}{" "}
                      {totalItems === 1 ? "item" : "items"}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={closeCart}
                  aria-label="Close cart"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
                >
                  <CloseIcon className="h-5 w-5" />
                </button>
              </div>

              <div className="min-h-0 flex-1 overflow-y-auto">
                {!ready ? (
                  <p className="px-5 py-6 text-sm text-stone-500">Loading…</p>
                ) : cartItems.length === 0 ? (
                  <div className="flex h-full flex-col items-center justify-center px-8 text-center">
                    <span className="flex h-20 w-20 items-center justify-center rounded-full bg-[var(--background)]">
                      <BrandMark className="h-9 w-auto text-[var(--primary)]" />
                    </span>
                    <p className="mt-5 text-lg font-bold text-stone-900">
                      Your order is empty
                    </p>
                    <p className="mt-1 text-sm text-stone-500">
                      Add a few accessories to get started.
                    </p>
                    <Link
                      href="/shop"
                      onClick={closeCart}
                      className="mt-6 inline-flex rounded-full bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-white"
                    >
                      Browse shop
                    </Link>
                  </div>
                ) : (
                  <ul className="space-y-3 p-4">
                    {cartItems.map((line) => {
                      const product = getProductBySlug(line.slug);
                      const sizes = product?.sizes?.length
                        ? product.sizes
                        : [line.size];
                      return (
                        <li
                          key={line.lineId}
                          className="flex gap-3 rounded-2xl border border-stone-200 bg-white p-3"
                        >
                          <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-stone-100">
                            <ImageWithFallback
                              src={line.image}
                              alt=""
                              useNative
                              imageClassName="object-cover"
                              fallbackClassName="flex h-full w-full items-center justify-center bg-stone-200 text-stone-500"
                              fallbackLabelClassName="text-[8px] font-semibold uppercase tracking-[0.12em]"
                            />
                          </div>
                          <div className="flex min-w-0 flex-1 flex-col">
                            <div className="flex items-start justify-between gap-2">
                              <p className="text-sm font-semibold leading-snug text-stone-900">
                                {line.name}
                              </p>
                              <button
                                type="button"
                                onClick={() => removeCartItem(line.lineId)}
                                aria-label={`Remove ${line.name}`}
                                className="-mr-1 -mt-1 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-stone-400 hover:bg-red-50 hover:text-[var(--primary)]"
                              >
                                <TrashIcon className="h-4 w-4" />
                              </button>
                            </div>
                            <div className="mt-1 flex flex-wrap items-center gap-1.5 text-xs text-stone-500">
                              {sizes.length > 1 ? (
                                <select
                                  aria-label={`Variant for ${line.name}`}
                                  value={line.size}
                                  onChange={(event) =>
                                    changeSize(line.lineId, event.target.value)
                                  }
                                  className="rounded-full border border-stone-200 bg-stone-50 px-2 py-0.5 text-xs text-stone-700"
                                >
                                  {sizes.map((size) => (
                                    <option key={size} value={size}>
                                      {sizeOptionLabel(size)}
                                    </option>
                                  ))}
                                </select>
                              ) : (
                                <span>{sizeOptionLabel(line.size)}</span>
                              )}
                              {line.color ? <span>· {line.color}</span> : null}
                            </div>
                            <div className="mt-auto flex items-center justify-between pt-2">
                              <div className="flex items-center rounded-full border border-stone-200">
                                <button
                                  type="button"
                                  aria-label={`Decrease ${line.name}`}
                                  disabled={line.quantity <= 1}
                                  onClick={() =>
                                    updateQuantity(
                                      line.lineId,
                                      line.quantity - 1,
                                    )
                                  }
                                  className="inline-flex h-7 w-7 items-center justify-center rounded-full text-stone-700 disabled:opacity-30"
                                >
                                  −
                                </button>
                                <span className="min-w-6 text-center text-sm font-semibold text-stone-900">
                                  {line.quantity}
                                </span>
                                <button
                                  type="button"
                                  aria-label={`Increase ${line.name}`}
                                  onClick={() =>
                                    updateQuantity(
                                      line.lineId,
                                      line.quantity + 1,
                                    )
                                  }
                                  className="inline-flex h-7 w-7 items-center justify-center rounded-full text-stone-700"
                                >
                                  +
                                </button>
                              </div>
                              <span className="text-sm font-bold text-[var(--primary)]">
                                {formatPrice(
                                  line.price * line.quantity,
                                  line.currency,
                                )}
                              </span>
                            </div>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>

              {ready && cartItems.length > 0 ? (
                <div className="shrink-0 border-t border-stone-200 bg-white px-5 pb-5 pt-4">
                  <div className="flex items-center justify-between text-sm text-stone-600">
                    <span>Subtotal</span>
                    <span className="font-semibold text-stone-900">
                      {formatPrice(subtotal, cartItems[0].currency)}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-stone-400">
                    Delivery charge is added at checkout.
                  </p>
                  <Link
                    href="/checkout"
                    onClick={closeCart}
                    className="mt-4 flex h-12 items-center justify-between rounded-full bg-[var(--primary)] px-6 text-sm font-semibold text-white"
                  >
                    <span>Checkout</span>
                    <span>{formatPrice(subtotal, cartItems[0].currency)}</span>
                  </Link>
                  <Link
                    href="/shop"
                    onClick={closeCart}
                    className="mt-3 block text-center text-sm font-medium text-[var(--primary)]"
                  >
                    + Add more items
                  </Link>
                </div>
              ) : null}
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
      {quickAddProduct ? (
        <QuickAddModal
          product={quickAddProduct}
          onClose={() => setQuickAddProduct(null)}
        />
      ) : null}

      <AnimatePresence>
        {menuOpen && (
          <div className="fixed inset-0 z-[100] sm:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenuOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="absolute left-0 top-0 bottom-0 w-[80%] max-w-sm bg-[var(--background)] shadow-2xl"
            >
              <div className="flex flex-col h-full bg-[var(--background)]">
                <div className="relative flex items-center justify-center bg-[var(--primary)] px-4 py-3">
                  <Link
                    href="/"
                    onClick={() => setMenuOpen(false)}
                    className="inline-flex h-12 max-w-[75%] items-center justify-center"
                    aria-label="Mukto Mart"
                  >
                    <BrandLogo
                      markClassName="h-9 w-auto"
                      nameClassName="text-2xl"
                      taglineClassName="text-[9px] text-white/70"
                    />
                  </Link>
                  <button
                    onClick={() => setMenuOpen(false)}
                    className="absolute right-3.5 p-1.5 text-white/70 hover:text-white"
                  >
                    <CloseIcon className="h-6 w-6" />
                  </button>
                </div>
                <div className="flex gap-3 border-b border-stone-100 px-6 py-5">
                  {authReady && isAuthenticated && user ? (
                    <Link
                      href="/account"
                      onClick={() => setMenuOpen(false)}
                      className="flex w-full items-center gap-3 rounded-xl transition-colors hover:bg-stone-100/70"
                    >
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--primary)] text-white">
                        <UserIcon className="h-5 w-5" />
                      </span>
                      <span className="min-w-0 text-left">
                        <span className="block truncate text-[15px] font-semibold leading-tight text-stone-900">
                          {user.name}
                        </span>
                        <span className="mt-0.5 block text-xs text-stone-500">
                          View Profile
                        </span>
                      </span>
                    </Link>
                  ) : (
                    <>
                      <Link
                        href="/login"
                        onClick={() => setMenuOpen(false)}
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-[var(--primary)] bg-transparent px-4 py-2.5 text-xs font-semibold text-[var(--primary)] transition-colors hover:bg-[var(--primary)] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                      >
                        <UserIcon className="h-4 w-4" />
                        Login
                      </Link>
                      <Link
                        href="/signup"
                        onClick={() => setMenuOpen(false)}
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[var(--primary)] px-4 py-2.5 text-xs font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                      >
                        Register
                      </Link>
                    </>
                  )}
                </div>
                <nav className="flex-1 overflow-y-auto px-6 py-8">
                  <ul className="space-y-6">
                    {[
                      { href: "/", label: "Home", Icon: LuHouse },
                      { href: "/shop", label: "Shop", Icon: LuBookOpen },
                      { href: "/collections", label: "Categories", Icon: LuSparkles },
                      { href: "/about-us", label: "Our Story", Icon: LuInfo },
                      { href: "/contact", label: "Contact", Icon: LuMail },
                      { href: "/track-order", label: "Track Order", Icon: LuBike },
                    ].map(({ href, label, Icon }) => (
                      <li key={href}>
                        <Link
                          href={href}
                          onClick={() => setMenuOpen(false)}
                          className="flex items-center gap-3 text-[17px] font-medium text-stone-900 transition-colors hover:text-[var(--accent)]"
                        >
                          <Icon className="h-[22px] w-[22px] shrink-0 text-[var(--primary)]" aria-hidden />
                          {label}
                        </Link>
                      </li>
                    ))}
                  </ul>

                  <div className="my-6 border-b border-stone-200" />

                  <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-stone-400">
                    Help
                  </p>
                  <ul className="space-y-4">
                    {HELP_LINKS.filter((link) => hasPage(link.href)).map((link) => (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          onClick={() => setMenuOpen(false)}
                          className="block text-base font-medium text-stone-800 transition-colors hover:text-[var(--accent)]"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>

                  <div className="my-6 border-b border-stone-200" />

                  <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-stone-400">
                    My Account
                  </p>
                  <ul className="space-y-6">
                    <li>
                      <Link
                        href="/wishlist"
                        onClick={() => setMenuOpen(false)}
                        className="flex items-center gap-3 text-[17px] font-medium text-stone-900 transition-colors hover:text-[var(--accent)]"
                      >
                        <HeartIcon className="h-[22px] w-[22px] shrink-0 text-[var(--primary)]" />
                        My Favourites
                      </Link>
                    </li>
                  </ul>
                </nav>
                <div className="space-y-4 border-t border-stone-200 bg-[var(--background)] p-6">
                  <div className="space-y-1.5 text-sm text-stone-600">
                    <p className="flex items-center gap-2">
                      <LuClock className="h-4 w-4 text-[var(--primary)]" aria-hidden />
                      Open daily · 10 AM – 9 PM
                    </p>
                    {settings.phone ? (
                      <a
                        href={settings.phoneHref}
                        className="flex items-center gap-2 hover:text-[var(--accent)]"
                      >
                        <LuPhone className="h-4 w-4 text-[var(--primary)]" aria-hidden />
                        {settings.phone}
                      </a>
                    ) : null}
                  </div>
                  <Link
                    href="/contact"
                    onClick={() => setMenuOpen(false)}
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-[var(--primary)] px-4 py-3 text-xs font-bold uppercase tracking-[0.14em] text-[var(--secondary)]"
                  >
                    <LuCalendarCheck className="h-4 w-4" aria-hidden />
                    Contact us
                  </Link>
                </div>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* Mobile bottom bar */}
      <nav ref={bottomBarRef} className="mm-tabbar" aria-label="Quick navigation">
        <Link href="/" onClick={closeBottomBarPanels} className="tab" aria-current={tabState("home")}>
          <span className="ic"><LuHouse size={22} aria-hidden /></span>
          <span className="lb">Home</span>
        </Link>
        <Link href="/shop" onClick={closeBottomBarPanels} className="tab" aria-current={tabState("shop")}>
          <span className="ic"><LuLayoutGrid size={22} aria-hidden /></span>
          <span className="lb">Shop</span>
        </Link>
        <button
          type="button"
          onClick={openCartFromBar}
          className="tab tab-cart"
          aria-label={`Cart, ${ready ? totalItems : 0} items`}
          aria-pressed={cartMounted}
        >
          <span className="bubble">
            <LuShoppingCart size={24} aria-hidden />
            {ready && totalItems > 0 && (
              <span className="badge">{totalItems > 99 ? "99+" : totalItems}</span>
            )}
          </span>
          <span className="lb">Cart</span>
        </button>
        <button
          type="button"
          onClick={openWishlistFromBar}
          className="tab"
          aria-label={`Wishlist, ${wishReady ? wishCount : 0} saved`}
          aria-pressed={wishlistOpen}
          aria-current={tabState("wishlist")}
        >
          <span className="ic">
            <LuHeart size={22} aria-hidden />
            {wishReady && wishCount > 0 && (
              <span className="badge">{wishCount > 99 ? "99+" : wishCount}</span>
            )}
          </span>
          <span className="lb">Wishlist</span>
        </button>
        <Link href={accountHref} onClick={closeBottomBarPanels} className="tab" aria-current={tabState("account")}>
          <span className="ic"><LuUser size={22} aria-hidden /></span>
          <span className="lb">{isAuthenticated ? "Account" : "Login"}</span>
        </Link>
      </nav>
    </>
  );
}
