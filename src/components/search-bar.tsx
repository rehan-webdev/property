import { Search } from "lucide-react";
import { AREAS, PROPERTY_TYPES, STATUSES } from "@/lib/constants";

export function SearchBar({ compact = false }: { compact?: boolean }) {
  return (
    <form
      action="/properties"
      method="get"
      className={`grid gap-3 rounded-3xl bg-white p-4 shadow-[0_20px_60px_rgba(7,20,40,0.18)] ${
        compact ? "md:grid-cols-5" : "md:grid-cols-6"
      }`}
    >
      <label className="grid gap-1 text-xs font-medium uppercase tracking-wide text-ink/50">
        Keyword
        <input
          name="q"
          placeholder="Canal Road, villa, plot…"
          className="rounded-xl border border-navy/10 bg-cream/40 px-3 py-2.5 text-sm text-navy outline-none focus:border-gold"
        />
      </label>
      <label className="grid gap-1 text-xs font-medium uppercase tracking-wide text-ink/50">
        Type
        <select
          name="type"
          defaultValue="all"
          className="rounded-xl border border-navy/10 bg-cream/40 px-3 py-2.5 text-sm text-navy outline-none focus:border-gold"
        >
          <option value="all">All types</option>
          {PROPERTY_TYPES.map((type) => (
            <option key={type.value} value={type.value}>
              {type.label}
            </option>
          ))}
        </select>
      </label>
      <label className="grid gap-1 text-xs font-medium uppercase tracking-wide text-ink/50">
        Intent
        <select
          name="status"
          defaultValue="all"
          className="rounded-xl border border-navy/10 bg-cream/40 px-3 py-2.5 text-sm text-navy outline-none focus:border-gold"
        >
          <option value="all">Buy or rent</option>
          {STATUSES.map((status) => (
            <option key={status.value} value={status.value}>
              {status.label}
            </option>
          ))}
        </select>
      </label>
      <label className="grid gap-1 text-xs font-medium uppercase tracking-wide text-ink/50">
        Area
        <select
          name="neighborhood"
          defaultValue="all"
          className="rounded-xl border border-navy/10 bg-cream/40 px-3 py-2.5 text-sm text-navy outline-none focus:border-gold"
        >
          <option value="all">All Faisalabad</option>
          {AREAS.map((area) => (
            <option key={area} value={area}>
              {area}
            </option>
          ))}
        </select>
      </label>
      {!compact ? (
        <label className="grid gap-1 text-xs font-medium uppercase tracking-wide text-ink/50">
          Min beds
          <select
            name="beds"
            defaultValue=""
            className="rounded-xl border border-navy/10 bg-cream/40 px-3 py-2.5 text-sm text-navy outline-none focus:border-gold"
          >
            <option value="">Any</option>
            <option value="2">2+</option>
            <option value="3">3+</option>
            <option value="4">4+</option>
            <option value="5">5+</option>
          </select>
        </label>
      ) : null}
      <button
        type="submit"
        className="flex items-center justify-center gap-2 rounded-xl bg-navy px-4 py-2.5 text-sm font-semibold text-cream hover:bg-navy-2 md:self-end md:h-[42px]"
      >
        <Search className="h-4 w-4" />
        Search
      </button>
    </form>
  );
}
