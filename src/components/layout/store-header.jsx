"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  LuBatteryCharging,
  LuCctv,
  LuChevronRight,
  LuChevronDown,
  LuCircleHelp,
  LuClock,
  LuCookingPot,
  LuHeadphones,
  LuHeart,
  LuHouse,
  LuInfo,
  LuLaptop,
  LuLayoutGrid,
  LuLightbulb,
  LuMail,
  LuMenu,
  LuPhone,
  LuSmartphone,
  LuStore,
  LuTag,
  LuTruck,
  LuUser,
  LuUtensils,
  LuWrench,
  LuX,
} from "react-icons/lu";
import { useAuth } from "@/contexts/auth-context";
import { useCart } from "@/contexts/cart-context";
import { useCountry } from "@/contexts/country-context";
import { useStore } from "@/contexts/store-context";
import { useWishlist } from "@/contexts/wishlist-context";
import { buildShopEditHref, shopHrefForCategory, subcategoryHref } from "@/data/shop-edits";
import { COUNTRY_LIST } from "@/lib/country-config";
import "./store-chrome.css";

export const SITE_SEARCH_ID = "site-search";

// Icons for well-known category slugs; anything else gets the grid icon.
const CATEGORY_ICONS = [
  [/power|ups|battery/, LuBatteryCharging],
  [/mobile|phone/, LuSmartphone],
  [/computer|laptop|it\b/, LuLaptop],
  [/audio|sound|headphone/, LuHeadphones],
  [/network|security|cctv|camera/, LuCctv],
  [/smart|light/, LuLightbulb],
  [/kitchen|appliance/, LuCookingPot],
  [/crockery|dining|dinner/, LuUtensils],
];

function categoryIcon(id) {
  return CATEGORY_ICONS.find(([pattern]) => pattern.test(id))?.[1] ?? LuLayoutGrid;
}

/** Header nav, sub-menus and sidebar, built from the ERP categories. */
function buildNavigation(categories) {
  const categoryLinks = categories.map((c) => ({
    href: shopHrefForCategory(c.id),
    label: c.title,
    icon: categoryIcon(c.id),
    catId: c.id,
  }));

  // Sub-menu contents: each category's sub-categories.
  // Categories without sub-categories get no sub-menu.
  const submenus = Object.fromEntries(
    categories.map((c) => [
      c.id,
      (c.subcategories ?? []).map((sub) => ({
        ...sub,
        href: subcategoryHref(c.id, sub.id),
      })),
    ]),
  );

  const nav = [
    { href: "/shop", label: "Shop", icon: LuStore },
    ...categoryLinks,
    { href: buildShopEditHref("sale"), label: "Offers", icon: LuTag },
    { href: "/contact", label: "Installation", icon: LuWrench, highlight: true },
  ];

  // Phone and tablet sidebar, grouped.
  const sidebarGroups = [
    {
      title: "Shop",
      links: [
        { href: "/", label: "Home", icon: LuHouse },
        { href: "/shop", label: "All products", icon: LuStore },
        ...categoryLinks,
        { href: buildShopEditHref("sale"), label: "This week's offers", icon: LuTag },
        { href: "/collections", label: "All categories", icon: LuLayoutGrid },
      ],
    },
    {
      title: "Help",
      links: [
        { href: "/contact", label: "Installation service", icon: LuWrench },
        { href: "/track-order", label: "Track order", icon: LuTruck },
        { href: "/faqs", label: "FAQs", icon: LuCircleHelp },
        { href: "/about-us", label: "About us", icon: LuInfo },
        { href: "/contact", label: "Contact", icon: LuMail },
      ],
    },
  ];

  return { nav, submenus, sidebarGroups };
}

/** Desktop menu label as rendered, used for measuring. */
function NavLabel({ item, hasSub }) {
  return (
    <>
      {item.label}
      {hasSub ? <LuChevronDown className="caret" size={14} aria-hidden /> : null}
    </>
  );
}

/**
 * Desktop category bar. Shows as many items as fit on one line; the rest go
 * into an "Others" dropdown at the right end, so a store with many
 * categories never pushes the menu off screen.
 */
function CategoryNav({ nav, submenus, pathname }) {
  const wrapRef = useRef(null);
  const measureRef = useRef(null);
  const [visibleCount, setVisibleCount] = useState(nav.length);
  const navKey = nav.map((item) => item.href).join("|");

  useLayoutEffect(() => {
    const wrap = wrapRef.current;
    const measure = measureRef.current;
    if (!wrap || !measure) return undefined;

    const fit = () => {
      const style = getComputedStyle(wrap);
      const gap = parseFloat(style.columnGap) || 0;
      const available =
        wrap.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
      const nodes = [...measure.children];
      const moreWidth = nodes.pop()?.offsetWidth ?? 0;
      const widths = nodes.map((node) => node.offsetWidth);
      const total = widths.reduce((sum, w) => sum + w + gap, 0);
      if (total <= available) {
        setVisibleCount(widths.length);
        return;
      }
      let used = moreWidth;
      let count = 0;
      while (count < widths.length && used + widths[count] + gap <= available) {
        used += widths[count] + gap;
        count += 1;
      }
      setVisibleCount(count);
    };

    const observer = new ResizeObserver(fit);
    observer.observe(wrap);
    return () => observer.disconnect();
  }, [navKey]);

  const shown = nav.slice(0, visibleCount);
  const hidden = nav.slice(visibleCount);
  const hiddenActive = hidden.some((item) => {
    const base = item.href.split("?")[0];
    return pathname === base || pathname.startsWith(`${base}/`);
  });

  return (
    <nav className="catnav" aria-label="Main">
      <div className="wrap" ref={wrapRef}>
        {/* Invisible copy of every item (+ "Others") so widths can be measured. */}
        <div className="catnav-measure" ref={measureRef} aria-hidden="true">
          {nav.map((item) => (
            <div key={item.href} className="nav-item">
              <span className="nav-trigger">
                <NavLabel item={item} hasSub={Boolean(item.catId && submenus[item.catId]?.length)} />
              </span>
            </div>
          ))}
          <div className="nav-item">
            <span className="nav-trigger">
              <NavLabel item={{ label: "Others" }} hasSub />
            </span>
          </div>
        </div>

        {shown.map((item, i) => {
          const items = item.catId ? submenus[item.catId] : null;
          if (!items?.length) {
            return (
              <div key={item.href} className="nav-item">
                <Link
                  href={item.href}
                  className={item.highlight ? "hl" : undefined}
                  aria-current={pathname === item.href ? "page" : undefined}
                >
                  {item.label}
                </Link>
              </div>
            );
          }
          // Parent with submenu: button only (no navigate) — open panel on hover/focus.
          const parentBase = item.href.split("?")[0];
          const parentActive =
            pathname === parentBase || pathname.startsWith(`${parentBase}/`);
          return (
            <div key={item.href} className={`nav-item has-sub${i > shown.length / 2 ? " to-left" : ""}`}>
              <button
                type="button"
                className="nav-trigger"
                aria-haspopup="true"
                aria-current={parentActive ? "true" : undefined}
              >
                <NavLabel item={item} hasSub />
              </button>
              {/* Blur after a click so :focus-within doesn't keep the panel open. */}
              <div className="submenu" onClick={(e) => e.target.closest("a")?.blur()}>
                <ul>
                  {items.map((sub) => (
                    <li key={sub.id}>
                      <Link href={sub.href}>
                        <span className="nm">{sub.title}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          );
        })}

        {hidden.length > 0 ? (
          <div className="nav-item has-sub to-left nav-more">
            <button
              type="button"
              className="nav-trigger"
              aria-haspopup="true"
              aria-current={hiddenActive ? "true" : undefined}
            >
              <NavLabel item={{ label: "Others" }} hasSub />
            </button>
            <div className="submenu more-menu" onClick={(e) => e.target.closest("a")?.blur()}>
              <ul>
                {hidden.map((item) => {
                  const subs = item.catId ? submenus[item.catId] ?? [] : [];
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className={item.highlight ? "hl" : undefined}
                        aria-current={pathname === item.href ? "page" : undefined}
                      >
                        <span className="nm">{item.label}</span>
                      </Link>
                      {subs.length > 0 ? (
                        <ul className="more-sub">
                          {subs.map((sub) => (
                            <li key={sub.id}>
                              <Link href={sub.href}>
                                <span className="nm">{sub.title}</span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        ) : null}
      </div>
    </nav>
  );
}

/** Top bar + sticky header (logo, search, account, favourites, order, nav). */
export function StoreHeader() {
  const { categories, settings, hasPage } = useStore();
  const { nav: NAV, submenus: SUBMENUS, sidebarGroups } = buildNavigation(categories);
  const SIDEBAR_GROUPS = sidebarGroups.map((group) => ({
    ...group,
    links: group.links.filter((link) => hasPage(link.href)),
  }));
  const pathname = usePathname();
  const router = useRouter();
  const { totalItems, ready: cartReady, openCart } = useCart();
  const { totalItems: wishCount, ready: wishReady } = useWishlist();
  const { isAuthenticated } = useAuth();
  const { countryCode, setCountryCode } = useCountry();
  const [search, setSearch] = useState("");
  // The sidebar remembers which page it was opened on, so navigating closes it.
  const [menuPath, setMenuPath] = useState(null);
  const menuOpen = menuPath === pathname;
  const burgerRef = useRef(null);
  const closeRef = useRef(null);
  const accountHref = isAuthenticated ? "/account" : "/login";
  // Which category is expanded in the sidebar.
  const [openCat, setOpenCat] = useState(null);

  const openMenu = () => setMenuPath(pathname);
  // Following a sidebar link always closes it, even when it points to this page.
  const leaveMenu = () => setMenuPath(null);
  const closeMenu = () => {
    setMenuPath(null);
    burgerRef.current?.focus();
  };

  useEffect(() => {
    if (!menuOpen) return undefined;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e) => {
      if (e.key === "Escape") {
        setMenuPath(null);
        burgerRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const doSearch = (e) => {
    e.preventDefault();
    const q = search.trim();
    router.push(q ? `/search?q=${encodeURIComponent(q)}` : "/search");
  };

  const countrySelect = (id) => (
    <>
      <label className="sr-only" htmlFor={id}>Select your country</label>
      {/* suppressHydrationWarning: flag emoji + localStorage country can differ SSR vs client */}
      <select
        id={id}
        value={countryCode}
        onChange={(e) => setCountryCode(e.target.value)}
        suppressHydrationWarning
      >
        {COUNTRY_LIST.map((c) => (
          <option key={c.code} value={c.code}>
            {`${c.flag} ${c.code}`}
          </option>
        ))}
      </select>
    </>
  );

  return (
    <>
      <div className="mm-topbar">
        <div className="wrap">
          <div className="group">
            <span>Open daily · 10 AM – 9 PM</span>
            {settings.phone ? <a href={settings.phoneHref}>{settings.phone}</a> : null}
          </div>
          <div className="group">
            <span>Cash on delivery nationwide</span>
            <Link href="/track-order">Track order</Link>
            {countrySelect("site-country")}
          </div>
        </div>
      </div>

      <header className="mm-header">
        <div className="wrap head-row">
          <button
            ref={burgerRef}
            type="button"
            className="burger"
            aria-label="Open menu"
            aria-expanded={menuOpen}
            aria-controls="mm-sidebar"
            onClick={openMenu}
          >
            <LuMenu size={24} aria-hidden />
          </button>
          <Link href="/" className="logo" aria-label={`${settings.storeName} home`}>
            <b>Mukto<span>Mart</span></b>
            <small>muktomart.com</small>
          </Link>
          <form className="search" role="search" onSubmit={doSearch}>
            <label htmlFor={SITE_SEARCH_ID} className="sr-only">Search accessories</label>
            <input id={SITE_SEARCH_ID} type="search" placeholder="Search accessories" autoComplete="off" value={search} onChange={(e) => setSearch(e.target.value)} />
            <button type="submit" aria-label="Search">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></svg>
              <span className="label">Search</span>
            </button>
          </form>
          <nav className="head-actions" aria-label="Account, favourites and order">
            <Link href={accountHref} className="icon-btn" aria-label={isAuthenticated ? "Account" : "Login"}>
              <LuUser size={22} strokeWidth={1.8} aria-hidden />
              <span className="label">{isAuthenticated ? "Account" : "Login"}</span>
            </Link>
            <Link href="/wishlist" className="icon-btn fav-btn" aria-label={`Favourites, ${wishReady ? wishCount : 0} saved`}>
              <LuHeart size={22} strokeWidth={1.8} aria-hidden />
              <span className="label">Favourites</span>
            </Link>
            <button type="button" className="icon-btn cart" onClick={openCart} aria-label={`Your cart, ${cartReady ? totalItems : 0} items`}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.5L21 8H6.2" /><circle cx="10" cy="20" r="1.3" /><circle cx="17" cy="20" r="1.3" /></svg>
              <span className="label">Cart</span>
              <span className="badge">{cartReady ? totalItems : 0}</span>
            </button>
          </nav>
        </div>
        <CategoryNav nav={NAV} submenus={SUBMENUS} pathname={pathname} />
      </header>

      {/* Phone & tablet sidebar */}
      <div className={`mm-scrim${menuOpen ? " open" : ""}`} onClick={closeMenu} aria-hidden="true" />
      <aside
        id="mm-sidebar"
        className={`mm-sidebar${menuOpen ? " open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        inert={!menuOpen}
      >
        <div className="sb-head">
          <Link href="/" className="logo" aria-label={`${settings.storeName} home`} onClick={leaveMenu}>
            <b>Mukto<span>Mart</span></b>
            <small>muktomart.com</small>
          </Link>
          <button ref={closeRef} type="button" className="sb-close" aria-label="Close menu" onClick={closeMenu}>
            <LuX size={22} aria-hidden />
          </button>
        </div>

        <div className="sb-quick">
          <Link href={accountHref} onClick={leaveMenu}>
            <LuUser size={20} aria-hidden />
            {isAuthenticated ? "My account" : "Login"}
          </Link>
          <Link href="/wishlist" onClick={leaveMenu}>
            <LuHeart size={20} aria-hidden />
            Favourites
            {wishReady && wishCount > 0 ? <span className="count">{wishCount}</span> : null}
          </Link>
        </div>

        <nav className="sb-body" aria-label="Site">
          {SIDEBAR_GROUPS.map((group) => (
            <div key={group.title} className="sb-group">
              <p className="sb-title">{group.title}</p>
              <ul>
                {group.links.map(({ href, label, icon: Icon, catId }) => {
                  const items = catId ? SUBMENUS[catId] : null;
                  const expanded = openCat === catId;
                  if (!items?.length) {
                    return (
                      <li key={label}>
                        <Link href={href} aria-current={pathname === href ? "page" : undefined} onClick={leaveMenu}>
                          <span className="ico"><Icon size={19} aria-hidden /></span>
                          <span className="txt">{label}</span>
                          <LuChevronRight className="chev" size={16} aria-hidden />
                        </Link>
                      </li>
                    );
                  }
                  return (
                    <li key={label} className={`sb-cat${expanded ? " open" : ""}`}>
                      <div className="sb-cat-row">
                        <Link href={href} aria-current={pathname === href ? "page" : undefined} onClick={leaveMenu}>
                          <span className="ico"><Icon size={19} aria-hidden /></span>
                          <span className="txt">{label}</span>
                        </Link>
                        <button
                          type="button"
                          className="sb-toggle"
                          aria-expanded={expanded}
                          aria-controls={`sb-sub-${catId}`}
                          aria-label={`${expanded ? "Hide" : "Show"} ${label} sub-categories`}
                          onClick={() => setOpenCat(expanded ? null : catId)}
                        >
                          <LuChevronDown size={18} aria-hidden />
                        </button>
                      </div>
                      <ul id={`sb-sub-${catId}`} className="sb-sub" hidden={!expanded}>
                        {items.map((sub) => (
                          <li key={sub.id}>
                            <Link href={sub.href} onClick={leaveMenu}>
                              <span className="txt">{sub.title}</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>

        <div className="sb-foot">
          {settings.phone ? (
            <a href={settings.phoneHref} className="sb-line">
              <LuPhone size={18} aria-hidden />
              {settings.phone}
            </a>
          ) : null}
          <p className="sb-line">
            <LuClock size={18} aria-hidden />
            Open daily · 10 AM – 9 PM
          </p>
          <div className="sb-line sb-country">{countrySelect("sidebar-country")}</div>
        </div>
      </aside>
    </>
  );
}
