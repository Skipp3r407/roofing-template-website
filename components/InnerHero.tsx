import Link from "next/link";

type Props = {
  eyebrow?: string;
  title: string;
  description?: string;
};

export function InnerHero({ eyebrow, title, description }: Props) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-brand-navy via-brand-slate to-brand-navy pb-12 pt-24 text-white sm:pb-14 lg:pb-16 lg:pt-28">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(14,165,233,0.12),_transparent_55%)]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {eyebrow && (
          <p className="text-sm font-bold uppercase tracking-widest text-brand-gold-light">{eyebrow}</p>
        )}
        <h1 className="mt-2 font-display text-4xl font-bold sm:text-5xl">{title}</h1>
        {description && <p className="mt-6 max-w-3xl text-lg text-white/85">{description}</p>}
        <div className="mt-8 flex flex-wrap gap-4">
          <Link
            href="/free-estimate"
            className="inline-flex rounded-xl bg-brand-gold px-6 py-3 font-bold text-brand-navy shadow-glow hover:bg-brand-gold-light"
          >
            Request a free estimate
          </Link>
          <Link href="/" className="inline-flex rounded-xl border border-white/25 px-6 py-3 font-semibold hover:bg-white/10">
            ← Back to home
          </Link>
        </div>
      </div>
    </section>
  );
}
