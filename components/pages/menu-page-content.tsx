"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { menuItems, categories } from "@/lib/data";
import type { Dictionary } from "@/i18n/get-dictionary";

interface MenuPageContentProps {
  dict: Dictionary;
}

export function MenuPageContent({ dict }: MenuPageContentProps) {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredItems = activeCategory === "all" 
    ? menuItems 
    : menuItems.filter(item => item.category === activeCategory);

  const categoryLabels: Record<string, string> = {
    all: dict.menu.all,
    appetizers: dict.menu.appetizers,
    salads: dict.menu.salads,
    soups: dict.menu.soups,
    mainDishes: dict.menu.mainDishes,
    bbq: dict.menu.bbq,
    georgian: dict.menu.georgian,
    armenian: dict.menu.armenian,
    desserts: dict.menu.desserts,
    drinks: dict.menu.drinks,
  };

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
            {dict.menu.sectionTitle}
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-brand-cream mt-4 mb-6">
            {dict.menu.title}
          </h1>
          <p className="text-brand-cream/60 max-w-2xl mx-auto">
            {dict.menu.subtitle}
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setActiveCategory(cat.key)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === cat.key
                  ? "bg-brand-gold text-brand-black"
                  : "bg-white/5 text-brand-cream hover:bg-white/10"
              }`}
            >
              {categoryLabels[cat.key]}
            </button>
          ))}
        </motion.div>

        {/* Menu Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="group"
            >
              <div className="relative rounded-2xl overflow-hidden bg-muted/30 border border-border/50 hover:border-brand-gold/30 transition-all duration-300">
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <h3 className="text-xl font-serif font-bold text-brand-cream group-hover:text-brand-gold transition-colors">
                      {item.name}
                    </h3>
                    <span className="text-brand-gold font-bold text-lg whitespace-nowrap">
                      {item.price}
                    </span>
                  </div>
                  <p className="text-brand-cream/60 text-sm">
                    {item.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  );
}
