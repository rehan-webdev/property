import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { PropertyCard } from "@/components/property-card";
import { PropertyFilters } from "@/components/property-filters";
import { pexels } from "@/lib/constants";
import { getProperties, type PropertyFilters as Filters } from "@/lib/queries";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Properties for sale and rent in Faisalabad",
};

export default async function PropertiesPage({
  searchParams,
}: {
  searchParams: Promise<Filters>;
}) {
  const filters = await searchParams;
  const listings = await getProperties(filters);

  return (
    <main>
      <PageHero
        image={pexels(7031594)}
        kicker="Inventory"
        title="Faisalabad properties"
        subtitle="Houses, apartments, plots, plazas and agricultural land — filtered the way you actually buy."
      />
      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-14 lg:grid-cols-[300px_1fr] lg:px-6">
        <PropertyFilters current={filters} />
        <div>
          <p className="text-sm text-ink/60">{listings.length} listings match your search</p>
          {listings.length === 0 ? (
            <div className="mt-6 rounded-3xl bg-white p-10 text-center shadow-[0_12px_40px_rgba(7,20,40,0.08)]">
              <p className="font-display text-2xl text-navy">No matches yet</p>
              <p className="mt-2 text-sm text-ink/60">
                Widen the filters or tell us what you need — we will hunt off-market files too.
              </p>
              <a href="/contact" className="mt-4 inline-block text-sm font-semibold text-gold-deep">
                Request a shortlist
              </a>
            </div>
          ) : (
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              {listings.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
