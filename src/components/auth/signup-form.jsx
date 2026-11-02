"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useAuth } from "@/contexts/auth-context";
import { useCountry } from "@/contexts/country-context";

const inputClassName =
  "mt-2 w-full rounded-xl border border-stone-200 bg-[#FAFBF9] px-3.5 py-3 text-sm text-stone-900 outline-none transition-colors placeholder:text-stone-400 focus:border-[var(--primary)] focus:bg-white focus:ring-2 focus:ring-[var(--primary)]/15";

const labelClassName = "text-sm font-semibold text-stone-700";

export function SignupForm() {
  const router = useRouter();
  const { register } = useAuth();
  const { country, countryCode } = useCountry();
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const set = (field) => (event) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }));
    setError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!form.name.trim()) return setError("Please enter your full name.");
    if (!form.email.trim() && !phone) return setError("Enter an email address or a phone number.");
    if (form.password.length < 8) return setError("Password must be at least 8 characters.");
    if (form.password !== form.confirm) return setError("The two passwords do not match.");

    // The ERP matches Bangladeshi numbers in their local 01XXXXXXXXX form.
    const dial = String(country.dialCode).replace(/^\+/, "");
    const fullPhone = phone ? (countryCode === "BD" ? `0${phone.replace(/^0+/, "")}` : `+${dial}${phone}`) : "";

    setSubmitting(true);
    const result = await register({
      fullName: form.name,
      email: form.email,
      phone: fullPhone,
      password: form.password,
    });
    setSubmitting(false);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    router.push("/account");
  };

  return (
    <>
      <h1 className="font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight text-stone-900 sm:text-4xl">
        Create Account
      </h1>
      <p className="mt-2 text-sm text-stone-500 sm:text-base">
        Join us today and start ordering
      </p>

      {error ? (
        <p className="mt-4 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
          {error}
        </p>
      ) : null}

      <form className="mt-7 space-y-4" onSubmit={handleSubmit} noValidate>
        <div>
          <label htmlFor="name" className={labelClassName}>
            Full Name
          </label>
          <input
            id="name"
            type="text"
            autoComplete="name"
            value={form.name}
            onChange={set("name")}
            placeholder="Enter your full name"
            className={inputClassName}
          />
        </div>

        <div>
          <label htmlFor="email" className={labelClassName}>
            Email Address
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={set("email")}
            placeholder="you@example.com"
            className={inputClassName}
          />
        </div>

        <div>
          <label htmlFor="signup-phone" className={labelClassName}>
            Phone Number
          </label>
          <div className="mt-2 flex overflow-hidden rounded-xl border border-stone-200 bg-[#FAFBF9] focus-within:border-[var(--primary)] focus-within:ring-2 focus-within:ring-[var(--primary)]/15">
            <span className="inline-flex items-center border-r border-stone-200 px-3 text-sm font-medium text-stone-500">
              +{String(country.dialCode).replace(/^\+/, "")}
            </span>
            <input
              id="signup-phone"
              type="tel"
              inputMode="numeric"
              value={phone}
              onChange={(event) =>
                setPhone(
                  event.target.value
                    .replace(/\D/g, "")
                    .slice(0, country.phoneMaxLength),
                )
              }
              placeholder="1712345678"
              className="min-w-0 flex-1 bg-transparent px-3.5 py-3 text-sm text-stone-900 outline-none placeholder:text-stone-400"
            />
          </div>
          <p className="mt-2 text-xs text-stone-400">
            Enter number without country code
          </p>
        </div>

        <div>
          <label htmlFor="password" className={labelClassName}>
            Password
          </label>
          <input
            id="password"
            type="password"
            autoComplete="new-password"
            value={form.password}
            onChange={set("password")}
            placeholder="Minimum 8 characters"
            className={inputClassName}
          />
        </div>

        <div>
          <label htmlFor="confirm-password" className={labelClassName}>
            Confirm Password
          </label>
          <input
            id="confirm-password"
            type="password"
            autoComplete="new-password"
            value={form.confirm}
            onChange={set("confirm")}
            placeholder="Re-enter your password"
            className={inputClassName}
          />
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="mt-2 inline-flex w-full items-center justify-center rounded-xl bg-[var(--primary)] px-4 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--primary-dark)] disabled:cursor-wait disabled:opacity-70"
        >
          {submitting ? "Creating account…" : "Create Account"}
        </button>
      </form>

      <p className="mt-7 border-t border-stone-100 pt-5 text-center text-sm text-stone-500">
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-semibold text-[var(--primary)] hover:underline"
        >
          Login
        </Link>
      </p>
    </>
  );
}
