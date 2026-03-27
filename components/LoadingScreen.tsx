/**
 * Full-viewport loading UI — used by `app/loading.tsx` and route Suspense fallbacks.
 */
export function LoadingScreen() {
  return (
    <div
      className="fixed inset-0 z-[200] flex min-h-[100dvh] flex-col items-center justify-center bg-[radial-gradient(ellipse_at_50%_20%,rgb(30_41_59)_0%,rgb(15_23_42)_45%,rgb(15_23_42)_100%)] px-6"
      role="status"
      aria-live="polite"
      aria-busy="true"
    >
      <div className="animate-roof-load-pulse">
        <svg
          className="mx-auto h-14 w-24 text-brand-gold"
          viewBox="0 0 96 56"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden
        >
          <path
            d="M4 52V28L48 8l44 20v24"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M20 52V36l28-14 28 14v16" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.5" />
        </svg>
      </div>

      <div className="mt-8 text-center">
        <p className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">Summit Ridge</p>
        <p className="mt-1 text-[0.65rem] font-bold uppercase tracking-[0.18em] text-brand-gold-light sm:text-[11px]">
          Roofing · Demo build
        </p>
      </div>

      <div className="relative mt-10 h-1.5 w-52 overflow-hidden rounded-full bg-white/10 sm:w-64">
        <div className="absolute inset-y-0 w-2/5 rounded-full bg-gradient-to-r from-brand-gold via-brand-gold-light to-brand-gold shadow-[0_0_20px_rgba(201,162,39,0.45)] animate-roof-load-bar" />
      </div>

      <p className="mt-8 text-sm font-medium text-white/55">Loading…</p>
    </div>
  );
}
