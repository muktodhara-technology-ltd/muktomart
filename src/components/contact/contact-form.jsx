"use client";

import { useState } from "react";
import { LuCircleCheck, LuMessageSquare, LuWrench } from "react-icons/lu";
import { BOOKING_TIMES as TIMES } from "@/data/site-info";

const TABS = [
  { id: "booking", label: "Request Installation", icon: LuWrench },
  { id: "message", label: "Send a Message", icon: LuMessageSquare },
];

const inputClass =
  "mt-1.5 w-full rounded-xl border border-stone-200 bg-stone-50 px-4 py-3 text-base text-stone-900 outline-none placeholder:text-stone-400 focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary)]/15";

function Field({ label, children }) {
  return (
    <label className="block">
      <span className="text-sm font-semibold text-stone-700">{label}</span>
      {children}
    </label>
  );
}

export function ContactForm() {
  const [tab, setTab] = useState("booking");
  const [sent, setSent] = useState(null); // "booking" | "message" | null

  function handleSubmit(event) {
    event.preventDefault();
    setSent(tab);
    event.currentTarget.reset();
  }

  return (
    <div>
      <div className="flex gap-5 overflow-x-auto border-b border-stone-200 [scrollbar-width:none] sm:gap-6">
        {TABS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => {
              setTab(id);
              setSent(null);
            }}
            aria-pressed={tab === id}
            className={`-mb-px inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-none border-b-2 pb-3 text-[15px] font-semibold sm:text-base transition-colors ${
              tab === id
                ? "border-[var(--primary)] text-[var(--primary)]"
                : "border-transparent text-stone-500 hover:text-stone-800"
            }`}
          >
            <Icon className="h-4 w-4" aria-hidden />
            {label}
          </button>
        ))}
      </div>

      {sent ? (
        <div className="mt-6 flex items-start gap-3 rounded-2xl bg-emerald-50 p-4 text-emerald-800">
          <LuCircleCheck className="mt-0.5 h-5 w-5 shrink-0" aria-hidden />
          <p className="text-sm sm:text-base">
            {sent === "booking"
              ? "Thank you! We've received your installation request and will call you shortly to confirm the visit."
              : "Thank you! Your message has been sent. We usually reply within a few hours."}
          </p>
        </div>
      ) : null}

      <form onSubmit={handleSubmit} className="mt-6 space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Full name">
            <input name="name" required placeholder="Your name" className={inputClass} />
          </Field>
          <Field label="Phone number">
            <input
              name="phone"
              type="tel"
              required
              placeholder="01XXXXXXXXX"
              className={inputClass}
            />
          </Field>
        </div>

        {tab === "booking" ? (
          <>
            <div className="grid gap-5 sm:grid-cols-3">
              <Field label="Preferred date">
                <input name="date" type="date" required className={inputClass} />
              </Field>
              <Field label="Time">
                <select name="time" required defaultValue="" className={inputClass}>
                  <option value="" disabled>
                    Select time
                  </option>
                  {TIMES.map((time) => (
                    <option key={time}>{time}</option>
                  ))}
                </select>
              </Field>
              <Field label="Device">
                <select name="device" defaultValue="camera" className={inputClass}>
                  <option value="camera">Wi-Fi / CCTV camera</option>
                  <option value="lock">Smart door lock</option>
                  <option value="router">Wi-Fi router / mesh</option>
                </select>
              </Field>
            </div>
            <Field label="Address / notes (optional)">
              <textarea
                name="note"
                rows={3}
                placeholder="Area, floor, gate code…"
                className={inputClass}
              />
            </Field>
          </>
        ) : (
          <>
            <Field label="Email">
              <input
                name="email"
                type="email"
                required
                placeholder="you@example.com"
                className={inputClass}
              />
            </Field>
            <Field label="Message">
              <textarea
                name="message"
                rows={5}
                required
                placeholder="How can we help? Orders, warranty, bulk purchase…"
                className={inputClass}
              />
            </Field>
          </>
        )}

        <button
          type="submit"
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--primary)] px-6 py-3.5 text-base font-semibold text-white sm:w-auto sm:px-10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary)]"
        >
          {tab === "booking" ? "Request visit" : "Send message"}
        </button>
      </form>
    </div>
  );
}
