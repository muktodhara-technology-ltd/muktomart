import { InfoPage } from "@/components/layout/info-page";
import { PageBlocks } from "@/components/layout/page-blocks";

function formatUpdated(value) {
  if (!value) return undefined;
  try {
    return new Date(value).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
  } catch {
    return undefined;
  }
}

/** A page whose content is written in the ERP (Website Pages), in the info-page frame. */
export function CmsPage({ page }) {
  return (
    <InfoPage title={page.title} updated={formatUpdated(page.updatedAt)}>
      {page.blocks.length > 0 ? (
        <PageBlocks blocks={page.blocks} />
      ) : (
        <div
          className="cms-content space-y-4 [&_a]:text-[var(--primary)] [&_a]:underline [&_h1]:text-2xl [&_h1]:font-bold [&_h2]:mt-6 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-stone-900 [&_h3]:mt-4 [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:text-stone-900 [&_ol]:list-decimal [&_ol]:space-y-1.5 [&_ol]:pl-5 [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-5 [&_blockquote]:border-l-4 [&_blockquote]:border-stone-200 [&_blockquote]:pl-4"
          dangerouslySetInnerHTML={{ __html: page.html }}
        />
      )}
    </InfoPage>
  );
}
