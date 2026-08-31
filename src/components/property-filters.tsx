import { AREAS, PROPERTY_TYPES, STATUSES } from "@/lib/constants";
import type { PropertyFilters } from "@/lib/queries";

export function PropertyFilters({ current }: { current: PropertyFilters }) {
  return (
    <form action="/properties" method="get" className="rounded-3xl bg-white p-5 shadow-[0_10px_40px_rgba(7,20,40,0.08)]">
      <p className="font-display text-2xl text-navy">Refine</p>
      <p className="mt-1 text-sm text-ink/60">Filter Faisalabad inventory by type, price and area.</p>
      <div className="mt-5 grid gap-4">
        <label className="grid gap-1 text-xs font-semibold uppercase tracking-wide text-ink/50">
          Search
          <input
            name="q"
            defaultValue={current.q ?? ""}
            className="rounded-xl border border-navy/10 px-3 py-2.5 text-sm outline-none focus:border-gold"
            placeholder="Keyword"
          />
        </label>
        <label className="grid gap-1 text-xs font-semibold uppercase tracking-wide text-ink/50">
          Type
          <select
            name="type"
            defaultValue={current.type ?? "all"}
            className="rounded-xl border border-navy/10 px-3 py-2.5 text-sm outline-none focus:border-gold"
          >
            <option value="all">All</option>
            {PROPERTY_TYPES.map((type) => (
              <option key={type.value} value={type.value}>
                {type.label}
              </option>
            ))}
          </select>
        </label>
        <label className="grid gap-1 text-xs font-semibold uppercase tracking-wide text-ink/50">
          Status
          <select
            name="status"
            defaultValue={current.status ?? "all"}
            className="rounded-xl border border-navy/10 px-3 py-2.5 text-sm outline-none focus:border-gold"
          >
            <option value="all">Any</option>
            {STATUSES.map((status) => (
              <option key={status.value} value={status.value}>
                {status.label}
              </option>
            ))}
          </select>
        </label>
        <label className="grid gap-1 text-xs font-semibold uppercase tracking-wide text-ink/50">
          Neighbourhood
          <select
            name="neighborhood"
            defaultValue={current.neighborhood ?? "all"}
            className="rounded-xl border border-navy/10 px-3 py-2.5 text-sm outline-none focus:border-gold"
          >
            <option value="all">All areas</option>
            {AREAS.map((area) => (
              <option key={area} value={area}>
                {area}
              </option>
            ))}
          </select>
        </label>
        <div className="grid grid-cols-2 gap-3">
          <label className="grid gap-1 text-xs font-semibold uppercase tracking-wide text-ink/50">
            Min PKR
            <input
              name="minPrice"
              type="number"
              defaultValue={current.minPrice ?? ""}
              className="rounded-xl border border-navy/10 px-3 py-2.5 text-sm outline-none focus:border-gold"
            />
          </label>
          <label className="grid gap-1 text-xs font-semibold uppercase tracking-wide text-ink/50">
            Max PKR
            <input
              name="maxPrice"
              type="number"
              defaultValue={current.maxPrice ?? ""}
              className="rounded-xl border border-navy/10 px-3 py-2.5 text-sm outline-none focus:border-gold"
            />
          </label>
        </div>
        <label className="grid gap-1 text-xs font-semibold uppercase tracking-wide text-ink/50">
          Bedrooms
          <select
            name="beds"
            defaultValue={current.beds ?? ""}
            className="rounded-xl border border-navy/10 px-3 py-2.5 text-sm outline-none focus:border-gold"
          >
            <option value="">Any</option>
            <option value="2">2+</option>
            <option value="3">3+</option>
            <option value="4">4+</option>
            <option value="5">5+</option>
          </select>
        </label>
        <button type="submit" className="rounded-full bg-navy py-3 text-sm font-semibold text-cream">
          Apply filters
        </button>
        <a href="/properties" className="text-center text-sm text-gold-deep">
          Reset
        </a>
      </div>
    </form>
  );
}
