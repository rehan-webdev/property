import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import Image from "next/image";
import { PageHero } from "@/components/page-hero";
import { COMPANY, pexels } from "@/lib/constants";
import { getAgents, getStats } from "@/lib/queries";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "About Property Vision" };

export default async function AboutPage() {
  const [agents, stats] = await Promise.all([getAgents(), getStats()]);

  return (
    <main>
      <PageHero
        image={pexels(37697355)}
        kicker="The house"
        title="Property Vision, Faisalabad"
        subtitle={`${COMPANY.taglineUrdu} — a brokerage built on verified files, not brochure promises.`}
      />
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 lg:grid-cols-2 lg:px-6">
        <div>
          <h2 className="font-display text-4xl text-navy">Your trust, our identity</h2>
          <p className="mt-5 leading-relaxed text-ink/75">
            We opened on D Ground because that is where Faisalabad still makes up its mind about property.
            Since 2014 we have helped families buy first homes, mill owners park capital in plazas, and
            farmers sell clean agricultural title on Jaranwala and Satiana Roads.
          </p>
          <p className="mt-4 leading-relaxed text-ink/75">
            We do not list what we have not seen. Every file on this website has a physical inspection note,
            a document checklist and a named advisor who will walk with you to the tehsil or society office.
          </p>
          <ul className="mt-6 grid gap-2 text-sm">
            {[
              `${stats.clients}+ completed client relationships`,
              `${stats.years} years focused only on Faisalabad`,
              "Separate desks for agri, commercial, plots and leasing",
              "Urdu, English and Punjabi on every appointment",
            ].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-gold-deep" />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="relative h-[420px] overflow-hidden rounded-[2rem]">
          <Image src={pexels(7652049)} alt="Property Vision advisors" fill className="object-cover" sizes="50vw" />
        </div>
      </section>
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 lg:px-6">
          <h2 className="font-display text-4xl text-navy">How we work</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-4">
            {[
              { step: "01", title: "Brief", copy: "Budget, area, size and whether you are buying, selling or leasing." },
              { step: "02", title: "Shortlist", copy: "We send only files that survive a document and location check." },
              { step: "03", title: "View", copy: "Accompanied visits, neighbour questions, measurement if needed." },
              { step: "04", title: "Close", copy: "Token, registry, society transfer and mutation support." },
            ].map((item) => (
              <div key={item.step} className="rounded-3xl bg-cream/70 p-6">
                <p className="text-gold-deep">{item.step}</p>
                <h3 className="mt-2 font-display text-2xl text-navy">{item.title}</h3>
                <p className="mt-2 text-sm text-ink/65">{item.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-16 lg:px-6">
        <h2 className="font-display text-4xl text-navy">Leadership team</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {agents.map((agent) => (
            <a key={agent.id} href={`/agents/${agent.id}`} className="overflow-hidden rounded-3xl bg-white">
              <div className="relative h-64">
                <Image src={agent.imageUrl} alt={agent.name} fill className="object-cover object-top" sizes="33vw" />
              </div>
              <div className="p-5">
                <p className="font-display text-xl text-navy">{agent.name}</p>
                <p className="text-sm text-gold-deep">{agent.title}</p>
              </div>
            </a>
          ))}
        </div>
      </section>
    </main>
  );
}
