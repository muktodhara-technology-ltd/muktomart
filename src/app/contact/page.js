import Link from "next/link";
import { LuClock, LuMail, LuMapPin, LuPhone } from "react-icons/lu";
import { ContactForm } from "@/components/contact/contact-form";
import { Container } from "@/components/layout/container";
import { SocialIcons, socialLinks } from "@/components/layout/social-icons";
import { loadStore } from "@/lib/api/server";

export const metadata = {
  title: "Contact Us",
  description:
    "Contact us, ask about an order or get in touch with our store.",
};

/** Contact cards from ERP → Ecommerce settings; empty ones are left out. */
function contactInfo(settings) {
  return [
    settings.phone && {
      title: "Phone",
      icon: LuPhone,
      lines: [settings.phone],
      href: settings.phoneHref,
    },
    settings.email && {
      title: "Email",
      icon: LuMail,
      lines: [settings.email],
      href: `mailto:${settings.email}`,
    },
    settings.addressLines.length > 0 && {
      title: "Address",
      icon: LuMapPin,
      lines: settings.addressLines,
    },
    {
      title: "Opening hours",
      icon: LuClock,
      lines: ["Every day: 10 AM – 9 PM", "Friday included"],
    },
  ].filter(Boolean);
}


export default async function ContactPage() {
  const { settings } = await loadStore();
  const INFO = contactInfo(settings);
  const mapQuery = encodeURIComponent(settings.addressLines.join(", "));
  return (
    <div className="bg-[var(--surface)]">
      <section className="bg-[var(--primary)]">
        <Container className="py-10 text-center sm:py-12">
          <p className="text-sm font-medium text-white/70">
            <Link href="/" className="hover:text-white">
              Home
            </Link>
            <span className="mx-1.5">/</span>
            <span>Contact</span>
          </p>
          <h1 className="mt-3 font-[family-name:var(--font-display)] text-4xl font-semibold text-white sm:text-5xl">
            Contact Us
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
            Contact us, ask about an order or just say hello.
          </p>
        </Container>
      </section>

      <Container className="py-8 sm:py-10">
        <div className="mx-auto grid max-w-6xl overflow-hidden rounded-3xl bg-white shadow-[0_20px_50px_-20px_rgba(36,30,27,0.25)] lg:grid-cols-[400px_minmax(0,1fr)]">
          {/* Contact details */}
          <div className="flex flex-col bg-[var(--ink)] p-8 text-white sm:p-10">
            <h2 className="font-[family-name:var(--font-display)] text-3xl font-semibold">
              Get in touch
            </h2>
            <p className="mt-2 text-base text-white/70">
              We usually answer calls and messages within a few minutes during
              opening hours.
            </p>

            <ul className="mt-8 space-y-6">
              {INFO.map(({ title, icon: Icon, lines, href }) => (
                <li key={title} className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--secondary)] text-[var(--ink)]">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold uppercase tracking-wider text-[var(--secondary)]">
                      {title}
                    </p>
                    {lines.map((line) =>
                      href ? (
                        <a
                          key={line}
                          href={href}
                          className="mt-0.5 block text-base text-white [overflow-wrap:anywhere] hover:text-[var(--secondary)]"
                        >
                          {line}
                        </a>
                      ) : (
                        <p key={line} className="mt-0.5 text-base text-white/90">
                          {line}
                        </p>
                      ),
                    )}
                  </div>
                </li>
              ))}
            </ul>

            {/* ERP → Ecommerce settings → Social media; hidden when none are set */}
            {socialLinks(settings.social).length ? (
              <div className="mt-10 border-t border-white/15 pt-6 lg:mt-auto">
                <p className="text-sm font-semibold text-white/70">Follow us</p>
                <SocialIcons
                  social={settings.social}
                  size={16}
                  className="mt-3 flex gap-3"
                  linkClassName="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-white hover:border-[var(--secondary)] hover:text-[var(--secondary)]"
                />
              </div>
            ) : null}
          </div>

          {/* Form */}
          <div className="p-8 sm:p-10">
            <h2 className="font-[family-name:var(--font-display)] text-3xl font-semibold text-stone-900">
              How can we help?
            </h2>
            <p className="mt-2 mb-6 text-base text-stone-600">
              Request installation or send us a message — we&apos;ll get back to you
              quickly.
            </p>
            <ContactForm />
          </div>
        </div>

        {/* Map */}
        {mapQuery ? (
          <div className="relative mx-auto mt-8 max-w-6xl overflow-hidden rounded-3xl bg-stone-200 shadow-sm">
            <iframe
              title={`${settings.storeName} location`}
              src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-80 w-full sm:h-96"
            />
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
              target="_blank"
              rel="noreferrer"
              className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-[var(--primary)] px-5 py-3 text-sm font-semibold text-white shadow-lg"
            >
              <LuMapPin className="h-4 w-4" aria-hidden />
              Get directions
            </a>
          </div>
        ) : null}
      </Container>
    </div>
  );
}
