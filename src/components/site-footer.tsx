import { Mail, MapPin, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { NewsletterForm } from "@/components/newsletter-form";
import { COMPANY, PROPERTY_TYPES } from "@/lib/constants";

export function SiteFooter() {
  return (
    <footer className="bg-navy text-cream">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 md:grid-cols-2 lg:grid-cols-4 lg:px-6">
        <div>
          <div className="flex items-center gap-3">
            <Image
              src="/images/logo.png"
              alt="Property Vision"
              width={56}
              height={56}
              className="h-14 w-14 rounded-full object-cover"
            />
            <div>
              <p className="font-display text-xl tracking-wide">PROPERTY VISION</p>
              <p className="font-urdu text-gold-soft">{COMPANY.taglineUrdu}</p>
            </div>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-cream/70">
            Faisalabad’s full-service real estate house for residential, commercial, agricultural land,
            apartments and plots — with verified documents on every deal.
          </p>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gold">Explore</p>
          <ul className="mt-4 grid gap-2 text-sm text-cream/75">
            <li>
              <Link href="/properties">All properties</Link>
            </li>
            <li>
              <Link href="/services">Our services</Link>
            </li>
            <li>
              <Link href="/areas">Faisalabad areas</Link>
            </li>
            <li>
              <Link href="/agents">Meet the team</Link>
            </li>
            <li>
              <Link href="/blog">Market insights</Link>
            </li>
            <li>
              <Link href="/favorites">Saved homes</Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gold">Specialities</p>
          <ul className="mt-4 grid gap-2 text-sm text-cream/75">
            {PROPERTY_TYPES.map((type) => (
              <li key={type.value}>
                <Link href={`/properties?type=${type.value}`}>
                  {type.label} · {type.urdu}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gold">Visit & write</p>
          <ul className="mt-4 grid gap-3 text-sm text-cream/75">
            <li className="flex gap-2">
              <MapPin className="mt-0.5 h-4 w-4 text-gold" />
              {COMPANY.address}
            </li>
            <li className="flex gap-2">
              <Phone className="mt-0.5 h-4 w-4 text-gold" />
              {COMPANY.mobile}
            </li>
            <li className="flex gap-2">
              <Mail className="mt-0.5 h-4 w-4 text-gold" />
              {COMPANY.email}
            </li>
          </ul>
          <NewsletterForm />
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-cream/50">
        © {new Date().getFullYear()} Property Vision · فیصل آباد میں پراپرٹی کے ہر شعبے میں بہترین خدمات
      </div>
    </footer>
  );
}
