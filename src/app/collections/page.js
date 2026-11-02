import {
  MenuCategoryGrid,
  MenuDivider,
  MenuHighlightGrid,
} from "@/components/collections/menu-collections";
import { Container } from "@/components/layout/container";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { ImageWithFallback } from "@/components/ui/image-with-fallback";

export const metadata = {
  title: "Categories",
  description:
    "Shop Mukto Mart by category — power backup, mobile & IT, network & security, kitchen, best sellers and this week's offers.",
};

function SectionHeading({ eyebrow, title, children }) {
  return (
    <div className="mx-auto max-w-xl text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[var(--secondary-dark)]">
        {eyebrow}
      </p>
      <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-semibold text-stone-900 sm:text-4xl">
        {title}
      </h2>
      <MenuDivider className="mt-4" />
      {children ? (
        <p className="mt-4 text-sm leading-relaxed text-stone-600 sm:text-base">
          {children}
        </p>
      ) : null}
    </div>
  );
}

export default function CollectionsPage() {
  return (
    <div className="bg-[var(--surface)]">
      <section className="relative isolate overflow-hidden bg-[var(--primary)]">
        <ImageWithFallback
          src="https://images.pexels.com/photos/30047570/pexels-photo-30047570.jpeg?auto=compress&cs=tinysrgb&w=1600"
          alt=""
          priority
          sizes="100vw"
          imageClassName="object-cover opacity-35"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-[var(--primary)]/40 via-[var(--primary)]/60 to-[var(--primary)]"
          aria-hidden
        />
        <Container className="relative py-10 text-center sm:py-14">
          <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[var(--secondary)]">
            Browse the shop
          </p>
          <h1 className="mt-3 font-[family-name:var(--font-display)] text-4xl font-semibold text-white sm:text-5xl lg:text-6xl">
            Categories
          </h1>
          <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-white/75 sm:text-base">
            Pick a category, check what&apos;s selling best, or catch an
            offer before it&apos;s gone.
          </p>
        </Container>
      </section>

      <Container className="pt-5">
        <Breadcrumbs
          items={[
            { href: "/", label: "Home" },
            { href: "/collections", label: "Categories", current: true },
          ]}
        />
      </Container>

      <Container className="py-8 sm:py-12">
        <SectionHeading eyebrow="Shop by type" title="All Categories">
          Power, IT, network &amp; security and kitchen — plus best sellers,
          new arrivals and this week&apos;s offers.
        </SectionHeading>
        <MenuCategoryGrid withCollections className="mt-8 sm:mt-10" />
      </Container>

      <div className="border-y border-stone-200 bg-[var(--background)]/60">
        <Container className="py-8 sm:py-12">
          <SectionHeading eyebrow="Staff picks" title="Highlights & Offers">
            Best sellers, new devices this week, and popular accessories at a
            lower price.
          </SectionHeading>
          <MenuHighlightGrid className="mt-8 sm:mt-10" />
        </Container>
      </div>
    </div>
  );
}
