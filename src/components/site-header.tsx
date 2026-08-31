"use client";

import { Menu, Phone, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { COMPANY } from "@/lib/constants";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/properties", label: "Properties" },
  { href: "/services", label: "Services" },
  { href: "/areas", label: "Areas" },
  { href: "/agents", label: "Agents" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Insights" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50">
      <div className="hidden items-center justify-between bg-navy px-6 py-2 text-xs text-cream/80 md:flex">
        <p className="font-urdu text-sm text-gold-soft">{COMPANY.taglineUrdu}</p>
        <div className="flex items-center gap-6">
          <a href={`tel:${COMPANY.mobile.replace(/\s/g, "")}`} className="hover:text-gold-soft">
            {COMPANY.mobile}
          </a>
          <a href={`mailto:${COMPANY.email}`} className="hover:text-gold-soft">
            {COMPANY.email}
          </a>
          <span>{COMPANY.hours}</span>
        </div>
      </div>
      <div className="border-b border-navy/10 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 lg:px-6">
          <Link href="/" className="flex items-center gap-3">
            <Image
              src="/images/logo.png"
              alt="Property Vision"
              width={52}
              height={52}
              className="h-12 w-12 rounded-full bg-navy object-cover ring-1 ring-gold/40"
            />
            <span className="leading-tight">
              <span className="block font-display text-lg tracking-wide text-navy">PROPERTY VISION</span>
              <span className="block text-[10px] uppercase tracking-[0.22em] text-gold-deep">
                Faisalabad · {COMPANY.tagline}
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-6 lg:flex">
            {NAV.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-sm font-medium transition ${
                    active ? "text-gold-deep" : "text-ink/70 hover:text-navy"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/sell"
              className="hidden rounded-full bg-navy px-4 py-2 text-sm font-medium text-cream hover:bg-navy-2 sm:inline-flex"
            >
              List your property
            </Link>
            <a
              href={`tel:${COMPANY.mobile.replace(/\s/g, "")}`}
              className="hidden items-center gap-2 rounded-full bg-gold px-4 py-2 text-sm font-semibold text-navy md:inline-flex"
            >
              <Phone className="h-4 w-4" />
              Call
            </a>
            <button
              type="button"
              className="rounded-full border border-navy/15 p-2 lg:hidden"
              onClick={() => setOpen((v) => !v)}
              aria-label="Toggle menu"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
        {open ? (
          <nav className="grid gap-1 border-t border-navy/10 px-4 py-3 lg:hidden">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2 text-sm text-ink hover:bg-cream"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/sell"
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-2 text-sm font-medium text-gold-deep"
            >
              List your property
            </Link>
          </nav>
        ) : null}
      </div>
    </header>
  );
}
