"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import type { Dictionary } from "@/i18n/get-dictionary";

interface CTASectionProps {
  dict: Dictionary;
  locale: string;
}

export function CTASection({ dict, locale }: CTASectionProps) {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-brand-red to-brand-red/80" />
      
      {/* Decorative Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23f0e8c8' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="container mx-auto px-4 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-brand-cream mb-6 text-balance">
            {dict.cta.title}
          </h2>
          <p className="text-xl text-brand-cream/80 mb-10 max-w-2xl mx-auto">
            {dict.cta.subtitle}
          </p>
          <Button
            asChild
            size="lg"
            className="bg-brand-gold hover:bg-brand-cream text-brand-black px-10 py-7 text-lg font-semibold rounded-full transition-all duration-300 hover:scale-105"
          >
            <Link href={`/${locale}/reservation`}>
              {dict.cta.button}
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
