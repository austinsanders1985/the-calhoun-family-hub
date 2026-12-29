import Link from "next/link";
import Image from "next/image";
import { ArrowRight, BookOpen, CalendarDays, Camera, Landmark, Sparkles } from "lucide-react";
import { UpdatesSection } from "@/components/UpdatesSection";
import { EventsSection } from "@/components/EventsSection";
import { PhotoGallerySection } from "@/components/PhotoGallerySection";
import { BranchesSection } from "@/components/BranchesSection";
import { aboutUs, HISTORY_INTRO } from "@/data/history";

export default function HomePage() {
  return (
    <div>
      {/* Hero Banner */}
      <section className="relative overflow-hidden border-b-4 border-antique-gold bg-gradient-to-br from-royal-purple-dark via-royal-purple to-royal-blue text-parchment">
        {/* Subtle Gold Radial Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 -top-24 h-96 w-96 rounded-full bg-antique-gold/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 right-0 h-96 w-96 rounded-full bg-royal-blue-light/25 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="flex flex-col items-center gap-10 lg:flex-row lg:items-center lg:gap-14">
            {/* Calhoun Family Shield in Cream/Gold Circular Crest Container */}
            <div className="shrink-0">
              <div className="relative flex h-56 w-56 items-center justify-center rounded-full border-4 border-antique-gold bg-parchment p-3 shadow-2xl ring-8 ring-antique-gold/20 sm:h-64 sm:w-64 lg:h-72 lg:w-72">
                <div className="relative h-full w-full overflow-hidden rounded-full bg-parchment">
                  <Image
                    src="/images/calhoun-shield.png"
                    alt="The Calhoun Family Shield — South Carolina, Midwest, East, West, and South"
                    fill
                    sizes="(max-width: 640px) 224px, (max-width: 1024px) 256px, 288px"
                    className="object-contain p-2"
                    priority
                  />
                </div>
              </div>
            </div>

            {/* Hero Copy & CTAs */}
            <div className="flex-1 text-center lg:text-left">
              <p className="inline-flex items-center gap-2 rounded-full border border-antique-gold/45 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-antique-gold-light backdrop-blur-sm">
                <Sparkles className="h-3.5 w-3.5" />
                Est. 1894 • Heritage &amp; Legacy
              </p>

              <h1 className="mt-5 font-serif text-4xl font-extrabold tracking-wide text-parchment sm:text-5xl lg:text-6xl">
                THE CALHOUN FAMILY
              </h1>

              <div className="mx-auto my-5 h-0.5 w-32 bg-antique-gold lg:mx-0" />

              <p className="mx-auto max-w-2xl text-base leading-relaxed text-parchment/90 sm:text-lg lg:mx-0">
                Connecting Our Family Across South Carolina, Midwest, East, West
                &amp; South
              </p>

              <div className="mt-8 flex flex-col justify-center gap-3.5 sm:flex-row lg:justify-start">
                <Link
                  href="/events"
                  className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-antique-gold px-6 py-3.5 text-sm font-bold text-charcoal shadow-lg transition-all hover:bg-antique-gold-light hover:shadow-xl"
                >
                  <CalendarDays className="h-4 w-4" />
                  View Upcoming Events
                </Link>
                <Link
                  href="/photos"
                  className="inline-flex items-center justify-center gap-2.5 rounded-xl border-2 border-antique-gold/75 bg-white/10 px-6 py-3.5 text-sm font-semibold text-parchment backdrop-blur-sm transition-all hover:border-antique-gold hover:bg-white/20"
                >
                  <Camera className="h-4 w-4 text-antique-gold-light" />
                  Explore Photo Gallery
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Latest Family Updates */}
      <UpdatesSection mode="home" />

      {/* Upcoming Family Events */}
      <EventsSection mode="home" />

      {/* Recent Photo Gallery */}
      <PhotoGallerySection mode="home" />

      {/* About Us & Our Roots: Ninety Six, SC */}
      <section aria-labelledby="about-us-heading" className="pb-14 sm:pb-16">
        <div className="mx-auto max-w-7xl space-y-6 px-4 sm:px-6 lg:px-8">
          {/* About Us Feature Card */}
          <div className="relative overflow-hidden rounded-3xl border-2 border-antique-gold bg-parchment p-7 shadow-card sm:p-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-20 -top-20 h-60 w-60 rounded-full bg-royal-purple/5 blur-3xl"
            />
            <div className="relative mx-auto max-w-4xl text-center">
              <p className="inline-flex items-center gap-1.5 rounded-full border border-antique-gold/60 bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-antique-gold-dark">
                <BookOpen className="h-3.5 w-3.5" />
                {aboutUs.eyebrow}
              </p>
              <h2
                id="about-us-heading"
                className="mt-3 font-serif text-3xl font-bold text-royal-purple sm:text-4xl"
              >
                {aboutUs.heading}
              </h2>
              <div className="mx-auto my-4 h-0.5 w-24 bg-antique-gold" />
              <p className="text-sm leading-relaxed text-charcoal/90 sm:text-base sm:leading-8">
                {aboutUs.body}
              </p>
              <p className="mt-5 text-xs font-semibold uppercase tracking-[0.22em] text-royal-purple/80">
                {aboutUs.locationTag}
              </p>
            </div>
          </div>

          {/* Our Roots: Ninety Six, SC Callout */}
          <div className="relative overflow-hidden rounded-3xl border border-card-border bg-white p-6 shadow-card sm:p-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-antique-gold/10 blur-2xl"
            />
            <div className="relative flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-3xl">
                <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-antique-gold-dark">
                  <Landmark className="h-3.5 w-3.5" />
                  Ancestral Heritage
                </p>
                <h2
                  id="roots-callout-heading"
                  className="mt-2 font-serif text-2xl font-bold text-royal-purple sm:text-3xl"
                >
                  {HISTORY_INTRO.calloutTitle}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-charcoal/80 sm:text-base">
                  {HISTORY_INTRO.calloutBody}
                </p>
              </div>
              <Link
                href="/history"
                className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-royal-purple px-6 py-3.5 text-sm font-semibold text-parchment shadow-sm transition-colors hover:bg-royal-purple-dark"
              >
                Read Our History
                <ArrowRight className="h-4 w-4 text-antique-gold-light" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Five Regional Family Branches */}
      <BranchesSection />
    </div>
  );
}
