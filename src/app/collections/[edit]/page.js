import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ProductShopIntro } from "@/components/product/product-shop-intro";
import { ProductsCatalog } from "@/components/product/products-catalog";
import { ProductCardSkeleton } from "@/components/product/product-card";
import { Container } from "@/components/layout/container";
import { getShopEdit } from "@/data/shop-edits";
import { loadStore } from "@/lib/api/server";

function CatalogFallback() {
  return (
    <ul className="grid grid-cols-2 gap-2.5 sm:gap-[18px] md:grid-cols-3 xl:grid-cols-4">
      {Array.from({ length: 12 }).map((_, i) => (
        <li key={i}>
          <ProductCardSkeleton />
        </li>
      ))}
    </ul>
  );
}

export async function generateMetadata({ params }) {
  const { edit } = await params;
  const { categories } = await loadStore();
  const config = getShopEdit(edit, categories);
  if (!config) {
    return { title: "Collection" };
  }
  return {
    title: config.label,
    description: `${config.label}.`,
  };
}

export default async function CollectionEditPage({ params }) {
  const { edit } = await params;
  const { products, categories } = await loadStore();
  if (!getShopEdit(edit, categories)) {
    notFound();
  }

  return (
    <Container className="py-8 sm:py-10">
      <ProductShopIntro />
      <div
        aria-hidden
        className="mt-6 w-screen max-w-none border-b border-stone-200 sm:mt-8 ml-[calc(50%-50vw)]"
      />
      <div className="mt-6 sm:mt-8">
        <ProductsCatalog products={products} />
      </div>
    </Container>
  );
}
