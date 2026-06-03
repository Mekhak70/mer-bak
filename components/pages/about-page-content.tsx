"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Utensils, Leaf, Users, Heart } from "lucide-react";
import type { Dictionary } from "@/i18n/get-dictionary";

interface AboutPageContentProps {
  dict: Dictionary;
}

const features = [
  { icon: Utensils, key: "tradition" },
  { icon: Leaf, key: "cuisine" },
  { icon: Users, key: "family" },
  { icon: Heart, key: "ingredients" },
];

export function AboutPageContent({ dict }: AboutPageContentProps) {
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
            {dict.about.sectionTitle}
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-brand-cream mt-4 mb-6">
            {dict.about.title}
          </h1>
        </motion.div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative order-2 lg:order-1"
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
            <div className="absolute -bottom-6 -right-6 w-full h-full border-2 border-brand-gold/30 rounded-2xl -z-10" />
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="order-1 lg:order-2"
          >
            <p className="text-xl text-brand-cream/80 leading-relaxed mb-8">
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
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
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

        {/* Gallery Row */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {[
            "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/khinkali-post-YsMaZ0vvmbtrObAd9x8fDTm6isheHL.png",
            "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/post2-PTeleqWEUO5yB910C3z5mBVcFWzqy7.png",
            "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/zeberka-post-zVAF2OnhFMBuLFYp0nyXsYlLTHyyVf.png",
            "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/zemniaki-post-30ElyN3WeFxMFrXaItA6B6wywxHVmN.png",
          ].map((src, index) => (
            <div key={index} className="relative aspect-square rounded-xl overflow-hidden group">
              <Image
                src={src}
                alt={`About image ${index + 1}`}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
            </div>
          ))}
        </motion.div>
      </div>
    </main>
  );
}
