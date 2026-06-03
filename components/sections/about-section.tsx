"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Utensils, Leaf, Users, Heart } from "lucide-react";
import type { Dictionary } from "@/i18n/get-dictionary";

interface AboutSectionProps {
  dict: Dictionary;
}

const features = [
  { icon: Utensils, key: "tradition" },
  { icon: Leaf, key: "cuisine" },
  { icon: Users, key: "family" },
  { icon: Heart, key: "ingredients" },
];

export function AboutSection({ dict }: AboutSectionProps) {
  return (
    <section className="py-24 bg-brand-black relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-brand-red/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-brand-gold/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-brand-gold uppercase tracking-widest text-sm font-medium">
            {dict.about.sectionTitle}
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-brand-cream mt-4 mb-6">
            {dict.about.title}
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/post-3-M5oqyGNUrrVinanc7gZA5KCrIwoNvX.png"
                alt="Restaurant ambiance"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            </div>
            {/* Decorative frame */}
            <div className="absolute -bottom-6 -right-6 w-full h-full border-2 border-brand-gold/30 rounded-2xl -z-10" />
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-lg text-brand-cream/70 leading-relaxed mb-10">
              {dict.about.description}
            </p>

            {/* Features Grid */}
            <div className="grid grid-cols-2 gap-6">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                const titleKey = feature.key as keyof typeof dict.about;
                const descKey = `${feature.key}Desc` as keyof typeof dict.about;
                
                return (
                  <motion.div
                    key={feature.key}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="group"
                  >
                    <div className="flex items-start gap-4">
                      <div className="p-3 rounded-xl bg-brand-gold/10 text-brand-gold group-hover:bg-brand-gold group-hover:text-brand-black transition-all duration-300">
                        <Icon className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="text-brand-cream font-semibold mb-1">
                          {dict.about[titleKey]}
                        </h3>
                        <p className="text-brand-cream/60 text-sm">
                          {dict.about[descKey]}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
