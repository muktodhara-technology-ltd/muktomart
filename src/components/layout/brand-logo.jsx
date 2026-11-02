/** Shopping-bag mark. Takes its colour from `currentColor`. */
export function BrandMark({ className = "h-9 w-auto" }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 48 40"
      fill="currentColor"
      className={className}
      aria-hidden
    >
      <path d="M9 13h30l-2.4 22.2A3 3 0 0 1 33.6 38H14.4a3 3 0 0 1-3-2.8Z" />
      <path
        d="M17 16v-5a7 7 0 0 1 14 0v5"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M18 22a6 6 0 0 0 12 0"
        fill="none"
        stroke="#fff"
        strokeOpacity="0.55"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Wordmark: "Mukto" + orange "Mart" over a small "muktomart.com" tagline. */
export function BrandLogo({
  nameClassName = "text-[1.6rem]",
  taglineClassName = "text-[10px] text-white/60",
  showTagline = true,
  // "light" for dark backgrounds, "dark" for white backgrounds
  tone = "light",
  className = "",
}) {
  const color = tone === "dark" ? "text-[var(--ink)]" : "text-white";
  return (
    <span className={`inline-flex flex-col leading-none ${className}`}>
      <span
        className={`block font-[family-name:var(--font-display)] font-extrabold lining-nums ${color} ${nameClassName}`}
      >
        Mukto<span className="text-[var(--primary)]">Mart</span>
      </span>
      {showTagline ? (
        <span className={`mt-1 block font-medium tracking-[0.04em] ${taglineClassName}`}>
          muktomart.com
        </span>
      ) : null}
    </span>
  );
}
