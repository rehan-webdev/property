import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { PageHero } from "@/components/page-hero";
import { pexels } from "@/lib/constants";

export const metadata: Metadata = { title: "List your property with Property Vision" };

export default function SellPage() {
  return (
    <main>
      <PageHero
        image={pexels(31737859)}
        kicker="Sellers"
        title="List with a Faisalabad house that already has buyers"
        subtitle="Photography, pricing, qualified viewings and transfer support — for homes, plots, plazas and land."
      />
      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-16 lg:grid-cols-2 lg:px-6">
        <div>
          <h2 className="font-display text-4xl text-navy">What you can expect</h2>
          <ul className="mt-6 grid gap-4 text-sm text-ink/75">
            <li className="rounded-2xl bg-white p-4">A written pricing note against recent comparable sales.</li>
            <li className="rounded-2xl bg-white p-4">Professional photos and a listing on this website within 48 hours.</li>
            <li className="rounded-2xl bg-white p-4">Accompanied viewings only — no unescorted walk-ins.</li>
            <li className="rounded-2xl bg-white p-4">Token, registry and society transfer handled with you, not around you.</li>
          </ul>
        </div>
        <div>
          <h2 className="mb-4 font-display text-3xl text-navy">Tell us about the property</h2>
          <ContactForm defaultSubject="Sell / list my property" />
        </div>
      </section>
    </main>
  );
}
