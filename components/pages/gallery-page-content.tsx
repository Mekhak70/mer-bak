"use client";

import { GallerySection } from "@/components/sections/gallery-section";
import type { Dictionary } from "@/i18n/get-dictionary";

interface GalleryPageContentProps {
  dict: Dictionary;
}

export function GalleryPageContent({ dict }: GalleryPageContentProps) {
  return (
    <main className="min-h-screen bg-brand-black pt-24">
      <GallerySection dict={dict} showAll />
    </main>
  );
}
