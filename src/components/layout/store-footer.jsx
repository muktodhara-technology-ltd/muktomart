"use client";

import Link from "next/link";
import { useStore } from "@/contexts/store-context";
import {
  EXPLORE_LINKS,
  LEGAL_LINKS,
  OPENING_HOURS,
  SOCIAL_LINKS,
} from "@/data/site-info";
import "./store-chrome.css";

/** Dark footer + floating call button. */
export function StoreFooter() {
  const { settings, hasPage } = useStore();
  return (
    <>
      <footer className="mm-footer erp17-footer-mobile-extend">
        <div className="wrap foot-grid">
          <div>
            <b className="h" style={{ fontFamily: "var(--display)", fontSize: 30, fontWeight: 800 }}>{settings.storeName}</b>
            <p>
              Genuine accessories for home, office and kitchen — power backup, IT gear, network &amp; security, plus kitchen essentials with written warranty.
            </p>
            <div className="pay social">
              {SOCIAL_LINKS.map((s) => (
                <a key={s.label} href="#" aria-label={s.label} title={s.label}>
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                    <path d={s.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>
          <div>
            <b className="h">Store Hours</b>
            {OPENING_HOURS.map((row) => (
              <p key={row.days}>{row.days}<br />{row.time}</p>
            ))}
          </div>
          <div>
            <b className="h">Explore</b>
            {EXPLORE_LINKS.filter((item) => hasPage(item.href)).map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}
          </div>
          <div>
            <b className="h">Visit Us</b>
            {settings.addressLines.map((line, i) => (
              <span key={line}>
                {i > 0 ? <br /> : null}
                {line}
              </span>
            ))}
            {settings.phone ? <a href={settings.phoneHref}>{settings.phone}</a> : null}
            {settings.email ? <a href={`mailto:${settings.email}`}>{settings.email}</a> : null}
          </div>
        </div>
        <div className="wrap foot-pay">
          <img
            src="/footer-desktop-pay.webp"
            alt="Accepted payment methods"
            width={1200}
            height={80}
          />
        </div>
        <div className="wrap legal">
          <span>© {new Date().getFullYear()} {settings.storeName}. All rights reserved.</span>
          <nav aria-label="Policies">
            {LEGAL_LINKS.filter((item) => hasPage(item.href)).map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}
          </nav>
        </div>
      </footer>

      {settings.phone ? (
      <a className="mm-fab" href={settings.phoneHref} aria-label={`Call us on ${settings.phone}`}>
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" /></svg>
      </a>
      ) : null}
    </>
  );
}
