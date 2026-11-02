"use client";

import Link from "next/link";
import { LuArrowRight } from "react-icons/lu";
import { BrandMark } from "@/components/layout/brand-logo";
import { ImageWithFallback } from "@/components/ui/image-with-fallback";
import { buildShopEditHref, shopHrefForCategory } from "@/data/shop-edits";
import { useStore } from "@/contexts/store-context";

/** Tag-based collections, shown as extra tiles on the /collections page. Pictures come from their products. */
export const MENU_TAG_COLLECTIONS = [
  {
    id: "featured",
    title: "Best Sellers",
    href: buildShopEditHref("featured"),
    tag: "featured",
  },
  {
    id: "new",
    title: "New Arrivals",
    href: buildShopEditHref("new-arrivals"),
    tag: "new",
  },
  {
    id: "sale",
    title: "This Week's Offers",
    href: buildShopEditHref("sale"),
    tag: "sale",
  },
  {
    id: "all",
    title: "All Products",
    href: buildShopEditHref("all-products"),
  },
];

export const MENU_HIGHLIGHTS = [
  {
    eyebrow: "Best sellers",
    title: "Most-ordered accessories right now",
    href: buildShopEditHref("featured"),
    tag: "featured",
  },
  {
    eyebrow: "Just landed",
    title: "New devices added this week",
    href: buildShopEditHref("new-arrivals"),
    tag: "new",
  },
  {
    eyebrow: "This week's offers",
    title: "Popular accessories at a lower price",
    href: buildShopEditHref("sale"),
    tag: "sale",
  },
];

function itemCount(count) {
  return `${count} ${count === 1 ? "item" : "items"}`;
}

export function MenuDivider({ className = "" }) {
  return (
    <div
      className={`flex items-center justify-center gap-3 ${className}`}
      aria-hidden
    >
      <span className="h-px w-12 bg-[var(--secondary)]/60" />
      <BrandMark className="h-5 w-auto text-[var(--secondary)]" />
      <span className="h-px w-12 bg-[var(--secondary)]/60" />
    </div>
  );
}

/**
 * Image tiles, one per product category. `withCollections` adds the
 * tag-based collections (best sellers, new, offers, all products) after them.
 */
export function MenuCategoryGrid({ className = "", withCollections = false }) {
  const { products, categories } = useStore();
  const items = [
    ...categories.map((category) => {
      const inCategory = products.filter((p) => p.category === category.id);
      return {
        id: category.id,
        title: category.title,
        image: category.image ?? inCategory[0]?.images?.[0],
        href: shopHrefForCategory(category.id),
        count: inCategory.length,
      };
    }),
    ...(withCollections
      ? MENU_TAG_COLLECTIONS.map((collection) => {
          const tagged = collection.tag
            ? products.filter((p) => p.tags?.includes(collection.tag))
            : products;
          return {
            id: `tag-${collection.id}`,
            title: collection.title,
            image: tagged[0]?.images?.[0],
            href: collection.href,
            count: tagged.length,
          };
        })
      : []),
  ];

  return (
    <ul
      className={`grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-4 sm:gap-x-6 ${className}`}
  >
      {items.map((category) => (
        <li key={category.id}>
          <Link
            href={category.href}
            className="flex flex-col items-center text-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--secondary)]"
          >
            <span className="relative block aspect-square w-full max-w-[13rem] rounded-full border border-[var(--secondary)]/50 p-2 sm:p-2.5">
              <span className="relative block h-full w-full overflow-hidden rounded-full bg-stone-200 shadow-[0_12px_30px_-12px_rgba(165,30,34,0.45)]">
                <ImageWithFallback
                  src={category.image}
                  alt=""
                  sizes="(max-width: 640px) 45vw, 208px"
                  imageClassName="object-cover"
                />
              </span>
            </span>
            <span className="mt-4 font-[family-name:var(--font-display)] text-xl font-semibold text-stone-900 sm:text-2xl">
              {category.title}
            </span>
            <span className="mt-0.5 text-xs font-medium uppercase tracking-[0.16em] text-stone-500">
              {itemCount(category.count)}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** Wide banner cards for tagged products (best sellers, new, offers). */
export function MenuHighlightGrid({ className = "" }) {
  const { products } = useStore();
  const tagged = (tag) => products.filter((p) => p.tags?.includes(tag));

  return (
    <ul className={`grid gap-4 lg:grid-cols-3 lg:gap-5 ${className}`}>
      {MENU_HIGHLIGHTS.map((item) => (
        <li key={item.href}>
          <Link
            href={item.href}
            className="relative flex aspect-[16/9] overflow-hidden rounded-2xl bg-stone-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--secondary)] lg:aspect-[4/3]"
          >
            <ImageWithFallback
              src={tagged(item.tag)[0]?.images?.[0]}
              alt=""
              sizes="(max-width: 1024px) 100vw, 33vw"
              imageClassName="object-cover"
            />
            <span
              className="absolute inset-0 bg-gradient-to-r from-[var(--primary)]/95 via-[var(--primary)]/60 to-transparent"
              aria-hidden
            />
            <span className="relative z-10 flex max-w-[75%] flex-col justify-center p-6 sm:p-8 lg:p-7">
              <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[var(--secondary)]">
                {item.eyebrow}
              </span>
              <span className="mt-2 font-[family-name:var(--font-display)] text-2xl font-semibold leading-tight text-white sm:text-3xl lg:text-[1.65rem]">
                {item.title}
              </span>
              <span className="mt-2 text-xs text-white/70">
                {itemCount(tagged(item.tag).length)}
              </span>
              <span className="mt-5 inline-flex w-fit items-center gap-2 rounded-full bg-[var(--secondary)] px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] text-[var(--primary)]">
                View products
                <LuArrowRight className="h-3.5 w-3.5" aria-hidden />
              </span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
