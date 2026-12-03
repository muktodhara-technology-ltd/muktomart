import { apiBaseUrl, storeDomain } from "./config";
import {
  buildCategoryIndex,
  mapCategories,
  mapMenu,
  mapProduct,
  mapSettings,
  mapSlides,
} from "./mappers";

/** Server-side only: GET an ERP storefront endpoint for this store. Returns `data`. */
export async function storeGet(path, params = {}) {
  const url = new URL(`${apiBaseUrl()}/api/${path.replace(/^\/+/, "")}`);
  url.searchParams.set("domain_name", storeDomain());
  for (const [key, value] of Object.entries(params)) {
    if (value != null && value !== "") url.searchParams.set(key, String(value));
  }
  const res = await fetch(url, {
    headers: { Accept: "application/json" },
    cache: "no-store",
  });
  const json = await res.json().catch(() => null);
  if (!res.ok || !json?.success) {
    const error = new Error(json?.message || `Store API ${res.status} for ${path}`);
    error.status = res.status;
    throw error;
  }
  return json.data;
}

/** Info pages the storefront links to; each shows only when the store has written it in the ERP. */
export const SITE_PAGE_SLUGS = ["exchange-refund", "return-policy", "shipping-policy", "faqs", "privacy-policy"];

// Catalogue, categories and settings change rarely; keep them for a minute so
// every page view is not three API calls.
const TTL_MS = 60_000;
let cached = null;
let inflight = null;

async function buildStore() {
  const origin = apiBaseUrl();
  const [[landing, categoryTree, productList], sitePages, footerMenus] = await Promise.all([
    Promise.allSettled([
      storeGet("ecommerce/landing"),
      storeGet("ecommerce/product-categories"),
      storeGet("ecommerce/products"),
    ]),
    Promise.all(SITE_PAGE_SLUGS.map((slug) => loadCustomPage(slug))),
    // Optional: a missing footer menu just falls back to the built-in links
    storeGet("ecommerce/footer-menus").catch(() => null),
  ]);

  const failed = [landing, categoryTree, productList].find((r) => r.status === "rejected");
  if (failed) {
    console.error("[store] API load failed:", failed.reason?.message ?? failed.reason);
  }

  const landingData = landing.status === "fulfilled" ? landing.value : null;
  const settings = mapSettings(landingData?.settings, origin);
  const categories = mapCategories(
    categoryTree.status === "fulfilled" ? categoryTree.value : [],
    origin,
  );
  const ctx = {
    origin,
    currency: settings.currency,
    categoryIndex: buildCategoryIndex(categories),
  };
  const products = (
    productList.status === "fulfilled" ? productList.value?.products ?? [] : []
  ).map((item) => mapProduct(item, ctx));

  const faqPage = sitePages[SITE_PAGE_SLUGS.indexOf("faqs")];

  return {
    data: {
      settings,
      categories,
      products,
      slides: mapSlides(landingData?.hero_sliders, origin),
      // ERP → Ecommerce → Menus → Footer (empty = the footer's built-in links)
      footerMenu: mapMenu(footerMenus?.footer_menus?.[0]?.items, storeDomain()),
      // Paths of the info pages that exist, e.g. ["/faqs", "/privacy-policy"].
      pages: SITE_PAGE_SLUGS.filter((_, i) => sitePages[i]).map((slug) => `/${slug}`),
      // Question / answer pairs from the FAQs page's FAQ blocks (home page preview).
      faqs: (faqPage?.blocks ?? [])
        .filter((b) => b?.type === "faq")
        .flatMap((b) => (Array.isArray(b.items) ? b.items : []))
        .filter((f) => f?.q && f?.a)
        .map((f) => ({ q: String(f.q), a: String(f.a) })),
    },
    ok: !failed,
  };
}

/**
 * Everything the layout and pages need about the store, mapped to the
 * component shapes. Never throws: when the API is down the site renders empty.
 */
export async function loadStore() {
  const key = `${apiBaseUrl()}|${storeDomain()}`;
  if (cached && cached.key === key && Date.now() - cached.at < TTL_MS) {
    return cached.data;
  }
  if (!inflight) {
    inflight = buildStore()
      .then(({ data, ok }) => {
        // Keep the last good copy when the API has a bad moment.
        if (ok || !cached || cached.key !== key) {
          cached = { key, at: ok ? Date.now() : Date.now() - TTL_MS + 10_000, data };
        }
        return cached.data;
      })
      .finally(() => {
        inflight = null;
      });
  }
  return inflight;
}

/** Full product (all images, description, FAQs) or null when the store has no such product. */
export async function loadProduct(slug) {
  const store = await loadStore();
  let detail;
  try {
    detail = await storeGet("ecommerce/products/by-slug", { slug, related_limit: 0 });
  } catch (error) {
    if (error.status && error.status < 500) return null;
    if (/not found/i.test(error.message)) return null;
    throw error;
  }
  if (!detail?.product) return null;

  const ctx = {
    origin: apiBaseUrl(),
    currency: store.settings.currency,
    categoryIndex: buildCategoryIndex(store.categories),
  };
  const product = mapProduct(detail.product, ctx);
  const listed = store.products.find((p) => p.id === product.id);
  // The detail payload has no tags; the list item does.
  return { ...product, tags: listed?.tags ?? product.tags };
}

// ERP rich text is written by store staff; drop anything that could run script.
function safeHtml(html) {
  return String(html ?? "")
    .replace(/<(script|style|iframe|object|embed)[\s\S]*?<\/\1>/gi, "")
    .replace(/<(script|style|iframe|object|embed)[^>]*\/?>/gi, "")
    .replace(/\son\w+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, "")
    .replace(/(href|src)\s*=\s*(["'])\s*javascript:[^"']*\2/gi, '$1="#"');
}

/**
 * A page written in ERP → Ecommerce → Website Pages (custom page), or null when the
 * store has no published page at that URL.
 */
export async function loadCustomPage(slug) {
  let data;
  try {
    data = await storeGet("ecommerce/custom-page", { path: slug });
  } catch (error) {
    if (error.status && error.status < 500) return null;
    console.error("[store] custom page load failed:", error.message);
    return null;
  }
  const page = data?.page;
  if (!page) return null;
  const settings = page.page_settings && typeof page.page_settings === "object" ? page.page_settings : {};
  return {
    title: page.page_title || "",
    // Pages built in Website Pages carry blocks; older ones only HTML.
    blocks: Array.isArray(settings.blocks) ? settings.blocks : [],
    html: safeHtml(page.page_description),
    seoTitle: settings.seo_title || "",
    seoDescription: settings.seo_description || "",
    updatedAt: page.updated_at ?? null,
  };
}
