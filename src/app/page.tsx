import {
  ArrowRight,
  Award,
  Building2,
  CheckCircle2,
  Landmark,
  MapPinned,
  ShieldCheck,
  Sprout,
  Trees,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { PropertyCard } from "@/components/property-card";
import { SearchBar } from "@/components/search-bar";
import { COMPANY, pexels } from "@/lib/constants";
import { getAgents, getBlogPosts, getFeaturedProperties, getNeighborhoods, getStats, getTestimonials } from "@/lib/queries";

export const dynamic = "force-dynamic";

const SERVICES = [
  {
    href: "/properties?type=house",
    icon: Landmark,
    title: "Buy & Sell Homes",
    urdu: "خرید و فروخت · رہائشی و کمرشل",
    copy: "Houses, villas and commercial buildings with verified title across Faisalabad.",
  },
  {
    href: "/properties?type=agricultural",
    icon: Sprout,
    title: "Agricultural Land",
    urdu: "زرعی زمینیں · خرید و فروخت",
    copy: "Canal-irrigated acres on Jaranwala, Satiana and Sheikhupura corridors.",
  },
  {
    href: "/properties?type=apartment",
    icon: Building2,
    title: "Apartments",
    urdu: "اپارٹمنٹس · بہترین سرمایہ کاری",
    copy: "Investment flats and penthouses in D Ground, Kohinoor and Susan Road.",
  },
  {
    href: "/properties?type=plot",
    icon: Trees,
    title: "Plots",
    urdu: "پلاٹس · بہترین مقامات پر",
    copy: "Park-facing and boulevard plots in Eden Valley, Wapda City and FDA City.",
  },
];

export default async function HomePage() {
  const [featured, agents, testimonials, posts, areas, stats] = await Promise.all([
    getFeaturedProperties(),
    getAgents(),
    getTestimonials(),
    getBlogPosts(),
    getNeighborhoods(),
    getStats(),
  ]);

  return (
    <main>
      <section className="relative min-h-[92vh] overflow-hidden">
        <Image
          src={pexels(24807125)}
          alt="Luxury Faisalabad residence"
          fill
          className="object-cover"
          sizes="100vw"
          priority
        />
        <div className="hero-overlay absolute inset-0" />
        <div className="relative z-10 mx-auto flex min-h-[92vh] max-w-7xl flex-col justify-end px-4 pb-16 pt-24 lg:px-6">
          <div className="max-w-3xl">
            <p className="text-xs uppercase tracking-[0.32em] text-gold">Faisalabad · Since 2014</p>
            <h1 className="mt-4 font-display text-5xl leading-[1.05] text-white sm:text-6xl lg:text-7xl">
              Property Vision
            </h1>
            <p className="mt-3 font-urdu text-2xl text-gold-soft sm:text-3xl">{COMPANY.taglineUrdu}</p>
            <p className="mt-5 max-w-xl text-lg text-cream/80">
              Your trust, our identity. Residential, commercial, agricultural land, apartments and plots —
              with papers checked before you pay a token.
            </p>
          </div>
          <div className="mt-10">
            <SearchBar />
          </div>
        </div>
      </section>

      <section className="bg-navy">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-10 text-center text-cream md:grid-cols-4 lg:px-6">
          {[
            { value: `${stats.listings}+`, label: "Live listings" },
            { value: `${stats.clients}+`, label: "Families served" },
            { value: `${stats.years}`, label: "Years in Faisalabad" },
            { value: `${stats.agents}`, label: "Specialist advisors" },
          ].map((item) => (
            <div key={item.label}>
              <p className="font-display text-4xl text-gold">{item.value}</p>
              <p className="mt-1 text-xs uppercase tracking-[0.18em] text-cream/60">{item.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 lg:px-6">
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-gold-deep">What we do</p>
            <h2 className="mt-2 font-display text-4xl text-navy">Every sector of Faisalabad property</h2>
            <div className="gold-rule mt-4" />
          </div>
          <Link href="/services" className="hidden items-center gap-2 text-sm font-medium text-navy md:inline-flex">
            All services <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service) => (
            <Link
              key={service.title}
              href={service.href}
              className="card-lift rounded-3xl bg-white p-6 shadow-[0_12px_40px_rgba(7,20,40,0.08)]"
            >
              <service.icon className="h-10 w-10 text-gold-deep" />
              <h3 className="mt-4 font-display text-2xl text-navy">{service.title}</h3>
              <p className="mt-1 font-urdu text-sm text-ink/70">{service.urdu}</p>
              <p className="mt-3 text-sm leading-relaxed text-ink/65">{service.copy}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-6">
          <div className="flex items-end justify-between gap-6">
            <div>
              <p className="text-xs uppercase tracking-[0.24em] text-gold-deep">Featured</p>
              <h2 className="mt-2 font-display text-4xl text-navy">Homes, plots and investments of the week</h2>
            </div>
            <Link href="/properties" className="hidden text-sm font-medium text-navy md:inline-flex">
              View inventory →
            </Link>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {featured.slice(0, 6).map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 lg:grid-cols-2 lg:px-6">
        <div className="relative h-[420px] overflow-hidden rounded-[2rem]">
          <Image
            src={pexels(37697366)}
            alt="Clock Tower, Faisalabad"
            fill
            className="object-cover"
            sizes="50vw"
          />
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.24em] text-gold-deep">About the house</p>
          <h2 className="mt-2 font-display text-4xl text-navy">Born in Lyallpur. Built on trust.</h2>
          <p className="font-urdu mt-3 text-xl text-ink/70">{COMPANY.taglineUrdu}</p>
          <p className="mt-5 leading-relaxed text-ink/70">
            Property Vision is a Faisalabad-first brokerage. We sell and lease houses, plazas, apartments,
            society plots and agricultural land — and we refuse to table a file until the fard, registry and
            society papers have been walked through with you.
          </p>
          <ul className="mt-6 grid gap-3 text-sm text-ink/80">
            {[
              "Document verification before token",
              "On-ground knowledge of every major society",
              "Dedicated desks for agri, commercial and leasing",
              "After-sale transfer and mutation support",
            ].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-gold-deep" />
                {item}
              </li>
            ))}
          </ul>
          <Link
            href="/about"
            className="mt-8 inline-flex rounded-full bg-navy px-5 py-3 text-sm font-semibold text-cream"
          >
            Our story
          </Link>
        </div>
      </section>

      <section className="bg-navy py-20 text-cream">
        <div className="mx-auto max-w-7xl px-4 lg:px-6">
          <p className="text-xs uppercase tracking-[0.24em] text-gold">Neighbourhoods</p>
          <h2 className="mt-2 font-display text-4xl">Where Faisalabad lives and invests</h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {areas.map((area) => (
              <Link
                key={area.id}
                href={`/properties?neighborhood=${encodeURIComponent(area.name)}`}
                className="group relative h-64 overflow-hidden rounded-3xl"
              >
                <Image src={area.imageUrl} alt={area.name} fill className="object-cover transition duration-500 group-hover:scale-105" sizes="25vw" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/30 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="font-display text-2xl">{area.name}</p>
                  <p className="font-urdu text-sm text-gold-soft">{area.nameUrdu}</p>
                  <p className="mt-1 text-xs text-cream/70">{area.avgPrice}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 lg:px-6">
        <div className="grid gap-8 md:grid-cols-3">
          {[
            {
              icon: ShieldCheck,
              title: "Verified papers",
              copy: "Fard, mutation, society NOC and tax receipts are checked before we take a token.",
            },
            {
              icon: Award,
              title: "Local specialists",
              copy: "Separate desks for homes, plots, plazas and farmland — not a generalist call centre.",
            },
            {
              icon: MapPinned,
              title: "Faisalabad only, deeply",
              copy: "From Clock Tower to FDA City, we walk the streets we sell.",
            },
          ].map((item) => (
            <div key={item.title} className="rounded-3xl bg-white p-8 shadow-[0_12px_40px_rgba(7,20,40,0.08)]">
              <item.icon className="h-10 w-10 text-gold-deep" />
              <h3 className="mt-4 font-display text-2xl text-navy">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/65">{item.copy}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-6">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.24em] text-gold-deep">Advisors</p>
              <h2 className="mt-2 font-display text-4xl text-navy">The people who will walk the file with you</h2>
            </div>
            <Link href="/agents" className="text-sm font-medium text-navy">
              All agents →
            </Link>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {agents.slice(0, 3).map((agent) => (
              <Link
                key={agent.id}
                href={`/agents/${agent.id}`}
                className="card-lift overflow-hidden rounded-3xl bg-cream/60"
              >
                <div className="relative h-72">
                  <Image src={agent.imageUrl} alt={agent.name} fill className="object-cover object-top" sizes="33vw" />
                </div>
                <div className="p-5">
                  <h3 className="font-display text-2xl text-navy">{agent.name}</h3>
                  <p className="text-sm text-gold-deep">{agent.title}</p>
                  <p className="mt-2 text-sm text-ink/60">{agent.specialties}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 lg:px-6">
        <p className="text-xs uppercase tracking-[0.24em] text-gold-deep">Clients</p>
        <h2 className="mt-2 font-display text-4xl text-navy">Trust, written down</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {testimonials.map((item) => (
            <blockquote key={item.id} className="rounded-3xl bg-white p-7 shadow-[0_12px_40px_rgba(7,20,40,0.08)]">
              <p className="text-lg leading-relaxed text-ink/80">“{item.content}”</p>
              <footer className="mt-5 flex items-center gap-3">
                <Image
                  src={item.imageUrl}
                  alt={item.name}
                  width={48}
                  height={48}
                  className="h-12 w-12 rounded-full object-cover"
                />
                <div>
                  <p className="font-semibold text-navy">{item.name}</p>
                  <p className="text-xs text-ink/50">{item.role}</p>
                </div>
              </footer>
            </blockquote>
          ))}
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-6">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.24em] text-gold-deep">Insights</p>
              <h2 className="mt-2 font-display text-4xl text-navy">How Faisalabad is buying</h2>
            </div>
            <Link href="/blog" className="text-sm font-medium text-navy">
              All articles →
            </Link>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {posts.slice(0, 3).map((post) => (
              <Link key={post.id} href={`/blog/${post.slug}`} className="card-lift overflow-hidden rounded-3xl bg-cream/40">
                <div className="relative h-48">
                  <Image src={post.imageUrl} alt={post.title} fill className="object-cover" sizes="33vw" />
                </div>
                <div className="p-5">
                  <p className="text-xs uppercase tracking-[0.16em] text-gold-deep">{post.category}</p>
                  <h3 className="mt-2 font-display text-xl text-navy">{post.title}</h3>
                  <p className="mt-2 text-sm text-ink/60">{post.excerpt}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden py-24">
        <Image src={pexels(8470805)} alt="" fill className="object-cover" sizes="100vw" />
        <div className="absolute inset-0 bg-navy/80" />
        <div className="relative z-10 mx-auto max-w-3xl px-4 text-center text-cream">
          <p className="font-urdu text-2xl text-gold-soft">{COMPANY.taglineUrdu}</p>
          <h2 className="mt-4 font-display text-4xl sm:text-5xl">Ready to buy, sell or lease in Faisalabad?</h2>
          <p className="mt-4 text-cream/75">
            Share a budget and an area. We will send a shortlist within one working day.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/contact" className="rounded-full bg-gold px-6 py-3 text-sm font-semibold text-navy">
              Talk to an advisor
            </Link>
            <Link href="/sell" className="rounded-full border border-cream/30 px-6 py-3 text-sm font-semibold">
              List your property
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
