"use client";

import { Heart } from "lucide-react";
import { useEffect, useState } from "react";

const KEY = "pv-favorites";

export function readFavorites(): string[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(KEY) || "[]") as string[];
  } catch {
    return [];
  }
}

export function FavoriteButton({ slug }: { slug: string }) {
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setSaved(readFavorites().includes(slug));
  }, [slug]);

  function toggle() {
    const current = readFavorites();
    const next = current.includes(slug) ? current.filter((s) => s !== slug) : [...current, slug];
    localStorage.setItem(KEY, JSON.stringify(next));
    setSaved(next.includes(slug));
  }

  return (
    <button
      type="button"
      onClick={toggle}
      className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium ${
        saved ? "bg-gold text-navy" : "border border-navy/15 text-navy"
      }`}
    >
      <Heart className={`h-4 w-4 ${saved ? "fill-navy" : ""}`} />
      {saved ? "Saved" : "Save home"}
    </button>
  );
}
