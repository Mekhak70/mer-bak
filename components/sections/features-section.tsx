"use client";

import { motion } from "framer-motion";
import { 
  ChefHat, 
  Sparkles, 
  Users, 
  Truck, 
  TreePine, 
  Heart 
} from "lucide-react";
import type { Dictionary } from "@/i18n/get-dictionary";

interface FeaturesSectionProps {
  dict: Dictionary;
}

const featuresList = [
  { icon: ChefHat, key: "authentic" },
  { icon: Sparkles, key: "premium" },
  { icon: Users, key: "familyFriendly" },
  { icon: Truck, key: "catering" },
  { icon: TreePine, key: "terrace" },
  { icon: Heart, key: "staff" },
];

export function FeaturesSection({ dict }: FeaturesSectionProps) {
  return (
    <section className="py-24 bg-brand-black relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23f3c187' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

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
            {dict.features.sectionTitle}
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-brand-cream mt-4">
            {dict.features.title}
          </h2>
        </motion.div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuresList.map((feature, index) => {
            const Icon = feature.icon;
            const titleKey = feature.key as keyof typeof dict.features;
            const descKey = `${feature.key}Desc` as keyof typeof dict.features;
            
            return (
              <motion.div
                key={feature.key}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.02 }}
                className="group"
              >
                <div className="relative p-8 rounded-2xl bg-gradient-to-br from-muted/50 to-muted/20 border border-border/50 backdrop-blur-sm hover:border-brand-gold/30 transition-all duration-300">
                  {/* Icon */}
                  <div className="inline-flex p-4 rounded-xl bg-brand-gold/10 text-brand-gold mb-6 group-hover:bg-brand-gold group-hover:text-brand-black transition-all duration-300">
                    <Icon className="w-8 h-8" />
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-serif font-bold text-brand-cream mb-3 group-hover:text-brand-gold transition-colors">
                    {dict.features[titleKey]}
                  </h3>
                  <p className="text-brand-cream/60 leading-relaxed">
                    {dict.features[descKey]}
                  </p>

                  {/* Decorative corner */}
                  <div className="absolute top-0 right-0 w-20 h-20 overflow-hidden rounded-tr-2xl">
                    <div className="absolute -top-10 -right-10 w-20 h-20 bg-brand-gold/5 rounded-full group-hover:bg-brand-gold/10 transition-colors" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
