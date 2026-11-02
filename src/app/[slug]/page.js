import { notFound } from "next/navigation";
import { CmsPage } from "@/components/layout/cms-page";
import { loadCustomPage } from "@/lib/api/server";

// Any page added in ERP → Ecommerce → Website Pages opens at /<its URL>.
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const page = await loadCustomPage(slug);
  if (!page) return { title: "Page not found" };
  return { title: page.seoTitle || page.title, description: page.seoDescription || undefined };
}

export default async function WebsitePage({ params }) {
  const { slug } = await params;
  const page = await loadCustomPage(slug);
  if (!page) notFound();
  return <CmsPage page={page} />;
}
