import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-[60vh] place-items-center px-6 py-20 text-center">
      <div>
        <p className="text-xs uppercase tracking-[0.2em] text-gold-deep">404</p>
        <h1 className="mt-3 font-display text-4xl text-navy">This file is not on the market</h1>
        <p className="mt-3 text-ink/60">The page may have moved. Browse live Faisalabad inventory instead.</p>
        <Link href="/properties" className="mt-6 inline-flex rounded-full bg-navy px-5 py-3 text-sm font-semibold text-cream">
          View properties
        </Link>
      </div>
    </main>
  );
}
