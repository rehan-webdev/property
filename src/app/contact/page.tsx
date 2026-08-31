import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { PageHero } from "@/components/page-hero";
import { COMPANY, pexels } from "@/lib/constants";

export const metadata: Metadata = { title: "Contact Property Vision Faisalabad" };

export default function ContactPage() {
  return (
    <main>
      <PageHero
        image={pexels(37697366)}
        kicker="Visit"
        title="D Ground, Faisalabad"
        subtitle="Walk in, call, or WhatsApp. Urdu, English and Punjabi at the desk."
      />
      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-16 lg:grid-cols-2 lg:px-6">
        <div>
          <h2 className="font-display text-4xl text-navy">Let’s find the right file</h2>
          <p className="mt-3 font-urdu text-xl text-ink/70">{COMPANY.taglineUrdu}</p>
          <ul className="mt-8 grid gap-4 text-sm text-ink/75">
            <li className="flex gap-3">
              <MapPin className="h-5 w-5 text-gold-deep" />
              {COMPANY.address}
            </li>
            <li className="flex gap-3">
              <Phone className="h-5 w-5 text-gold-deep" />
              {COMPANY.phone} · {COMPANY.mobile}
            </li>
            <li className="flex gap-3">
              <Mail className="h-5 w-5 text-gold-deep" />
              {COMPANY.email}
            </li>
            <li className="flex gap-3">
              <Clock className="h-5 w-5 text-gold-deep" />
              {COMPANY.hours}
            </li>
          </ul>
          <iframe
            title="Property Vision office map"
            src={COMPANY.mapEmbed}
            className="mt-8 h-72 w-full rounded-3xl border-0"
            loading="lazy"
          />
        </div>
        <ContactForm />
      </section>
    </main>
  );
}
