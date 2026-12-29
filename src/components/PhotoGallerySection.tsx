"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Camera,
  ChevronLeft,
  ChevronRight,
  MapPin,
  X,
} from "lucide-react";
import {
  FAMILY_PHOTOS,
  FamilyPhoto,
  PhotoCategory,
} from "@/data/photos";
import { BranchSlug, FAMILY_BRANCHES } from "@/data/branches";

const PHOTO_CATEGORIES: ("All" | PhotoCategory)[] = [
  "All",
  "Reunions",
  "Holidays",
  "Heritage",
  "Regional",
];

interface PhotoGallerySectionProps {
  mode?: "home" | "full";
  initialBranch?: BranchSlug | "all";
}

export function PhotoGallerySection({
  mode = "home",
  initialBranch = "all",
}: PhotoGallerySectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | PhotoCategory
  >("All");
  const [selectedBranch, setSelectedBranch] = useState<BranchSlug | "all">(
    initialBranch
  );
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredPhotos: FamilyPhoto[] = FAMILY_PHOTOS.filter((photo) => {
    const catMatch =
      selectedCategory === "All" || photo.category === selectedCategory;
    const branchMatch =
      mode === "home" ||
      selectedBranch === "all" ||
      photo.branch === selectedBranch;
    return catMatch && branchMatch;
  });

  const displayedPhotos =
    mode === "home" ? filteredPhotos.slice(0, 6) : filteredPhotos;

  const activePhoto =
    lightboxIndex !== null ? displayedPhotos[lightboxIndex] ?? null : null;

  const goPrev = useCallback(() => {
    setLightboxIndex((idx) => {
      if (idx === null || displayedPhotos.length === 0) return null;
      return (idx - 1 + displayedPhotos.length) % displayedPhotos.length;
    });
  }, [displayedPhotos.length]);

  const goNext = useCallback(() => {
    setLightboxIndex((idx) => {
      if (idx === null || displayedPhotos.length === 0) return null;
      return (idx + 1) % displayedPhotos.length;
    });
  }, [displayedPhotos.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, goPrev, goNext]);

  return (
    <section
      aria-labelledby="gallery-heading"
      className={mode === "home" ? "py-16 sm:py-20" : "py-10"}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {mode === "home" && (
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-antique-gold-dark">
                <Camera className="h-3.5 w-3.5" />
                Shared Memories
              </p>
              <h2
                id="gallery-heading"
                className="mt-2 font-serif text-3xl font-bold text-royal-purple sm:text-4xl"
              >
                Recent Photo Gallery
              </h2>
            </div>
            <Link
              href="/photos"
              className="inline-flex items-center gap-2 text-sm font-semibold text-royal-blue transition-colors hover:text-royal-purple"
            >
              Explore Full Gallery
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        )}

        {/* Category & Regional Filters */}
        <div className="mb-8 space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            {PHOTO_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => {
                  setSelectedCategory(category);
                  setLightboxIndex(null);
                }}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                  selectedCategory === category
                    ? "bg-royal-purple text-parchment shadow-sm ring-2 ring-antique-gold/50"
                    : "border border-card-border bg-white text-charcoal/80 hover:border-antique-gold hover:text-royal-purple"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {mode === "full" && (
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="mr-1 text-xs font-semibold uppercase tracking-wider text-charcoal/60">
                Branch:
              </span>
              <button
                type="button"
                onClick={() => {
                  setSelectedBranch("all");
                  setLightboxIndex(null);
                }}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                  selectedBranch === "all"
                    ? "bg-royal-blue text-parchment shadow-sm"
                    : "border border-card-border bg-white text-charcoal/80 hover:border-antique-gold hover:text-royal-blue"
                }`}
              >
                All Branches
              </button>
              {FAMILY_BRANCHES.map((branch) => (
                <button
                  key={branch.slug}
                  type="button"
                  onClick={() => {
                    setSelectedBranch(branch.slug);
                    setLightboxIndex(null);
                  }}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                    selectedBranch === branch.slug
                      ? "bg-royal-blue text-parchment shadow-sm"
                      : "border border-card-border bg-white text-charcoal/80 hover:border-antique-gold hover:text-royal-blue"
                  }`}
                >
                  {branch.name}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Photo Grid */}
        {displayedPhotos.length === 0 ? (
          <div className="rounded-2xl border border-card-border bg-white p-12 text-center shadow-card">
            <p className="font-serif text-xl font-semibold text-royal-purple">
              No photos in this collection yet.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("All");
                setSelectedBranch("all");
              }}
              className="mt-4 rounded-lg bg-royal-purple px-4 py-2 text-sm font-semibold text-parchment hover:bg-royal-purple-dark"
            >
              Show All Photos
            </button>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {displayedPhotos.map((photo, index) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => setLightboxIndex(index)}
                className="group flex flex-col overflow-hidden rounded-2xl border border-card-border bg-white text-left shadow-card transition-all duration-200 hover:-translate-y-1 hover:border-antique-gold focus:outline-none focus:ring-2 focus:ring-antique-gold"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-parchment-warm">
                  <Image
                    src={photo.src}
                    alt={photo.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-royal-purple/90 px-3 py-1 text-[11px] font-semibold text-parchment backdrop-blur-sm">
                    {photo.category}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <h3 className="font-serif text-lg font-bold text-royal-purple group-hover:text-royal-blue">
                      {photo.title}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-charcoal/75">
                      {photo.caption}
                    </p>
                  </div>

                  <div className="mt-3 flex items-center justify-between border-t border-card-border/60 pt-2.5 text-[11px] font-medium text-charcoal/65">
                    <span className="inline-flex items-center gap-1 text-royal-blue">
                      <MapPin className="h-3 w-3 text-antique-gold-dark" />
                      {photo.location}
                    </span>
                    <span>{photo.date}</span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      {activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/85 p-4 backdrop-blur-sm"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border-2 border-antique-gold bg-parchment shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close photo viewer"
              className="absolute right-3 top-3 z-10 rounded-full bg-charcoal/75 p-2 text-parchment transition-colors hover:bg-royal-purple"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative aspect-[16/10] w-full bg-charcoal">
              <Image
                src={activePhoto.src}
                alt={activePhoto.title}
                fill
                sizes="(max-width: 1024px) 100vw, 900px"
                className="object-contain"
              />

              {displayedPhotos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label="Previous photo"
                    className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-charcoal/70 p-2.5 text-parchment transition-colors hover:bg-royal-purple"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="Next photo"
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-charcoal/70 p-2.5 text-parchment transition-colors hover:bg-royal-purple"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            <div className="p-5 sm:p-6">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-royal-purple px-3 py-0.5 text-xs font-semibold text-parchment">
                  {activePhoto.category}
                </span>
                <span className="rounded-full border border-antique-gold/50 bg-white px-3 py-0.5 text-xs font-semibold text-royal-blue">
                  {activePhoto.branchLabel} Branch
                </span>
                <span className="text-xs text-charcoal/65">
                  {activePhoto.date} • {activePhoto.location}
                </span>
              </div>

              <h3
                id="lightbox-title"
                className="mt-2 font-serif text-2xl font-bold text-royal-purple"
              >
                {activePhoto.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-charcoal/85">
                {activePhoto.caption}
              </p>
              <p className="mt-3 text-xs font-medium text-charcoal/60">
                Shared by {activePhoto.photographer}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
