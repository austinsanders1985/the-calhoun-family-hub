import type { Metadata } from "next";
import { Camera } from "lucide-react";
import { PhotoGallerySection } from "@/components/PhotoGallerySection";

export const metadata: Metadata = {
  title: "Photo Gallery",
  description:
    "Explore treasured Calhoun family photographs from reunions, holidays, heritage archives, and regional gatherings.",
};

export default function PhotosPage() {
  return (
    <div>
      <section className="border-b-2 border-antique-gold/70 bg-gradient-to-r from-royal-purple-dark via-royal-purple to-royal-blue py-12 text-parchment sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-antique-gold-light">
            <Camera className="h-3.5 w-3.5" />
            Family Archive
          </p>
          <h1 className="mt-2 font-serif text-3xl font-bold sm:text-5xl">
            Calhoun Photo Gallery
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-parchment/85 sm:text-base">
            Relive cherished moments across generations. Filter by occasion or
            regional branch and click any photo to open the full lightbox view.
          </p>
        </div>
      </section>

      <PhotoGallerySection mode="full" />
    </div>
  );
}
