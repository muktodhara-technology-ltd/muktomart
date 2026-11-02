import { notFound } from "next/navigation";
import { ProductDetail } from "@/components/product/product-detail";
import { loadProduct, loadStore } from "@/lib/api/server";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = await loadProduct(slug);
  if (!product) return { title: "Product not found" };
  return {
    title: product.name,
    description: product.description.replace(/<[^>]*>/g, " ").slice(0, 160) || undefined,
  };
}

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const [product, { products }] = await Promise.all([loadProduct(slug), loadStore()]);
  if (!product) notFound();

  // Same category first, then anything else, so there are always four picks.
  const others = products.filter((p) => p.id !== product.id);
  const related = [
    ...others.filter((p) => p.category === product.category),
    ...others.filter((p) => p.category !== product.category),
  ].slice(0, 4);

  return <ProductDetail product={product} related={related} />;
}
