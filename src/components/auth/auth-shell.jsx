import { BrandLogo } from "@/components/layout/brand-logo";

/**
 * Login / signup page frame: light surface, centred column.
 * Top-aligned so error messages never shift the form.
 */
export function AuthShell({ children }) {
  return (
    <div className="relative flex min-h-svh flex-col items-center overflow-hidden bg-white px-6 pb-16 pt-10 sm:px-10 sm:pt-[8vh]">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[42vh] bg-[radial-gradient(ellipse_at_top,_rgba(194,65,12,0.08),_transparent_58%)]"
      />
      <div className="relative mb-8">
        <BrandLogo
          tone="dark"
          showTagline
          nameClassName="text-[1.45rem]"
          taglineClassName="text-[10px] text-stone-500"
        />
      </div>
      <div className="relative w-full max-w-md rounded-2xl border border-stone-200/90 bg-white p-6 shadow-[0_18px_50px_rgba(20,33,43,0.06)] sm:p-8">
        {children}
      </div>
    </div>
  );
}
