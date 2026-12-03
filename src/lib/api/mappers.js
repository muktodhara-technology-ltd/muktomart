/**
 * ERP storefront API payloads → the shapes the Mukto Mart components use.
 * Pure functions: run on the server (loader) so the browser gets ready-to-render data.
 */

/** Absolute URL for an ERP file path ("storage/x.jpg", "/storage/x.jpg" or already absolute). */
export function absoluteUrl(path, origin) {
  if (!path || typeof path !== "string") return null;
  if (/^https?:\/\//i.test(path) || path.startsWith("data:")) return path;
  if (path.startsWith("/images/placeholder")) return null;
  return `${origin}/${path.replace(/^\/+/, "")}`;
}

/** ERP descriptions come from a rich-text editor; the storefront shows plain text. */
function plainText(html) {
  return String(html ?? "")
    .replace(/<(br|\/p|\/div|\/li)[^>]*>/gi, "\n")
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;/g, "'")
    .replace(/[ \t]+/g, " ")
    .replace(/\s*\n\s*/g, "\n")
    .trim();
}

function slugify(value) {
  return String(value ?? "")
    .toLowerCase()
    .trim()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function telHref(phone) {
  const digits = String(phone ?? "").replace(/[^\d+]/g, "");
  if (!digits) return "";
  if (digits.startsWith("+")) return `tel:${digits}`;
  if (digits.startsWith("880")) return `tel:+${digits}`;
  if (digits.startsWith("0")) return `tel:+88${digits}`;
  return `tel:${digits}`;
}

export function mapSettings(raw, origin) {
  const s = raw ?? {};
  const addressLines = [
    s.address,
    [s.city, s.state, s.zip].filter(Boolean).join(", "),
  ].filter((line) => line && String(line).trim());
  return {
    id: s.id ?? null,
    storeName: s.store_name || "Mukto Mart",
    phone: s.phone || "",
    phoneHref: telHref(s.phone),
    email: s.email || "",
    addressLines,
    logo: absoluteUrl(s.logo, origin),
    favicon: absoluteUrl(s.favicon, origin),
    currency: s.base_currency?.code || "BDT",
    currencyId: s.base_currency_id ?? s.base_currency?.id ?? null,
    allowGuestCheckout: Number(s.allow_guest_checkout ?? 1) === 1,
    packingCharge:
      Number(s.packing_charge_status) === 1 ? Number(s.packing_charge) || 0 : 0,
    metaTitle: s.meta_title || "",
    metaDescription: s.meta_description || "",
    social: Array.isArray(s.social_media) ? s.social_media : [],
  };
}

/** Category tree → top-level categories, each with its children as sub-categories. */
export function mapCategories(tree, origin) {
  if (!Array.isArray(tree)) return [];
  return tree.map((cat) => {
    const id = cat.slug || slugify(cat.name) || String(cat.id);
    const children = Array.isArray(cat.children) ? cat.children : [];
    return {
      id,
      apiId: cat.id,
      title: cat.name,
      label: cat.name,
      image: absoluteUrl(cat.cat_image, origin),
      banner: absoluteUrl(cat.cat_banner, origin),
      subcategories: children.map((child) => ({
        id: child.slug || slugify(child.name) || String(child.id),
        apiId: child.id,
        title: child.name,
      })),
    };
  });
}

/** slug of any category (top or sub) → { category, subcategory } as top-level / child slugs. */
export function buildCategoryIndex(categories) {
  const index = new Map();
  for (const cat of categories) {
    index.set(cat.id, { category: cat.id, subcategory: undefined });
    for (const sub of cat.subcategories) {
      index.set(sub.id, { category: cat.id, subcategory: sub.id });
    }
  }
  return index;
}

const COLOR_ATTRIBUTE = /colou?r/i;

function variantOptions(item) {
  if (Array.isArray(item.variants) && item.variants.length > 0) return item.variants;
  // Detail payload has rows only: rebuild { name, options } from their attributes.
  const buckets = new Map();
  for (const row of item.variations ?? []) {
    for (const [name, value] of Object.entries(row.attributes ?? {})) {
      if (!name || value == null || value === "") continue;
      if (!buckets.has(name)) buckets.set(name, []);
      const list = buckets.get(name);
      if (!list.includes(String(value))) list.push(String(value));
    }
  }
  return [...buckets].map(([name, options]) => ({ name, options }));
}

function deriveTags(rawTags, onSale) {
  const raw = (rawTags ?? []).map((t) => String(t).toLowerCase().trim()).filter(Boolean);
  const tags = new Set(raw);
  if (raw.some((t) => /new|arrival/.test(t))) tags.add("new");
  if (raw.some((t) => /featured|best|popular|top/.test(t))) tags.add("featured");
  if (onSale || raw.some((t) => /sale|offer|deal|discount/.test(t))) tags.add("sale");
  return [...tags];
}

/**
 * One storefront product (list item or by-slug detail) → Mukto Mart product.
 * `ctx`: { origin, categoryIndex, currency }
 */
export function mapProduct(item, ctx) {
  const price = Number(item.price ?? item.display_price ?? 0);
  const oldPrice = item.old_price != null ? Number(item.old_price) : null;
  const compareAtPrice = oldPrice != null && oldPrice > price ? oldPrice : undefined;

  const categorySlug =
    (typeof item.category === "string" ? item.category : item.category?.slug) ??
    item.category_info?.slug ??
    null;
  const placement = (categorySlug && ctx.categoryIndex.get(categorySlug)) || {
    category: categorySlug ?? "",
    subcategory: undefined,
  };

  const options = variantOptions(item);
  const colorAttr = options.find((v) => COLOR_ATTRIBUTE.test(v.name));
  const sizeAttr = options.find((v) => !COLOR_ATTRIBUTE.test(v.name));

  const imageSources = Array.isArray(item.images) && item.images.length > 0
    ? [...item.images]
        .sort((a, b) => (b?.is_primary ? 1 : 0) - (a?.is_primary ? 1 : 0) || (a?.sort_order ?? 0) - (b?.sort_order ?? 0))
        .map((img) => (typeof img === "string" ? img : img?.image_url ?? img?.image_path))
    : [item.image_url];
  const images = imageSources
    .map((src) => absoluteUrl(src, ctx.origin))
    .filter(Boolean);

  return {
    id: String(item.id),
    slug: item.slug ?? String(item.id),
    name: item.product_name ?? item.title ?? "",
    code: item.product_code ?? "",
    // Full text on by-slug; list items carry only a short excerpt.
    description: plainText(item.description ?? item.short_description),
    price,
    compareAtPrice,
    discountLabel: item.discount_value ?? null,
    currency: ctx.currency,
    category: placement.category,
    subcategory: placement.subcategory,
    categoryName: item.category_info?.name ?? item.category?.name ?? "",
    tags: deriveTags(item.tags, compareAtPrice != null),
    sizes: sizeAttr?.options ?? [],
    sizeAttribute: sizeAttr?.name ?? null,
    colors: (colorAttr?.options ?? []).map((name) => ({
      name,
      hex: name.toLowerCase().replace(/\s+/g, ""),
    })),
    colorAttribute: colorAttr?.name ?? null,
    images,
    stock: item.stock != null ? Number(item.stock) : null,
    variations: (item.variations ?? [])
      .filter((v) => v.is_active !== false)
      .map((v) => ({
        id: v.id,
        sku: v.sku,
        price: Number(v.price) || 0,
        stock: Number(v.stock) || 0,
        image: absoluteUrl(v.image_url, ctx.origin),
        attributes: v.attributes ?? {},
      })),
    rating: item.rating != null ? Number(item.rating) : null,
    reviewsCount: item.reviews_count != null ? Number(item.reviews_count) : null,
    faqs: Array.isArray(item.faqs) ? item.faqs : [],
  };
}

export function mapSlides(sliders, origin) {
  if (!Array.isArray(sliders)) return [];
  return sliders
    .map((slide) => ({
      id: String(slide.id),
      title: slide.title ?? "",
      text: slide.description ?? "",
      link: slide.link || "",
      image: absoluteUrl(slide.image, origin),
    }))
    .filter((slide) => slide.image);
}

/**
 * ERP menu items ({ name, url, sub_menu }) → { label, href, external, children }.
 * Links to this store's own domain become site paths so they open in the same tab.
 */
export function mapMenu(items, domain = "") {
  if (!Array.isArray(items)) return [];
  const host = String(domain).replace(/^www\./i, "").toLowerCase();
  return items
    .map((item) => {
      const label = String(item?.name || "").trim();
      let href = String(item?.url || "").trim();
      if (!label) return null;
      let external = false;
      if (/^https?:\/\//i.test(href)) {
        try {
          const u = new URL(href);
          const h = u.hostname.replace(/^www\./i, "").toLowerCase();
          if (host && h === host) href = `${u.pathname}${u.search}${u.hash}` || "/";
          else external = true;
        } catch {
          external = true;
        }
      } else if (/^(mailto|tel):/i.test(href)) {
        external = true;
      } else if (href && !href.startsWith("/")) {
        href = `/${href}`;
      }
      return { label, href: href || null, external, children: mapMenu(item?.sub_menu, domain) };
    })
    .filter(Boolean);
}
