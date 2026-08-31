import type { Metadata } from "next";
import { Building2, FileCheck, Handshake, Home, Landmark, Sprout, Trees, Wallet } from "lucide-react";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { pexels } from "@/lib/constants";

export const metadata: Metadata = { title: "Real estate services in Faisalabad" };

const SERVICES = [
  {
    icon: Home,
    title: "Residential sales",
    urdu: "رہائشی خرید و فروخت",
    copy: "5 marla to 2 kanal houses in Madina Town, Peoples Colony, Canal Road, Gulberg and gated societies.",
  },
  {
    icon: Landmark,
    title: "Commercial property",
    urdu: "کمرشل پراپرٹی",
    copy: "Shops, plazas and fitted offices on D Ground, Civil Lines and Canal Road with yield analysis.",
  },
  {
    icon: Sprout,
    title: "Agricultural land",
    urdu: "زرعی زمینیں",
    copy: "Canal-irrigated acres, orchards and farmhouse parcels with khaata and water-share verification.",
  },
  {
    icon: Building2,
    title: "Apartments & leasing",
    urdu: "اپارٹمنٹس اور کرایہ",
    copy: "Investment flats, penthouses and managed rentals for professionals and mill housing.",
  },
  {
    icon: Trees,
    title: "Plots & societies",
    urdu: "پلاٹس",
    copy: "Eden Valley, Wapda City, Sitara Sapna, Kohinoor and FDA City — park-facing and boulevard lots.",
  },
  {
    icon: FileCheck,
    title: "Document diligence",
    urdu: "دستاویزی جانچ",
    copy: "Fard, registry, mutation, society NOC, tax and stay-order checks before you pay a token.",
  },
  {
    icon: Wallet,
    title: "Valuation & investment",
    urdu: "مالیت اور سرمایہ کاری",
    copy: "Comparable sales, rental yield and holding-cost notes for family offices and overseas buyers.",
  },
  {
    icon: Handshake,
    title: "End-to-end transfer",
    urdu: "مکمل منتقلی",
    copy: "We stay on the file through registry, society transfer and intiqal — not just until the token.",
  },
];

export default function ServicesPage() {
  return (
    <main>
      <PageHero
        image={pexels(16140814)}
        kicker="Services"
        title="فیصل آباد میں پراپرٹی کے ہر شعبے میں بہترین خدمات"
        subtitle="Buy, sell, lease and verify — residential, commercial, agricultural, apartments and plots."
      />
      <section className="mx-auto max-w-7xl px-4 py-16 lg:px-6">
        <div className="grid gap-6 md:grid-cols-2">
          {SERVICES.map((service) => (
            <article key={service.title} className="rounded-3xl bg-white p-7 shadow-[0_12px_40px_rgba(7,20,40,0.08)]">
              <service.icon className="h-9 w-9 text-gold-deep" />
              <h2 className="mt-4 font-display text-2xl text-navy">{service.title}</h2>
              <p className="mt-1 font-urdu text-ink/70">{service.urdu}</p>
              <p className="mt-3 text-sm leading-relaxed text-ink/65">{service.copy}</p>
            </article>
          ))}
        </div>
        <div className="mt-12 rounded-[2rem] bg-navy px-8 py-12 text-center text-cream">
          <h2 className="font-display text-3xl">Tell us the brief. We will send the file.</h2>
          <Link href="/contact" className="mt-6 inline-flex rounded-full bg-gold px-6 py-3 text-sm font-semibold text-navy">
            Book a consultation
          </Link>
        </div>
      </section>
    </main>
  );
}
