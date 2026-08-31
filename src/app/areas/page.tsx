import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { pexels } from "@/lib/constants";
import { getNeighborhoods } from "@/lib/queries";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Faisalabad neighbourhoods" };

export default async function AreasPage() {
  const areas = await getNeighborhoods();

  return (
    <main>
      <PageHero
        image={pexels(37697366)}
        kicker="Areas"
        title="Know the city before you buy"
        subtitle="From Clock Tower and D Ground to FDA City and Jaranwala farmland."
      />
      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-16 md:grid-cols-2 lg:px-6">
        {areas.map((area) => (
          <article key={area.id} className="overflow-hidden rounded-[2rem] bg-white shadow-[0_12px_40px_rgba(7,20,40,0.08)]">
            <div className="relative h-56">
              <Image src={area.imageUrl} alt={area.name} fill className="object-cover" sizes="50vw" />
            </div>
            <div className="p-6">
              <h2 className="font-display text-3xl text-navy">{area.name}</h2>
              <p className="font-urdu text-ink/70">{area.nameUrdu}</p>
              <p className="mt-3 text-sm leading-relaxed text-ink/70">{area.description}</p>
              <p className="mt-3 text-sm font-semibold text-gold-deep">{area.avgPrice}</p>
              <Link
                href={`/properties?neighborhood=${encodeURIComponent(area.name)}`}
                className="mt-4 inline-block text-sm font-medium text-navy"
              >
                See listings →
              </Link>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}
