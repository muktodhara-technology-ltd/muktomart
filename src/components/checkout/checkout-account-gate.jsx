"use client";

import Link from "next/link";
import { useState } from "react";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function isEmail(value) {
  return EMAIL_PATTERN.test(value.trim());
}

function phoneDigits(value) {
  return value.replace(/\D/g, "");
}

function isPhone(value) {
  if (value.includes("@")) return false;
  const digits = phoneDigits(value);
  return digits.length >= 10 && digits.length <= 15;
}

export function CheckoutAccountGate({
  authReady,
  user,
  isAuthenticated,
  loginWithEmail,
  loginWithPhone,
  allowGuest = true,
  guestContact,
  onGuest,
  onChangeGuest,
}) {
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [askPassword, setAskPassword] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  if (!authReady) {
    return (
      <div className="h-40" />
    );
  }

  if (isAuthenticated) {
    return (
      <section>
        <StepHeading />
        <p className="mt-4 text-base text-stone-700">
          Signed in as{" "}
          <span className="font-semibold text-stone-900">
            {user?.name || user?.email}
          </span>
        </p>
      </section>
    );
  }

  if (guestContact) {
    return (
      <section>
        <div className="flex items-center justify-between gap-3">
          <StepHeading />
          <button
            type="button"
            onClick={onChangeGuest}
            className="text-sm font-semibold text-[var(--primary)] underline-offset-2 hover:underline"
          >
            Change
          </button>
        </div>
        <p className="mt-4 text-base text-stone-700">
          Checking out as guest ·{" "}
          <span className="font-semibold text-stone-900">{guestContact}</span>
        </p>
      </section>
    );
  }

  async function handleNext() {
    const value = identifier.trim();
    if (!value) {
      setError("Please enter phone or email.");
      return;
    }
    const email = value.includes("@");
    if (email ? !isEmail(value) : !isPhone(value)) {
      setAskPassword(false);
      setError("Enter a valid phone number or email.");
      return;
    }
    if (!askPassword) {
      setAskPassword(true);
      setError("");
      return;
    }
    if (!password) {
      setError("Please enter your password.");
      return;
    }
    setSubmitting(true);
    const result = email
      ? await loginWithEmail(value, password)
      : await loginWithPhone(phoneDigits(value), password);
    setSubmitting(false);
    setError(result.ok ? "" : result.error || "Invalid email, phone or password.");
  }

  function handleGuest() {
    const value = identifier.trim();
    if (!value || (!isEmail(value) && !isPhone(value))) {
      setError("Enter a valid phone number or email to checkout as guest.");
      return;
    }
    setError("");
    onGuest(isEmail(value) ? value.toLowerCase() : phoneDigits(value));
  }

  return (
    <section>
      <StepHeading />
      <p className="mt-5 text-base font-semibold text-stone-900">
        Already have an account?
      </p>

      <label className="relative mt-3 block">
        <span className="sr-only">Phone or email</span>
        <input
          type="text"
          autoComplete="username"
          value={identifier}
          onChange={(event) => {
            setIdentifier(event.target.value);
            setAskPassword(false);
            setPassword("");
            setError("");
          }}
          className="w-full rounded-xl border border-stone-200 bg-white px-4 py-3 text-base text-stone-900 outline-none placeholder:text-transparent focus:border-[var(--primary)]"
        />
        {!identifier ? (
          <span className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-base text-stone-400">
            Please enter phone or email
            <span className="text-red-500">*</span>
          </span>
        ) : null}
      </label>

      {askPassword ? (
        <label className="mt-3 block">
          <span className="sr-only">Password</span>
          <input
            type="password"
            autoComplete="current-password"
            value={password}
            placeholder="Password"
            onChange={(event) => {
              setPassword(event.target.value);
              setError("");
            }}
            className="w-full rounded-xl border border-stone-200 bg-white px-4 py-3 text-base text-stone-900 outline-none placeholder:text-stone-400 focus:border-[var(--primary)]"
          />
        </label>
      ) : null}

      {error ? (
        <p className="mt-2 text-sm font-medium text-red-600">{error}</p>
      ) : null}

      <div className="mt-3 grid grid-cols-2 gap-3">
        <Link
          href="/signup?redirect=/checkout"
          className="inline-flex items-center justify-center rounded-xl border border-stone-300 bg-white px-3 py-3 text-base text-stone-800 transition-colors hover:border-stone-400"
        >
          Create Account
        </Link>
        <button
          type="button"
          onClick={handleNext}
          disabled={submitting}
          className="inline-flex items-center justify-center rounded-xl bg-[var(--primary)] px-3 py-3 text-base font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-60"
        >
          {submitting ? "Signing in…" : askPassword ? "Sign in" : "Next"}
        </button>
      </div>

      <div className="my-4 flex items-center gap-3 text-[11px] font-medium tracking-[0.16em] text-stone-400">
        <span className="h-px flex-1 bg-stone-200" />
        OR SIGN IN WITH
        <span className="h-px flex-1 bg-stone-200" />
      </div>

      <button
        type="button"
        onClick={() =>
          setError("Google sign-in isn't available yet. Use email or checkout as guest.")
        }
        className="flex w-full items-center justify-center gap-2 rounded-xl border border-stone-300 bg-white px-3 py-3 text-base text-stone-800 transition-colors hover:border-stone-400"
      >
        <GoogleMark />
        Google
      </button>

      {allowGuest ? (
        <>
          <p className="my-3 text-center text-[11px] tracking-[0.16em] text-stone-400">
            OR
          </p>

          <button
            type="button"
            onClick={handleGuest}
            className="flex w-full items-center justify-center rounded-xl border border-stone-300 bg-white px-3 py-3 text-base text-stone-800 transition-colors hover:border-stone-400"
          >
            Checkout as guest
          </button>
        </>
      ) : null}
    </section>
  );
}

function StepHeading() {
  return (
    <div className="flex items-center gap-3">
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--primary)] text-sm font-bold text-white">
        1
      </span>
      <h2 className="text-xl font-bold text-stone-900">Account</h2>
    </div>
  );
}

function GoogleMark() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden>
      <path
        fill="#4285F4"
        d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.4h6.5a5.6 5.6 0 0 1-2.4 3.7v3h3.9c2.3-2.1 3.5-5.2 3.5-8.8z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.2 0 5.9-1.1 7.9-2.9l-3.9-3c-1.1.7-2.4 1.2-4 1.2-3.1 0-5.7-2.1-6.6-4.9H1.4v3.1A12 12 0 0 0 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.4 14.4A7.2 7.2 0 0 1 5 12c0-.8.1-1.6.4-2.4V6.5H1.4A12 12 0 0 0 0 12c0 1.9.5 3.8 1.4 5.5l4-3.1z"
      />
      <path
        fill="#EA4335"
        d="M12 4.8c1.7 0 3.3.6 4.5 1.8l3.4-3.4A12 12 0 0 0 1.4 6.5l4 3.1C6.3 6.8 8.9 4.8 12 4.8z"
      />
    </svg>
  );
}
