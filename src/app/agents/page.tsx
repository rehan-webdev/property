import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { pexels } from "@/lib/constants";
import { getAgents } from "@/lib/queries";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Property advisors in Faisalabad" };

export default async function AgentsPage() {
  const agents = await getAgents();

  return (
    <main>
      <PageHero
        image={pexels(7653582)}
        kicker="Team"
        title="Specialists, not generalists"
        subtitle="A named advisor for homes, plots, plazas, apartments and farmland."
      />
      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-16 sm:grid-cols-2 lg:grid-cols-3 lg:px-6">
        {agents.map((agent) => (
          <Link key={agent.id} href={`/agents/${agent.id}`} className="card-lift overflow-hidden rounded-3xl bg-white">
            <div className="relative h-80">
              <Image src={agent.imageUrl} alt={agent.name} fill className="object-cover object-top" sizes="33vw" />
            </div>
            <div className="p-6">
              <h2 className="font-display text-2xl text-navy">{agent.name}</h2>
              <p className="text-sm text-gold-deep">{agent.title}</p>
              <p className="mt-3 text-sm text-ink/65">{agent.specialties}</p>
              <p className="mt-2 text-xs uppercase tracking-[0.14em] text-ink/40">
                {agent.experienceYears} years · {agent.languages}
              </p>
            </div>
          </Link>
        ))}
      </section>
    </main>
  );
}
