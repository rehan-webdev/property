"use client";

import { useEffect, useState } from "react";
import { PropertyCard } from "@/components/property-card";
import { readFavorites } from "@/components/favorite-button";
import type { Property } from "@/db/schema";

export default function FavoritesPage() {
  const [items, setItems] = useState<Property[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const slugs = readFavorites();
    fetch("/api/properties")
      .then((res) => res.json())
      .then((data: { properties?: Property[] }) => {
        const all = data.properties ?? [];
        setItems(all.filter((property) => slugs.includes(property.slug)));
        setReady(true);
      })
      .catch(() => setReady(true));
  }, []);

  return (
    <main className="mx-auto max-w-7xl px-4 py-14 lg:px-6">
      <p className="text-xs uppercase tracking-[0.2em] text-gold-deep">Saved</p>
      <h1 className="mt-2 font-display text-4xl text-navy">Homes you kept aside</h1>
      <p className="mt-3 text-ink/60">Saved on this device so you can compare with family.</p>
      {!ready ? (
        <p className="mt-10 text-sm text-ink/50">Loading…</p>
      ) : items.length === 0 ? (
        <p className="mt-10 rounded-3xl bg-white p-10 text-ink/60">
          No saved listings yet. Open any property and tap Save home.
        </p>
      ) : (
        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {items.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      )}
    </main>
  );
}
