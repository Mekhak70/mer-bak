"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import type { Dictionary } from "@/i18n/get-dictionary";

interface ReviewsSectionProps {
  dict: Dictionary;
}

const reviews = [
  { key: "review1", reviewer: "reviewer1" },
  { key: "review2", reviewer: "reviewer2" },
  { key: "review3", reviewer: "reviewer3" },
];

export function ReviewsSection({ dict }: ReviewsSectionProps) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % reviews.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const next = () => setCurrent((prev) => (prev + 1) % reviews.length);
  const prev = () => setCurrent((prev) => (prev - 1 + reviews.length) % reviews.length);

  return (
    <section className="py-24 bg-brand-black relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-gold/5 rounded-full blur-3xl" />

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
            {dict.reviews.sectionTitle}
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-brand-cream mt-4">
            {dict.reviews.title}
          </h2>
        </motion.div>

        {/* Testimonial Slider */}
        <div className="max-w-4xl mx-auto relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="text-center px-8 md:px-16"
            >
              {/* Quote Icon */}
              <div className="inline-flex p-4 rounded-full bg-brand-gold/10 text-brand-gold mb-8">
                <Quote className="w-8 h-8" />
              </div>

              {/* Review Text */}
              <p className="text-xl md:text-2xl text-brand-cream/90 leading-relaxed mb-8 italic">
                &quot;{dict.reviews[reviews[current].key as keyof typeof dict.reviews]}&quot;
              </p>

              {/* Reviewer */}
              <div className="flex items-center justify-center gap-4">
                <div className="w-12 h-12 rounded-full bg-brand-gold/20 flex items-center justify-center text-brand-gold font-bold text-lg">
                  {String(dict.reviews[reviews[current].reviewer as keyof typeof dict.reviews]).charAt(0)}
                </div>
                <span className="text-brand-gold font-medium text-lg">
                  {dict.reviews[reviews[current].reviewer as keyof typeof dict.reviews]}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-12">
            <button
              onClick={prev}
              className="p-3 rounded-full border border-brand-gold/30 text-brand-gold hover:bg-brand-gold hover:text-brand-black transition-all duration-300"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {reviews.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrent(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === current 
                      ? "w-8 bg-brand-gold" 
                      : "bg-brand-gold/30 hover:bg-brand-gold/50"
                  }`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="p-3 rounded-full border border-brand-gold/30 text-brand-gold hover:bg-brand-gold hover:text-brand-black transition-all duration-300"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
