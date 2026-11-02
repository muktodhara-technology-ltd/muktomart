/**
 * Collection slugs — URLs use /collections/[slug].
 * One per ERP product category (slug = category slug), plus the tag-based ones below.
 */
const TAG_EDITS = {
  "new-arrivals": { label: "New arrivals", tag: "new" },
  "all-products": { label: "All products" },
  sale: { label: "This week's offers", tag: "sale" },
  featured: { label: "Best sellers", tag: "featured" },
};

export function buildShopEdits(categories) {
  return {
    ...Object.fromEntries(
      (categories ?? []).map((c) => [c.id, { label: c.title, category: c.id }]),
    ),
    ...TAG_EDITS,
  };
}

export function getShopEdit(slug, categories) {
  if (!slug || typeof slug !== "string") return null;
  return buildShopEdits(categories)[slug] ?? null;
}

export function buildShopEditHref(slug) {
  return `/collections/${encodeURIComponent(slug)}`;
}

/** First path segment after /collections/ (not the index page). */
export function parseCollectionEditSlugFromPathname(pathname) {
  if (typeof pathname !== "string" || !pathname.startsWith("/collections/")) {
    return "";
  }
  const seg = pathname.slice("/collections/".length).split("/")[0] ?? "";
  if (!seg) return "";
  try {
    return decodeURIComponent(seg);
  } catch {
    return seg;
  }
}

/** PDP / footer: every category has its own /collections/[slug] page. */
export function shopHrefForCategory(categoryId) {
  return buildShopEditHref(categoryId);
}

/** Category page filtered to one sub-category, e.g. Power Backup → Power Banks. */
export function subcategoryHref(categoryId, subId) {
  const base = shopHrefForCategory(categoryId);
  return `${base}${base.includes("?") ? "&" : "?"}sub=${encodeURIComponent(subId)}`;
}
