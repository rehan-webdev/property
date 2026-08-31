import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { PropertyCard } from "@/components/property-card";
import { getAgentById, getAgentListings } from "@/lib/queries";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const agent = await getAgentById(Number(id));
  return { title: agent?.name ?? "Advisor" };
}

export default async function AgentDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const agent = await getAgentById(Number(id));
  if (!agent) notFound();
  const listings = await getAgentListings(agent.id);

  return (
    <main className="mx-auto max-w-7xl px-4 py-12 lg:px-6">
      <div className="grid gap-10 lg:grid-cols-[360px_1fr]">
        <div className="overflow-hidden rounded-[2rem] bg-navy text-cream">
          <div className="relative h-96">
            <Image src={agent.imageUrl} alt={agent.name} fill className="object-cover object-top" sizes="360px" />
          </div>
          <div className="p-6">
            <h1 className="font-display text-3xl">{agent.name}</h1>
            <p className="mt-1 text-gold">{agent.title}</p>
            <p className="mt-4 text-sm text-cream/75">{agent.phone}</p>
            <p className="text-sm text-cream/75">{agent.email}</p>
            <p className="mt-4 text-xs uppercase tracking-[0.16em] text-cream/50">
              {agent.experienceYears} years · {agent.languages}
            </p>
          </div>
        </div>
        <div>
          <h2 className="font-display text-3xl text-navy">About {agent.name.split(" ")[0]}</h2>
          <p className="mt-4 leading-relaxed text-ink/75">{agent.bio}</p>
          <p className="mt-4 text-sm text-gold-deep">{agent.specialties}</p>
        </div>
      </div>
      <section className="mt-14">
        <h2 className="font-display text-3xl text-navy">Current listings</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {listings.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      </section>
    </main>
  );
}
