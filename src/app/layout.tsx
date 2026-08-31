import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Noto_Nastaliq_Urdu, Outfit, Playfair_Display } from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { COMPANY } from "@/lib/constants";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

const urdu = Noto_Nastaliq_Urdu({
  subsets: ["arabic"],
  weight: ["400", "700"],
  variable: "--font-nastaliq",
});

export const metadata: Metadata = {
  title: {
    default: "Property Vision | Faisalabad Real Estate",
    template: "%s | Property Vision",
  },
  description:
    "Property Vision is Faisalabad’s trusted real estate house for residential and commercial sales, agricultural land, apartments and plots. آپ کا اعتماد، ہماری پہچان.",
  icons: { icon: "/images/logo.png" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className={`${outfit.variable} ${playfair.variable} ${urdu.variable} bg-[#f7f4ee] text-ink antialiased`}>
        <SiteHeader />
        {children}
        <SiteFooter />
        <WhatsAppButton />
        <span className="sr-only">{COMPANY.name}</span>
      </body>
    </html>
  );
}
