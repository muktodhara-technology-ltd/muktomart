"use client";

import { useMemo } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useStore } from "@/contexts/store-context";
import { parseCollectionEditSlugFromPathname } from "@/data/shop-edits";
import { ProductCard } from "./product-card";

export function ProductsCatalog({ products }) {
  const { categories, getShopEdit } = useStore();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const pathSlug = parseCollectionEditSlugFromPathname(pathname);
  const querySlug = searchParams.get("edit")?.trim() ?? "";
  const editSlug = pathSlug || querySlug;
  const edit = editSlug ? getShopEdit(editSlug) : null;
  const categoryFromUrl = searchParams.get("category") ?? "";
  const tagFromUrl = searchParams.get("tag") ?? "";
  const subFromUrl = searchParams.get("sub") ?? "";
  const categoryId = edit?.category ?? categoryFromUrl;
  const subcategories =
    categories.find((c) => c.id === categoryId)?.subcategories ?? [];
  const activeSub = subcategories.some((s) => s.id === subFromUrl) ? subFromUrl : "";

  const filtered = useMemo(() => {
    let list = [...products];

    if (edit) {
      if (edit.tag) {
        list = list.filter((p) => p.tags?.includes(edit.tag));
      } else if (edit.category) {
        list = list.filter((p) => p.category === edit.category);
      }
      if (activeSub) list = list.filter((p) => p.subcategory === activeSub);
      return list;
    }

    if (tagFromUrl === "new") {
      list = list.filter((p) => p.tags?.includes("new"));
    } else if (categoryFromUrl) {
      list = list.filter((p) => p.category === categoryFromUrl);
      if (activeSub) list = list.filter((p) => p.subcategory === activeSub);
    }
    return list;
  }, [products, edit, categoryFromUrl, tagFromUrl, activeSub]);

  // Link to the same category page with a different (or no) sub-category.
  const subHref = (subId) => {
    const params = new URLSearchParams(searchParams.toString());
    if (subId) params.set("sub", subId);
    else params.delete("sub");
    const q = params.toString();
    return q ? `${pathname}?${q}` : pathname;
  };

  const resetToAll = () => {
    if (pathSlug) {
      router.push("/shop", { scroll: false });
      return;
    }
    router.push(pathname, { scroll: false });
  };

  return (
    <div>
      {subcategories.length > 0 && (
        <nav aria-label="Sub-categories" className="-mx-4 mb-6 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0">
          {[{ id: "", title: "All" }, ...subcategories].map((sub) => {
            const active = sub.id === activeSub;
            return (
              <Link
                key={sub.id || "all"}
                href={subHref(sub.id)}
                scroll={false}
                aria-current={active ? "page" : undefined}
                className={`inline-flex min-h-[42px] shrink-0 items-center rounded-full border-[1.5px] px-[18px] text-[15px] font-semibold transition-colors ${
                  active
                    ? "border-[#14212B] bg-[#14212B] text-white"
                    : "border-[#C9D0C8] bg-white text-[#14212B] hover:border-[#14212B]"
                }`}
              >
                {sub.title}
              </Link>
            );
          })}
        </nav>
      )}
      {filtered.length === 0 ? (
        <div className="rounded-xl border border-dashed border-stone-300 bg-stone-50 px-6 py-16 text-center">
          <p className="font-[family-name:var(--font-display)] text-xl text-stone-800">
            No products here yet
          </p>
          <p className="mt-2 text-sm text-stone-600">
            Try another link or see everything in the shop.
          </p>
          <button
            type="button"
            onClick={resetToAll}
            className="mt-6 inline-flex rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            All products
          </button>
        </div>
      ) : (
        <ul className="grid grid-cols-2 gap-2.5 sm:gap-[18px] md:grid-cols-3 xl:grid-cols-4">
          {filtered.map((p) => (
            <li key={p.id}>
              <ProductCard product={p} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
