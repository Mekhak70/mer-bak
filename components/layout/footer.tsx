"use client";

import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Mail, Instagram, Facebook, Clock } from "lucide-react";
import type { Dictionary } from "@/i18n/get-dictionary";

interface FooterProps {
  dict: Dictionary;
  locale: string;
}

const navItems = [
  { key: "home", href: "" },
  { key: "menu", href: "/menu" },
  { key: "gallery", href: "/gallery" },
  { key: "about", href: "/about" },
  { key: "contact", href: "/contact" },
  { key: "reservation", href: "/reservation" },
];

export function Footer({ dict, locale }: FooterProps) {
  return (
    <footer className="bg-brand-black border-t border-border">
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div>
            <Link href={`/${locale}`}>
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logo-mer-bak-dvqniX6jSMI48EGMKGZ1iRVY1GeXx8.png"
                alt="Mer Bak"
                width={150}
                height={60}
                className="mb-6"
              />
            </Link>
            <p className="text-brand-cream/60 leading-relaxed mb-6">
              {dict.footer.description}
            </p>
            {/* Social Links */}
            <div className="flex gap-4">
              <a
                href="https://www.instagram.com/merbakrestaurant/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-white/5 text-brand-cream hover:bg-brand-gold hover:text-brand-black transition-all"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://www.facebook.com/merbakrestaurant"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-white/5 text-brand-cream hover:bg-brand-gold hover:text-brand-black transition-all"
              >
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-brand-cream font-serif font-bold text-lg mb-6">
              {dict.footer.quickLinks}
            </h3>
            <ul className="space-y-3">
              {navItems.map((item) => (
                <li key={item.key}>
                  <Link
                    href={`/${locale}${item.href}`}
                    className="text-brand-cream/60 hover:text-brand-gold transition-colors"
                  >
                    {dict.nav[item.key as keyof typeof dict.nav]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-brand-cream font-serif font-bold text-lg mb-6">
              {dict.footer.contactInfo}
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-brand-cream/60">
                <MapPin className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" />
                <span>Odkryta 15, 03-140 Warszawa, Poland</span>
              </li>
              <li className="flex items-center gap-3 text-brand-cream/60">
                <Phone className="w-5 h-5 text-brand-gold shrink-0" />
                <a href="tel:+48511448104" className="hover:text-brand-gold transition-colors">
                  +48 511 448 104
                </a>
              </li>
              <li className="flex items-center gap-3 text-brand-cream/60">
                <Mail className="w-5 h-5 text-brand-gold shrink-0" />
                <a href="mailto:merbakrestaurant@gmail.com" className="hover:text-brand-gold transition-colors">
                  merbakrestaurant@gmail.com
                </a>
              </li>
            </ul>
          </div>

          {/* Opening Hours */}
          <div>
            <h3 className="text-brand-cream font-serif font-bold text-lg mb-6">
              {dict.footer.openingHours}
            </h3>
            <div className="flex items-start gap-3 text-brand-cream/60">
              <Clock className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-brand-cream">{dict.footer.hours}</p>
                <p>{dict.footer.hoursValue}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-border">
        <div className="container mx-auto px-4 py-6">
          <p className="text-center text-brand-cream/40 text-sm">
            {dict.footer.copyright}
          </p>
        </div>
      </div>
    </footer>
  );
}
