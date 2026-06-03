"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { X } from "lucide-react";
import { galleryImages } from "@/lib/data";
import type { Dictionary } from "@/i18n/get-dictionary";

interface GallerySectionProps {
  dict: Dictionary;
  showAll?: boolean;
}

export function GallerySection({ dict, showAll = false }: GallerySectionProps) {
  const [selectedImage, setSelectedImage] = useState<typeof galleryImages[0] | null>(null);
  
  const images = showAll ? galleryImages : galleryImages.slice(0, 6);

  return (
    <section className="py-24 bg-gradient-to-b from-[#0f0f0f] to-brand-black relative overflow-hidden">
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
            {dict.gallery.sectionTitle}
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-brand-cream mt-4 mb-6">
            {dict.gallery.title}
          </h2>
          <p className="text-brand-cream/60 max-w-2xl mx-auto">
            {dict.gallery.subtitle}
          </p>
        </motion.div>

        {/* Masonry Grid */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-4">
          {images.map((image, index) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="mb-4 break-inside-avoid"
            >
              <div
                className="relative group cursor-pointer rounded-xl overflow-hidden"
                onClick={() => setSelectedImage(image)}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  width={600}
                  height={index % 2 === 0 ? 400 : 500}
                  className="w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="text-brand-cream font-medium px-4 py-2 bg-brand-gold/20 backdrop-blur-sm rounded-full">
                    {image.alt}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="relative max-w-4xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={selectedImage.src}
                alt={selectedImage.alt}
                width={1200}
                height={800}
                className="w-full rounded-xl"
              />
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute -top-4 -right-4 p-2 bg-brand-gold text-brand-black rounded-full hover:bg-brand-cream transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
              <p className="text-center text-brand-cream mt-4 text-lg">
                {selectedImage.alt}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
