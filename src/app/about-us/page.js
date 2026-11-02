import Link from "next/link";
import {
  LuBadgeCheck,
  LuFileText,
  LuShieldCheck,
  LuStar,
  LuWrench,
} from "react-icons/lu";
import { MenuDivider } from "@/components/collections/menu-collections";
import { Container } from "@/components/layout/container";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { ImageWithFallback } from "@/components/ui/image-with-fallback";
import { loadStore } from "@/lib/api/server";

export const metadata = {
  title: "About Us",
  description:
    "Mukto Mart sells genuine power backup, mobile & IT, network & security and kitchen accessories with written warranty from Halishahar, Chittagong since 2019.",
};

const TIMELINE = [
  {
    year: "2019",
    title: "A small shop opens",
    text: "Mukto Mart starts in Halishahar K Block with chargers, cables and power banks.",
  },
  {
    year: "2021",
    title: "Nationwide delivery",
    text: "Cash-on-delivery shipping expands across Bangladesh, with a written warranty memo in every box.",
  },
  {
    year: "2023",
    title: "Network & security",
    text: "Routers, Wi-Fi cameras and smart locks join the range — with technicians for installation.",
  },
  {
    year: "2025",
    title: "Kitchen & online store",
    text: "Air fryers, kettles and dinner sets arrive, and the full range goes online.",
  },
];

const VALUES = [
  {
    title: "100% Genuine",
    icon: LuShieldCheck,
    text: "Original products only. If anything is proven fake, you get a full refund.",
  },
  {
    title: "Written Warranty",
    icon: LuFileText,
    text: "The warranty period is printed on your memo, so a claim is never a debate.",
  },
  {
    title: "Checked Before Shipping",
    icon: LuBadgeCheck,
    text: "Every item is tested at our store before it is packed and sent out.",
  },
  {
    title: "Setup & Support",
    icon: LuWrench,
    text: "Technicians install cameras, locks and routers, with 30 days of free support.",
  },
];

const REVIEWS = [
  {
    name: "Sabbir Rahman",
    area: "Halishahar H Block",
    text: "The mini UPS keeps our router on through every load shedding. Delivered next morning, and the warranty is written right on the memo.",
  },
  {
    name: "Farhana Akter",
    area: "Agrabad",
    text: "Bought a Wi-Fi camera for my shop. The technician set it up and showed me the app — I can watch the counter from home now.",
  },
  {
    name: "Imran Chowdhury",
    area: "Dhaka",
    text: "Ordered an air fryer and a dinner set as a wedding gift. Both arrived well packed in three days with cash on delivery.",
  },
];

function SectionHeading({ title, className = "" }) {
  return (
    <div className={className}>
      <h2 className="text-center font-[family-name:var(--font-display)] text-3xl font-semibold text-stone-900 sm:text-4xl">
        {title}
      </h2>
      <MenuDivider className="mt-4" />
    </div>
  );
}

export default async function AboutUsPage() {
  const { products } = await loadStore();
  const stats = [
    { value: "2019", label: "Serving Halishahar since" },
    { value: `${products.length}+`, label: "Accessories in stock" },
    { value: "1,000+", label: "Happy customers" },
    { value: "7 day", label: "Replacement window" },
  ];

  return (
    <div className="bg-[var(--surface)]">
      {/* Banner */}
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
          <h1 className="font-[family-name:var(--font-display)] text-4xl font-semibold text-white sm:text-5xl lg:text-6xl">
            About Us
          </h1>
          <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-white/80 sm:text-base">
            Mukto Mart · Halishahar, Chittagong · Since 2019
          </p>
        </Container>
      </section>

      <Container className="pt-5">
        <Breadcrumbs
          items={[
            { href: "/", label: "Home" },
            { href: "/about-us", label: "About Us", current: true },
          ]}
        />
      </Container>

      {/* Intro */}
      <Container className="grid items-center gap-10 py-8 sm:py-12 lg:grid-cols-2 lg:gap-16">
        <div className="relative">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-stone-200">
            <ImageWithFallback
              src="https://images.pexels.com/photos/31145641/pexels-photo-31145641.jpeg?auto=compress&cs=tinysrgb&w=1200"
              alt="Accessories from Mukto Mart"
              sizes="(max-width: 1024px) 100vw, 50vw"
              imageClassName="object-cover"
            />
          </div>

        </div>
        <div>
          <h2 className="font-[family-name:var(--font-display)] text-3xl font-semibold text-stone-900 sm:text-4xl">
            Welcome to Mukto Mart
          </h2>
          <MenuDivider className="mt-4 w-fit" />
          <div className="mt-5 space-y-4 text-sm leading-relaxed text-stone-700 sm:text-base">
            <p>
              Mukto Mart started in 2019 as a small shop in Halishahar with
              one idea: sell accessories people actually need — genuine
              products, fair prices, and a warranty you can read on the memo.
            </p>
            <p>
              Today we stock power backup, mobile &amp; IT gear, network &amp;
              security devices and kitchen essentials. The range has grown, but
              we still work the same way — every item checked before it ships,
              and help on the phone when you need it.
            </p>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/shop"
              className="inline-flex rounded-full bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-white"
            >
              Shop accessories
            </Link>
            <Link
              href="/contact"
              className="inline-flex rounded-full border border-stone-300 bg-white px-6 py-3 text-sm font-semibold text-stone-800"
            >
              Contact us
            </Link>
          </div>
        </div>
      </Container>

      {/* Numbers */}
      <section className="bg-[var(--primary)]">
        <Container className="grid grid-cols-2 gap-y-8 py-10 sm:py-12 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-4xl font-bold text-[var(--secondary)] sm:text-5xl">
                {stat.value}
              </p>
              <p className="mt-2 text-xs font-medium text-white/80 sm:text-sm">
                {stat.label}
              </p>
            </div>
          ))}
        </Container>
      </section>

      {/* Journey */}
      <Container className="py-8 sm:py-12">
        <SectionHeading title="Our Journey" />
        <ol className="relative mx-auto mt-10 max-w-3xl sm:mt-12">
          <span
            className="absolute bottom-2 left-[1.6rem] top-2 w-px bg-[var(--secondary)]/60 sm:left-1/2"
            aria-hidden
          />
          {TIMELINE.map((step, i) => (
            <li
              key={step.year}
              className={`relative mb-8 flex gap-5 last:mb-0 sm:w-1/2 ${
                i % 2 === 0
                  ? "sm:pr-10 sm:text-right"
                  : "sm:ml-auto sm:flex-row-reverse sm:pl-10 sm:text-left"
              }`}
            >
              <span
                className={`relative z-10 flex h-[3.25rem] w-[3.25rem] shrink-0 items-center justify-center rounded-full bg-[var(--primary)] text-xs font-bold text-white ring-4 ring-[var(--surface)] sm:absolute sm:top-0 ${
                  i % 2 === 0 ? "sm:-right-[1.625rem]" : "sm:-left-[1.625rem]"
                }`}
              >
                {step.year}
              </span>
              <div className="rounded-2xl border border-stone-200 bg-white p-5 sm:flex-1">
                <h3 className="font-bold text-stone-900">{step.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-stone-600">
                  {step.text}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </Container>

      {/* Values */}
      <div className="border-y border-stone-200 bg-[var(--background)]/60">
        <Container className="py-8 sm:py-12">
          <SectionHeading title="What We Stand For" />
          <ul className="mt-10 grid gap-4 sm:mt-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {VALUES.map(({ title, icon: Icon, text }) => (
              <li
                key={title}
                className="rounded-2xl border border-stone-200 bg-white p-6"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--primary)] text-[var(--secondary)]">
                  <Icon className="h-6 w-6" aria-hidden />
                </span>
                <h3 className="mt-5 text-lg font-bold text-stone-900">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-600">
                  {text}
                </p>
              </li>
            ))}
          </ul>
        </Container>
      </div>

      {/* Reviews */}
      <div className="border-t border-stone-200">
        <Container className="py-8 sm:py-12">
          <SectionHeading title="What Our Customers Say" />
          <ul className="mt-10 grid gap-4 sm:mt-12 md:grid-cols-3 md:gap-5">
            {REVIEWS.map((review) => (
              <li
                key={review.name}
                className="flex flex-col rounded-2xl border border-stone-200 bg-white p-6 sm:p-7"
              >
                <div
                  className="flex gap-0.5 text-[var(--secondary)]"
                  aria-label="5 out of 5 stars"
                >
                  {Array.from({ length: 5 }).map((_, i) => (
                    <LuStar
                      key={i}
                      className="h-4 w-4 fill-current"
                      aria-hidden
                    />
                  ))}
                </div>
                <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-stone-700 sm:text-[15px]">
                  &ldquo;{review.text}&rdquo;
                </blockquote>
                <div className="mt-6 flex items-center gap-3 border-t border-stone-100 pt-5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--primary)] text-sm font-bold text-[var(--secondary)]">
                    {review.name
                      .split(" ")
                      .map((part) => part[0])
                      .join("")}
                  </span>
                  <div>
                    <p className="text-sm font-bold text-stone-900">
                      {review.name}
                    </p>
                    <p className="text-xs text-stone-500">{review.area}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </div>
    </div>
  );
}
