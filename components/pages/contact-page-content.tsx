"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { MapPin, Phone, Mail, Clock, Navigation, PhoneCall, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Dictionary } from "@/i18n/get-dictionary";

interface ContactPageContentProps {
  dict: Dictionary;
  locale: string;
}

export function ContactPageContent({ dict, locale }: ContactPageContentProps) {
  return (
    <main className="min-h-screen bg-brand-black pt-24">
      <div className="container mx-auto px-4 py-16">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-brand-gold uppercase tracking-widest text-sm font-medium">
            {dict.contact.sectionTitle}
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-brand-cream mt-4 mb-6">
            {dict.contact.title}
          </h1>
          <p className="text-brand-cream/60 max-w-2xl mx-auto">
            {dict.contact.subtitle}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="space-y-8">
              {/* Address */}
              <div className="flex items-start gap-4 p-6 rounded-2xl bg-muted/30 border border-border/50">
                <div className="p-3 rounded-xl bg-brand-gold/10 text-brand-gold">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-brand-cream font-semibold mb-1">{dict.contact.address}</h3>
                  <p className="text-brand-cream/60">Odkryta 15, 03-140 Warszawa, Poland</p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-4 p-6 rounded-2xl bg-muted/30 border border-border/50">
                <div className="p-3 rounded-xl bg-brand-gold/10 text-brand-gold">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-brand-cream font-semibold mb-1">{dict.contact.phone}</h3>
                  <a href="tel:+48511448104" className="text-brand-cream/60 hover:text-brand-gold transition-colors">
                    +48 511 448 104
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4 p-6 rounded-2xl bg-muted/30 border border-border/50">
                <div className="p-3 rounded-xl bg-brand-gold/10 text-brand-gold">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-brand-cream font-semibold mb-1">{dict.contact.email}</h3>
                  <a href="mailto:merbakrestaurant@gmail.com" className="text-brand-cream/60 hover:text-brand-gold transition-colors">
                    merbakrestaurant@gmail.com
                  </a>
                </div>
              </div>

              {/* Hours */}
              <div className="flex items-start gap-4 p-6 rounded-2xl bg-muted/30 border border-border/50">
                <div className="p-3 rounded-xl bg-brand-gold/10 text-brand-gold">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-brand-cream font-semibold mb-1">{dict.contact.hours}</h3>
                  <p className="text-brand-cream/60">{dict.contact.hoursValue}</p>
                </div>
              </div>
            </div>

            {/* Quick Action Buttons */}
            <div className="grid grid-cols-3 gap-4 mt-8">
              <Button
                asChild
                variant="outline"
                className="border-brand-gold/30 text-brand-gold hover:bg-brand-gold hover:text-brand-black h-auto py-4 flex-col gap-2"
              >
                <a href="tel:+48511448104">
                  <PhoneCall className="w-5 h-5" />
                  <span className="text-xs">{dict.contact.callNow}</span>
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                className="border-brand-gold/30 text-brand-gold hover:bg-brand-gold hover:text-brand-black h-auto py-4 flex-col gap-2"
              >
                <a href="https://maps.google.com/?q=Odkryta+15+Warszawa" target="_blank" rel="noopener noreferrer">
                  <Navigation className="w-5 h-5" />
                  <span className="text-xs">{dict.contact.getDirections}</span>
                </a>
              </Button>
              <Button
                asChild
                className="bg-brand-red hover:bg-brand-red/90 text-brand-cream h-auto py-4 flex-col gap-2"
              >
                <Link href={`/${locale}/reservation`}>
                  <Calendar className="w-5 h-5" />
                  <span className="text-xs">{dict.contact.reserveTable}</span>
                </Link>
              </Button>
            </div>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="relative h-[500px] rounded-2xl overflow-hidden"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2442.5!2d21.05!3d52.27!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNTLCsDE2JzEyLjAiTiAyMcKwMDMnMDAuMCJF!5e0!3m2!1sen!2spl!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="grayscale"
            />
            <div className="absolute inset-0 border-2 border-brand-gold/20 rounded-2xl pointer-events-none" />
          </motion.div>
        </div>
      </div>
    </main>
  );
}
