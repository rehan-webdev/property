import type { Metadata } from "next";
import { Bath, BedDouble, Car, MapPin, Maximize2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FavoriteButton } from "@/components/favorite-button";
import { Gallery } from "@/components/gallery";
import { InquiryForm } from "@/components/inquiry-form";
import { MortgageCalculator } from "@/components/mortgage-calculator";
import { PropertyCard } from "@/components/property-card";
import { COMPANY } from "@/lib/constants";
import { formatPrice, statusLabel, typeLabel } from "@/lib/format";
import { getAgentById, getPropertyBySlug, getSimilarProperties } from "@/lib/queries";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const property = await getPropertyBySlug(slug);
  return { title: property?.title ?? "Property" };
}

export default async function PropertyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const property = await getPropertyBySlug(slug);
  if (!property) notFound();

  const [agent, similar] = await Promise.all([
    property.agentId ? getAgentById(property.agentId) : Promise.resolve(null),
    getSimilarProperties(property),
  ]);

  const gallery = property.gallery?.length ? property.gallery : [property.imageUrl];
  const mapSrc = `https://maps.google.com/maps?q=${property.latitude ?? 31.418},${property.longitude ?? 73.079}&z=15&output=embed`;

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 lg:px-6">
      <p className="text-xs uppercase tracking-[0.2em] text-gold-deep">
        {property.city} · {property.neighborhood}
      </p>
      <div className="mt-2 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-4xl text-navy sm:text-5xl">{property.title}</h1>
          <p className="mt-2 font-urdu text-lg text-ink/70">{property.titleUrdu}</p>
          <p className="mt-2 flex items-center gap-2 text-sm text-ink/60">
            <MapPin className="h-4 w-4" />
            {property.address}
          </p>
        </div>
        <div className="text-right">
          <p className="text-xs uppercase tracking-[0.16em] text-ink/40">{statusLabel(property.status)}</p>
          <p className="font-display text-4xl text-navy">{formatPrice(property)}</p>
          <p className="text-sm text-gold-deep">{typeLabel(property.type)} · {property.areaMarla}</p>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <FavoriteButton slug={property.slug} />
        <a
          href={`https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(`I am interested in ${property.title}`)}`}
          className="rounded-full bg-[#25D366] px-4 py-2 text-sm font-semibold text-white"
        >
          WhatsApp this listing
        </a>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1.4fr_0.8fr]">
        <div>
          <Gallery images={gallery} title={property.title} />
          <div className="mt-6 flex flex-wrap gap-6 rounded-3xl bg-white p-5 text-sm text-ink/70">
            {property.bedrooms ? (
              <span className="inline-flex items-center gap-2">
                <BedDouble className="h-4 w-4 text-gold-deep" /> {property.bedrooms} bedrooms
              </span>
            ) : null}
            {property.bathrooms ? (
              <span className="inline-flex items-center gap-2">
                <Bath className="h-4 w-4 text-gold-deep" /> {property.bathrooms} bathrooms
              </span>
            ) : null}
            {property.parking ? (
              <span className="inline-flex items-center gap-2">
                <Car className="h-4 w-4 text-gold-deep" /> {property.parking} parking
              </span>
            ) : null}
            <span className="inline-flex items-center gap-2">
              <Maximize2 className="h-4 w-4 text-gold-deep" /> {property.areaSqft.toLocaleString()} sq ft
            </span>
            {property.yearBuilt ? <span>Built {property.yearBuilt}</span> : null}
          </div>
          <article className="mt-8">
            <h2 className="font-display text-3xl text-navy">About this property</h2>
            {property.description.split("\n\n").map((para) => (
              <p key={para.slice(0, 24)} className="mt-4 leading-relaxed text-ink/75">
                {para}
              </p>
            ))}
          </article>
          <div className="mt-8">
            <h2 className="font-display text-3xl text-navy">Amenities</h2>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {property.amenities.map((item) => (
                <li key={item} className="rounded-2xl bg-white px-4 py-3 text-sm text-ink/75">
                  {item}
                </li>
              ))}
            </ul>
          </div>
          {property.status === "sale" ? (
            <div className="mt-8">
              <MortgageCalculator price={property.price} />
            </div>
          ) : null}
          <div className="mt-8 overflow-hidden rounded-3xl bg-white">
            <h2 className="px-5 pt-5 font-display text-2xl text-navy">Location</h2>
            <iframe title="Map" src={mapSrc} className="mt-3 h-80 w-full border-0" loading="lazy" />
          </div>
        </div>

        <aside className="grid h-fit gap-6">
          <div className="rounded-3xl bg-white p-6 shadow-[0_16px_50px_rgba(7,20,40,0.08)]">
            <InquiryForm propertyId={property.id} propertyTitle={property.title} />
          </div>
          {agent ? (
            <Link href={`/agents/${agent.id}`} className="rounded-3xl bg-navy p-6 text-cream">
              <p className="text-xs uppercase tracking-[0.18em] text-gold">Listing advisor</p>
              <div className="mt-4 flex items-center gap-3">
                <Image
                  src={agent.imageUrl}
                  alt={agent.name}
                  width={64}
                  height={64}
                  className="h-16 w-16 rounded-full object-cover"
                />
                <div>
                  <p className="font-display text-xl">{agent.name}</p>
                  <p className="text-sm text-cream/70">{agent.title}</p>
                </div>
              </div>
              <p className="mt-4 text-sm text-cream/75">{agent.phone}</p>
              <p className="text-sm text-cream/75">{agent.email}</p>
            </Link>
          ) : null}
        </aside>
      </div>

      {similar.length ? (
        <section className="mt-16">
          <h2 className="font-display text-3xl text-navy">Similar listings</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {similar.map((item) => (
              <PropertyCard key={item.id} property={item} />
            ))}
          </div>
        </section>
      ) : null}
    </main>
  );
}
