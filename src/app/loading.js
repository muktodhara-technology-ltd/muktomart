/** Shown instantly on navigation while the next page renders. */
export default function Loading() {
  return (
    <div
      role="status"
      aria-label="Loading"
      className="mx-auto w-full max-w-[1280px] animate-pulse px-4 py-8 sm:px-6"
    >
      <div className="h-8 w-56 rounded-lg bg-stone-200" />
      <div className="mt-3 h-4 w-80 max-w-full rounded bg-stone-200" />
      <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {Array.from({ length: 8 }, (_, i) => (
          <div
            key={i}
            className="overflow-hidden rounded-2xl border border-stone-200 bg-white"
          >
            <div className="aspect-square bg-stone-200" />
            <div className="space-y-2 p-4">
              <div className="h-4 w-3/4 rounded bg-stone-200" />
              <div className="h-4 w-1/3 rounded bg-stone-200" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
