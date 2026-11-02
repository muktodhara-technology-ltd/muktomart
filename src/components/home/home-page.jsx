"use client";

/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { useEffect, useState } from "react";
import { LuArrowRight } from "react-icons/lu";
import { ProductCard } from "@/components/product/product-card";
import { MENU_HIGHLIGHTS } from "@/components/collections/menu-collections";
import { useStore } from "@/contexts/store-context";
import { buildShopEditHref, shopHrefForCategory } from "@/data/shop-edits";
import { BOOKING_TIMES, SERVICE_PROMISES } from "@/data/site-info";
import { getNewArrivals } from "@/lib/products";
import "./home-page.css";

const POPULAR_COUNT = 8;
const ROW_COUNT = 5;

const itemCount = (n) => `${n} ${n === 1 ? "item" : "items"}`;

const FAQ_COUNT = 4;

function Img({ src, alt, fallback, loading }) {
  const [failed, setFailed] = useState(false);

  // The image may have failed before hydration attached onError.
  const checkLoaded = (img) => {
    if (img && img.complete && img.naturalWidth === 0) setFailed(true);
  };

  if (failed || !src) {
    return (
      <div className="img-fallback">
        <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><circle cx="9" cy="10" r="2" /><path d="M21 16l-5-5-8 8" /></svg>
        <span>{fallback || alt || "Photo coming soon"}</span>
      </div>
    );
  }
  return <img ref={checkLoaded} src={src} alt={alt} loading={loading} onError={() => setFailed(true)} />;
}

const TickIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0F6E68" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12l4.5 4.5L19 7" /></svg>
);

function SectionHead({ id, kicker, title, note, action }) {
  return (
    <div className="sec-head">
      <div>
        {kicker && <span className="kicker">{kicker}</span>}
        <h2 id={id}>{title}</h2>
        {note && <p>{note}</p>}
      </div>
      {action}
    </div>
  );
}

/** Re-renders every second on the client; null during server render. */
function useNow() {
  const [now, setNow] = useState(null);
  useEffect(() => {
    const tick = () => setNow(new Date());
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return now;
}

/* The weekly flash offer ends on the coming Saturday at midnight. */
function getFlashEnd(now) {
  const end = new Date(now);
  end.setDate(now.getDate() + ((6 - now.getDay() + 7) % 7 || 7));
  end.setHours(23, 59, 59, 0);
  return end;
}

function Countdown({ now }) {
  const s = now ? Math.max(0, Math.floor((getFlashEnd(now) - now) / 1000)) : 0;
  const parts = [Math.floor(s / 86400), Math.floor((s % 86400) / 3600), Math.floor((s % 3600) / 60), s % 60];
  const labels = ["Days", "Hours", "Minutes", "Seconds"];
  return (
    <div className="timer" aria-live="off">
      {parts.map((v, i) => (
        <div key={labels[i]}><b>{String(v).padStart(2, "0")}</b><small>{labels[i]}</small></div>
      ))}
    </div>
  );
}

export function HomePage() {
  const [booked, setBooked] = useState(false);
  const now = useNow();

  const { products, categories, slides, settings, faqs: storeFaqs, hasPage } = useStore();
  const newArrivals = getNewArrivals(products, 4);
  // Hero pictures and side promos are the ERP "Top sliders", in their sort order.
  const [mainSlide, ...promoSlides] = slides;
  const installImage = slides[3]?.image ?? slides[2]?.image;
  const inCategory = (id) => products.filter((p) => p.category === id);

  const popular = products.filter((p) => p.tags?.includes("featured")).slice(0, POPULAR_COUNT);

  // Show different products on each collection card where possible.
  const pictured = new Set();
  const collections = MENU_HIGHLIGHTS.map((h) => {
    const items = products.filter((p) => p.tags?.includes(h.tag));
    const preview = [
      ...items.filter((p) => !pictured.has(p.id)),
      ...items.filter((p) => pictured.has(p.id)),
    ].slice(0, 3);
    preview.forEach((p) => pictured.add(p.id));
    return { ...h, items, preview };
  });

  // From the FAQs page written in the ERP; the section hides when there is none.
  const faqs = storeFaqs.slice(0, FAQ_COUNT);

  return (
    <div className="home-page">
      <div className="wrap home-main">
        {/* HERO */}
        <section className="hero" aria-label="Welcome">
          <div className="hero-main">
            <Img src={mainSlide?.image} alt="" fallback={settings.storeName} />
            <div className="hero-copy">
              <h1>
                {mainSlide?.title || (
                  <>
                    Genuine accessories for <em>home, office &amp; kitchen</em>
                  </>
                )}
              </h1>
              <Link href={mainSlide?.link || "/shop"} className="btn btn-accent">
                Shop now <LuArrowRight size={18} aria-hidden />
              </Link>
            </div>
          </div>
          {promoSlides.length > 0 && (
            <div className="hero-side">
              {promoSlides.slice(0, 2).map((slide) => (
                <a key={slide.id} href={slide.link || "/shop"} className="promo">
                  <Img src={slide.image} alt="" fallback={slide.title} />
                  <div>
                    <strong>{slide.title}</strong>
                    {slide.text ? (
                      <span>{slide.text} <LuArrowRight size={16} aria-hidden /></span>
                    ) : null}
                  </div>
                </a>
              ))}
            </div>
          )}
        </section>

        {/* SERVICE PROMISES */}
        <section className="trust" aria-label="Our promises">
          {SERVICE_PROMISES.map(({ title, text, icon: Icon }) => (
            <div key={title}>
              <span className="ico"><Icon size={24} strokeWidth={1.8} aria-hidden /></span>
              <span><b>{title}</b><small>{text}</small></span>
            </div>
          ))}
        </section>

        {/* CATEGORIES */}
        <section className="reveal" aria-labelledby="menu">
          <SectionHead
            id="menu"
            kicker="Browse by type"
            title="Shop by category"
            action={<Link href="/collections" className="link-more">All categories <LuArrowRight size={16} aria-hidden /></Link>}
          />
          <div className="cats">
            {categories.map((c) => (
              <Link key={c.id} href={shopHrefForCategory(c.id)} className="cat">
                <span className="cat-media">
                  <Img loading="lazy" src={c.image ?? inCategory(c.id)[0]?.images?.[0]} alt="" fallback={c.title} />
                </span>
                <span className="t">
                  <b>{c.title}</b>
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* TODAY'S OFFERS */}
        <section id="offers" className="deal reveal" aria-label="Today's offers">
          <div>
            <span className="kicker">Flash offer · ends Saturday</span>
            <h2>{collections[2].eyebrow}</h2>
            <p>{collections[2].title} — {itemCount(collections[2].items.length)} on offer this week.</p>
          </div>
          <Countdown now={now} />
          <Link href={buildShopEditHref("sale")} className="btn btn-accent">See offers <LuArrowRight size={18} aria-hidden /></Link>
        </section>

        {/* POPULAR */}
        <section id="products" className="reveal" aria-labelledby="pr">
          <SectionHead
            id="pr"
            kicker="Best sellers"
            title="Popular right now"
            action={<Link href={buildShopEditHref("featured")} className="link-more">See all best sellers <LuArrowRight size={16} aria-hidden /></Link>}
          />
          <div className="products">
            {popular.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>

        {/* ONE SECTION PER CATEGORY */}
        {categories.map((c) => {
          const items = inCategory(c.id);
          if (!items.length) return null;
          return (
            <section key={c.id} id={`cat-${c.id}`} className="cat-section reveal" aria-labelledby={`cat-${c.id}-title`}>
              <SectionHead
                id={`cat-${c.id}-title`}
                title={c.title}
                action={
                  <Link href={shopHrefForCategory(c.id)} className="link-more">
                    See all <LuArrowRight size={16} aria-hidden />
                  </Link>
                }
              />
              <div className="products cat-row">
                {items.slice(0, ROW_COUNT).map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </section>
          );
        })}

        {/* NEW ARRIVALS */}
        {newArrivals.length > 0 && (
          <section className="reveal" aria-labelledby="new">
            <SectionHead
              id="new"
              kicker="Just added"
              title="New arrivals"
              action={<Link href={buildShopEditHref("new-arrivals")} className="link-more">Shop new <LuArrowRight size={16} aria-hidden /></Link>}
            />
            <div className="products">
              {newArrivals.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}

        {/* COLLECTIONS */}
        <section id="collections" className="reveal" aria-labelledby="cb">
          <SectionHead id="cb" kicker="Hand-picked" title="Collections" note="Best sellers, new arrivals and this week's offers" />
          <div className="grid-3">
            {collections.map((c) => (
              <Link key={c.href} href={c.href} className="combo">
                <div className="mosaic">
                  {[0, 1, 2].map((i) => (
                    <div key={i}><Img loading="lazy" src={c.preview[i]?.images?.[0]} alt="" fallback={c.eyebrow} /></div>
                  ))}
                </div>
                <div className="combo-body">
                  <h3>{c.eyebrow}</h3>
                  <p>{c.title}</p>
                </div>
                <div className="foot">
                  <span className="go">View products <LuArrowRight size={16} aria-hidden /></span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* INSTALLATION */}
        <section id="install" className="install reveal" aria-labelledby="ins">
          <div className="install-copy">
            <span className="kicker">We set it up too</span>
            <h2 id="ins">Installation for cameras, locks &amp; routers</h2>
            <ul>
              <li><TickIcon />Installation in Chittagong and Dhaka from ৳500.</li>
              <li><TickIcon />We set up the app and show you how to use it on your phone.</li>
              <li><TickIcon />30 days of free support after installation.</li>
            </ul>
            <div className="install-photo">
              <Img loading="lazy" src={installImage} alt="" fallback="Technician setup" />
              {settings.phone ? <a href={settings.phoneHref}>Prefer to call? {settings.phone}</a> : null}
            </div>
          </div>
          <form
            className="form"
            onSubmit={(e) => {
              e.preventDefault();
              setBooked(true);
              e.currentTarget.reset();
            }}
          >
            <h3>Request a technician</h3>
            <div className="row-2">
              <div className="field"><label htmlFor="in-name">Full name</label><input id="in-name" name="name" required placeholder="Your name" autoComplete="name" /></div>
              <div className="field"><label htmlFor="in-phone">Phone number</label><input id="in-phone" name="phone" type="tel" required inputMode="tel" placeholder="01XXXXXXXXX" autoComplete="tel" /></div>
            </div>
            <div className="row-3">
              <div className="field"><label htmlFor="in-date">Preferred date</label><input id="in-date" name="date" type="date" required /></div>
              <div className="field">
                <label htmlFor="in-time">Time</label>
                <select id="in-time" name="time" required defaultValue="">
                  <option value="" disabled>Select</option>
                  {BOOKING_TIMES.map((time) => <option key={time}>{time}</option>)}
                </select>
              </div>
              <div className="field">
                <label htmlFor="in-device">Device</label>
                <select id="in-device" name="device" defaultValue="camera">
                  <option value="camera">Wi-Fi / CCTV camera</option>
                  <option value="lock">Smart door lock</option>
                  <option value="router">Wi-Fi router / mesh</option>
                </select>
              </div>
            </div>
            <div className="field">
              <label htmlFor="in-note">Address / notes (optional)</label>
              <textarea id="in-note" name="note" placeholder="Area, floor, gate code…" />
            </div>
            <button type="submit" className="btn btn-teal">Request installation</button>
            {booked && (
              <div className="ok" role="status">
                Thank you! Our team will call you shortly to confirm the visit.
              </div>
            )}
          </form>
        </section>

        {/* FAQ */}
        {faqs.length > 0 ? (
        <section className="faq reveal" aria-labelledby="fq">
          <div>
            <span className="kicker">Good to know</span>
            <h2 id="fq">FAQs</h2>
            {settings.phone ? (
              <p className="faq-note">Can&apos;t find your answer? Call us on <a href={settings.phoneHref}>{settings.phone}</a>.</p>
            ) : null}
            {hasPage("/faqs") ? (
              <Link href="/faqs" className="link-more">All FAQs <LuArrowRight size={16} aria-hidden /></Link>
            ) : null}
          </div>
          <div>
            {faqs.map((f, i) => (
              <details key={f.q} open={i === 0}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </section>
        ) : null}
      </div>

    </div>
  );
}
