/**
 * Auth-shaped placeholder matching the light AuthShell.
 */
export default function Loading() {
  return (
    <div
      role="status"
      aria-label="Loading"
      aria-busy="true"
      className="flex min-h-svh flex-col items-center bg-white px-6 pb-16 pt-10 sm:px-10 sm:pt-[8vh]"
    >
      <div className="mb-8 inline-flex flex-col leading-none">
        <span className="block font-[family-name:var(--font-display)] text-[1.45rem] font-extrabold text-stone-900">
          Mukto<span className="text-[var(--primary)]">Mart</span>
        </span>
        <span className="mt-1 block text-[10px] font-medium tracking-[0.04em] text-stone-500">
          muktomart.com
        </span>
      </div>
      <div className="w-full max-w-md animate-pulse space-y-4 rounded-2xl border border-stone-200 bg-white p-6 sm:p-8">
        <div className="h-9 w-48 rounded-lg bg-stone-200" />
        <div className="h-4 w-56 max-w-full rounded bg-stone-100" />
        <div className="mt-6 h-12 rounded-xl bg-stone-100" />
        <div className="h-12 rounded-xl bg-stone-100" />
        <div className="h-12 rounded-xl bg-stone-100" />
        <div className="h-12 rounded-xl bg-[var(--primary)]/30" />
      </div>
    </div>
  );
}
