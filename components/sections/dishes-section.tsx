"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import type { Dictionary } from "@/i18n/get-dictionary";

interface DishesSectionProps {
  dict: Dictionary;
}

const dishes = [
  {
    key: "khorovats",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/zeberka-post-zVAF2OnhFMBuLFYp0nyXsYlLTHyyVf.png",
    color: "bg-brand-green"
  },
  {
    key: "khinkali",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/khinkali-post-YsMaZ0vvmbtrObAd9x8fDTm6isheHL.png",
    color: "bg-brand-red"
  },
  {
    key: "khachapuri",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/post2-PTeleqWEUO5yB910C3z5mBVcFWzqy7.png",
    color: "bg-brand-red"
  },
  {
    key: "dolma",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/zemniaki-post-30ElyN3WeFxMFrXaItA6B6wywxHVmN.png",
    color: "bg-brand-cream"
  },
  {
    key: "ribs",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/zeberka-post-zVAF2OnhFMBuLFYp0nyXsYlLTHyyVf.png",
    color: "bg-brand-green"
  },
  {
    key: "potatoes",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/zemniaki-post-30ElyN3WeFxMFrXaItA6B6wywxHVmN.png",
    color: "bg-brand-cream"
  }
];

export function DishesSection({ dict }: DishesSectionProps) {
  return (
    <section className="py-24 bg-gradient-to-b from-brand-black to-[#0f0f0f] relative overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-brand-gold uppercase tracking-widest text-sm font-medium">
            {dict.dishes.sectionTitle}
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-brand-cream mt-4 mb-6">
            {dict.dishes.title}
          </h2>
          <p className="text-brand-cream/60 max-w-2xl mx-auto">
            {dict.dishes.subtitle}
          </p>
        </motion.div>

        {/* Dishes Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {dishes.map((dish, index) => {
            const titleKey = dish.key as keyof typeof dict.dishes;
            const descKey = `${dish.key}Desc` as keyof typeof dict.dishes;
            
            return (
              <motion.div
                key={dish.key}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="group cursor-pointer"
              >
                <div className="relative rounded-2xl overflow-hidden bg-muted">
                  {/* Image Container */}
                  <div className="relative aspect-square overflow-hidden">
                    <Image
                      src={dish.image}
                      alt={String(dict.dishes[titleKey])}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  </div>

                  {/* Content */}
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="text-2xl font-serif font-bold text-brand-cream mb-2 group-hover:text-brand-gold transition-colors">
                      {dict.dishes[titleKey]}
                    </h3>
                    <p className="text-brand-cream/70 text-sm line-clamp-2">
                      {dict.dishes[descKey]}
                    </p>
                  </div>

                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-brand-gold/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
