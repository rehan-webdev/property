import { Bath, BedDouble, Heart, MapPin, Maximize2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { Property } from "@/db/schema";
import { formatPrice, statusLabel, typeLabel } from "@/lib/format";

export function PropertyCard({ property }: { property: Property }) {
  return (
    <article className="card-lift overflow-hidden rounded-3xl bg-white shadow-[0_12px_40px_rgba(7,20,40,0.08)]">
      <Link href={`/properties/${property.slug}`} className="block">
        <div className="relative h-56">
          <Image
            src={property.imageUrl}
            alt={property.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
          <div className="absolute left-3 top-3 flex gap-2">
            <span className="rounded-full bg-navy/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-gold">
              {statusLabel(property.status)}
            </span>
            <span className="rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-navy">
              {typeLabel(property.type)}
            </span>
          </div>
          <span className="absolute bottom-3 right-3 rounded-full bg-gold px-3 py-1 text-sm font-semibold text-navy">
            {formatPrice(property)}
          </span>
        </div>
        <div className="p-5">
          <p className="flex items-center gap-1 text-xs uppercase tracking-[0.16em] text-gold-deep">
            <MapPin className="h-3.5 w-3.5" />
            {property.neighborhood}, {property.city}
          </p>
          <h3 className="mt-2 font-display text-xl text-navy">{property.title}</h3>
          <p className="mt-1 font-urdu text-sm text-ink/60">{property.titleUrdu}</p>
          <div className="mt-4 flex flex-wrap gap-4 text-sm text-ink/70">
            {property.bedrooms ? (
              <span className="inline-flex items-center gap-1">
                <BedDouble className="h-4 w-4 text-gold-deep" />
                {property.bedrooms} beds
              </span>
            ) : null}
            {property.bathrooms ? (
              <span className="inline-flex items-center gap-1">
                <Bath className="h-4 w-4 text-gold-deep" />
                {property.bathrooms} baths
              </span>
            ) : null}
            <span className="inline-flex items-center gap-1">
              <Maximize2 className="h-4 w-4 text-gold-deep" />
              {property.areaMarla}
            </span>
          </div>
        </div>
      </Link>
      <div className="flex items-center justify-between border-t border-navy/5 px-5 py-3 text-xs text-ink/50">
        <span>{property.areaSqft.toLocaleString()} sq ft</span>
        <Link href={`/favorites`} className="inline-flex items-center gap-1 hover:text-gold-deep">
          <Heart className="h-3.5 w-3.5" />
          Save later
        </Link>
      </div>
    </article>
  );
}
