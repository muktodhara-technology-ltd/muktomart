"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useAuth } from "@/contexts/auth-context";

const inputClassName =
  "mt-2 w-full rounded-xl border border-stone-200 bg-[#FAFBF9] px-3.5 py-3 text-sm text-stone-900 outline-none transition-colors placeholder:text-stone-400 focus:border-[var(--primary)] focus:bg-white focus:ring-2 focus:ring-[var(--primary)]/15";

const labelClassName = "text-sm font-semibold text-stone-700";

const primaryBtnClassName =
  "inline-flex w-full items-center justify-center rounded-xl bg-[var(--primary)] px-4 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--primary-dark)] disabled:cursor-wait disabled:opacity-70";

function PhoneIcon({ className }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.81.3 1.6.54 2.36a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.76.24 1.55.42 2.36.54A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function MailIcon({ className }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

/**
 * Where to go after sign-in: the ?redirect= path if it is a same-site path, else /account.
 * Read from the URL at call time (not useSearchParams) so the page prerenders the full form
 * instead of a Suspense placeholder that swaps in after load and makes the page jump.
 */
function getRedirectTarget() {
  if (typeof window === "undefined") return "/account";
  const target = new URLSearchParams(window.location.search).get("redirect");
  return target && target.startsWith("/") && !target.startsWith("//") ? target : "/account";
}

export function LoginPanel() {
  const router = useRouter();
  const { loginWithEmail, loginWithPhone, isAuthenticated, ready } = useAuth();

  const [mode, setMode] = useState("email");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (ready && isAuthenticated) {
      router.replace(getRedirectTarget());
    }
  }, [ready, isAuthenticated, router]);

  const signIn = async (attempt) => {
    setError("");
    setSubmitting(true);
    const result = await attempt();
    setSubmitting(false);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    router.push(getRedirectTarget());
  };

  const handleEmailSubmit = (event) => {
    event.preventDefault();
    if (!email.trim() || !password) {
      setError("Enter your email and password.");
      return;
    }
    signIn(() => loginWithEmail(email, password));
  };

  const handlePhoneSubmit = (event) => {
    event.preventDefault();
    if (phone.length < 10 || !password) {
      setError("Enter your phone number and password.");
      return;
    }
    signIn(() => loginWithPhone(`0${phone}`, password));
  };

  const switchMode = (nextMode) => {
    setMode(nextMode);
    setError("");
  };

  return (
    <div className="w-full">
      <h1 className="font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight text-stone-900 sm:text-4xl">
        Welcome Back
      </h1>
      <p className="mt-2 text-sm text-stone-500 sm:text-base">
        Sign in to continue to your account
      </p>

      <div className="mt-7 grid grid-cols-2 gap-2 rounded-xl border border-stone-200 bg-stone-50 p-1">
        <button
          type="button"
          onClick={() => switchMode("phone")}
          className={`flex items-center justify-center gap-2 rounded-lg px-3 py-3 text-xs font-semibold transition-colors ${
            mode === "phone"
              ? "bg-white text-stone-900 shadow-sm ring-1 ring-stone-200"
              : "text-stone-500 hover:text-stone-800"
          }`}
        >
          <PhoneIcon className="h-4 w-4 shrink-0" />
          <span className="whitespace-nowrap">Phone</span>
        </button>
        <button
          type="button"
          onClick={() => switchMode("email")}
          className={`flex items-center justify-center gap-2 rounded-lg px-3 py-3 text-xs font-semibold transition-colors ${
            mode === "email"
              ? "bg-white text-stone-900 shadow-sm ring-1 ring-stone-200"
              : "text-stone-500 hover:text-stone-800"
          }`}
        >
          <MailIcon className="h-4 w-4 shrink-0" />
          <span className="whitespace-nowrap">Email</span>
        </button>
      </div>

      {error ? (
        <p className="mt-4 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
          {error}
        </p>
      ) : null}

      {mode === "phone" ? (
        <form className="mt-7 space-y-4" onSubmit={handlePhoneSubmit}>
          <div>
            <label htmlFor="phone" className={labelClassName}>
              Phone Number
            </label>
            <div className="mt-2 flex overflow-hidden rounded-xl border border-stone-200 bg-[#FAFBF9] focus-within:border-[var(--primary)] focus-within:ring-2 focus-within:ring-[var(--primary)]/15">
              <span className="inline-flex items-center border-r border-stone-200 px-3 text-sm font-medium text-stone-500">
                +880
              </span>
              <input
                id="phone"
                type="tel"
                inputMode="numeric"
                autoComplete="tel-national"
                value={phone}
                onChange={(event) =>
                  setPhone(event.target.value.replace(/\D/g, "").replace(/^0+/, "").slice(0, 10))
                }
                placeholder="1712345678"
                className="min-w-0 flex-1 bg-transparent px-3.5 py-3 text-sm text-stone-900 outline-none placeholder:text-stone-400"
              />
            </div>
            <p className="mt-2 text-xs text-stone-400">
              Enter 10-digit number without country code
            </p>
          </div>
          <div>
            <label htmlFor="phone-password" className={labelClassName}>
              Password
            </label>
            <input
              id="phone-password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="••••••••"
              className={inputClassName}
            />
          </div>
          <button type="submit" disabled={submitting} className={primaryBtnClassName}>
            {submitting ? "Signing in…" : "Sign In"}
          </button>
        </form>
      ) : null}

      {mode === "email" ? (
        <form className="mt-7 space-y-4" onSubmit={handleEmailSubmit}>
          <div>
            <label htmlFor="email" className={labelClassName}>
              Email Address
            </label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@example.com"
              className={inputClassName}
            />
          </div>
          <div>
            <label htmlFor="password" className={labelClassName}>
              Password
            </label>
            <input
              id="password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="••••••••"
              className={inputClassName}
            />
          </div>
          <label className="flex items-center gap-2 text-sm text-stone-500">
            <input
              type="checkbox"
              checked={remember}
              onChange={(event) => setRemember(event.target.checked)}
              className="h-4 w-4 rounded border-stone-300 text-[var(--primary)]"
            />
            Keep me signed in
          </label>
          <button type="submit" disabled={submitting} className={primaryBtnClassName}>
            {submitting ? "Signing in…" : "Sign In"}
          </button>
        </form>
      ) : null}

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 text-sm">
        <span className="text-stone-400">Need help?</span>
        <Link
          href="/forgot-password"
          className="font-medium text-[var(--primary)] hover:underline"
        >
          Forgot your password?
        </Link>
      </div>

      <div className="mt-7 border-t border-stone-100 pt-5 text-center text-sm text-stone-500">
        Don&apos;t have an account?{" "}
        <Link
          href="/signup"
          className="font-semibold text-[var(--primary)] hover:underline"
        >
          Create one now
        </Link>
      </div>
    </div>
  );
}
