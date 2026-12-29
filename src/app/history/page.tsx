import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Award,
  BookOpen,
  Compass,
  Crown,
  Landmark,
  MapPin,
  ScrollText,
  Sparkles,
} from "lucide-react";
import {
  aboutUs,
  HERO_STATS,
  HISTORY_INTRO,
  LOCAL_LANDMARKS,
  nameOrigins,
  NOTABLE_PEOPLE,
  TOWN_SNAPSHOT,
} from "@/data/history";
import { HistoryTimeline } from "@/components/HistoryTimeline";

export const metadata: Metadata = {
  title: "Our History — Roots in Ninety Six, SC",
  description:
    "Explore the Calhoun family's ancestral roots in Ninety Six, South Carolina—from the origins of its name and Revolutionary War Star Fort to notable people and family milestones.",
};

export default function HistoryPage() {
  return (
    <div>
      {/* 1. Hero / Intro with Compact Stat Bar */}
      <section className="relative overflow-hidden border-b-4 border-antique-gold bg-gradient-to-br from-royal-purple-dark via-royal-purple to-royal-blue py-14 text-parchment sm:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-antique-gold/15 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-3xl">
              <p className="inline-flex items-center gap-2 rounded-full border border-antique-gold/45 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-antique-gold-light backdrop-blur-sm">
                <Landmark className="h-3.5 w-3.5" />
                {HISTORY_INTRO.eyebrow}
              </p>

              <h1 className="mt-4 font-serif text-3xl font-extrabold tracking-wide text-parchment sm:text-5xl">
                {HISTORY_INTRO.heading}
              </h1>

              <div className="my-5 h-0.5 w-28 bg-antique-gold" />

              <p className="text-sm leading-relaxed text-parchment/90 sm:text-base">
                {HISTORY_INTRO.summary}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  href="/branches?region=south-carolina"
                  className="inline-flex items-center gap-2 rounded-xl bg-antique-gold px-5 py-2.5 text-sm font-bold text-charcoal shadow-md transition-colors hover:bg-antique-gold-light"
                >
                  <Crown className="h-4 w-4" />
                  South Carolina Branch
                </Link>
                <Link
                  href="/photos"
                  className="inline-flex items-center gap-2 rounded-xl border border-antique-gold/60 bg-white/10 px-5 py-2.5 text-sm font-semibold text-parchment transition-colors hover:bg-white/20"
                >
                  Heritage Archive Photos
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Crest Archive Seal */}
            <div className="hidden shrink-0 lg:block">
              <div className="relative flex h-44 w-44 items-center justify-center rounded-full border-4 border-antique-gold bg-parchment p-2.5 shadow-2xl ring-8 ring-antique-gold/20">
                <div className="relative h-full w-full overflow-hidden rounded-full bg-parchment">
                  <Image
                    src="/images/calhoun-shield.png"
                    alt="The Calhoun Family Shield"
                    fill
                    sizes="176px"
                    className="object-contain p-1.5"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* 4-Stat Heritage Bar */}
          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {HERO_STATS.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-antique-gold/35 bg-white/10 px-4 py-3 backdrop-blur-sm"
              >
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-antique-gold-light">
                  {stat.label}
                </p>
                <p className="mt-1 font-serif text-base font-bold text-parchment sm:text-lg">
                  {stat.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Town Snapshot Strip */}
      <section className="border-b border-card-border bg-white py-6">
        <div className="mx-auto grid max-w-7xl gap-4 px-4 text-xs text-charcoal/80 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
          <div className="flex items-start gap-2.5">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-antique-gold-dark" />
            <div>
              <p className="font-semibold text-royal-purple">Location</p>
              <p className="mt-0.5 leading-relaxed">{TOWN_SNAPSHOT.location}</p>
            </div>
          </div>
          <div className="flex items-start gap-2.5">
            <Compass className="mt-0.5 h-4 w-4 shrink-0 text-antique-gold-dark" />
            <div>
              <p className="font-semibold text-royal-purple">Community Size</p>
              <p className="mt-0.5 leading-relaxed">{TOWN_SNAPSHOT.population}</p>
            </div>
          </div>
          <div className="flex items-start gap-2.5">
            <Landmark className="mt-0.5 h-4 w-4 shrink-0 text-antique-gold-dark" />
            <div>
              <p className="font-semibold text-royal-purple">Founding</p>
              <p className="mt-0.5 leading-relaxed">{TOWN_SNAPSHOT.founded}</p>
            </div>
          </div>
          <div className="flex items-start gap-2.5">
            <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-antique-gold-dark" />
            <div>
              <p className="font-semibold text-royal-purple">Local Highlights</p>
              <p className="mt-0.5 leading-relaxed">{TOWN_SNAPSHOT.highlights}</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Us Lead-In Intro Section */}
      <section aria-labelledby="history-about-heading" className="pt-14 sm:pt-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl border-2 border-antique-gold bg-white p-7 shadow-card sm:p-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-antique-gold/10 blur-3xl"
            />
            <div className="relative max-w-4xl">
              <p className="inline-flex items-center gap-1.5 rounded-full border border-antique-gold/50 bg-parchment px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-antique-gold-dark">
                <BookOpen className="h-3.5 w-3.5" />
                {aboutUs.eyebrow}
              </p>
              <h2
                id="history-about-heading"
                className="mt-3 font-serif text-3xl font-bold text-royal-purple sm:text-4xl"
              >
                {aboutUs.heading}
              </h2>
              <div className="my-4 h-0.5 w-24 bg-antique-gold" />
              <p className="text-sm leading-relaxed text-charcoal/90 sm:text-base sm:leading-8">
                {aboutUs.body}
              </p>
              <p className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-royal-purple/80">
                {aboutUs.locationTag}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Origins of the Name (Responsive 2-Column Card Grid) */}
      <section aria-labelledby="origins-heading" className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-antique-gold-dark">
              <ScrollText className="h-3.5 w-3.5" />
              How the Town Got Its Name
            </p>
            <h2
              id="origins-heading"
              className="mt-2 font-serif text-3xl font-bold text-royal-purple sm:text-4xl"
            >
              Origins of &ldquo;Ninety Six&rdquo;
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-charcoal/80 sm:text-base">
              Historians, cartographers, and local storytellers have offered
              several explanations for one of the most distinctive town names in
              America.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {nameOrigins.map((entry, idx) => (
              <article
                key={entry.id}
                className={`flex flex-col justify-between rounded-2xl bg-white p-6 shadow-card transition-all sm:p-7 ${
                  entry.isFolklore
                    ? "border-2 border-antique-gold ring-2 ring-antique-gold/20"
                    : "border border-card-border hover:border-royal-blue/50"
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`font-serif text-xs font-bold uppercase tracking-[0.18em] ${
                        entry.isFolklore
                          ? "text-antique-gold-dark"
                          : "text-royal-blue"
                      }`}
                    >
                      Theory 0{idx + 1}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                        entry.isFolklore
                          ? "border border-antique-gold bg-parchment text-royal-purple"
                          : "bg-royal-purple/10 text-royal-purple"
                      }`}
                    >
                      {entry.isFolklore && (
                        <Sparkles className="h-3 w-3 text-antique-gold-dark" />
                      )}
                      {entry.badge}
                    </span>
                  </div>

                  <h3 className="mt-4 font-serif text-2xl font-bold leading-snug text-royal-purple">
                    {entry.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-charcoal/85 sm:text-[15px]">
                    {entry.summary}
                  </p>
                </div>

                {entry.isFolklore && (
                  <div className="mt-6 rounded-xl border border-antique-gold/45 bg-parchment px-4 py-3">
                    <p className="text-xs font-medium text-royal-purple">
                      Preserved as part of local oral folklore and clearly
                      labeled as unverified tradition.
                    </p>
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Through the Centuries (Filterable Timeline) */}
      <section
        aria-labelledby="timeline-heading"
        className="border-y border-card-border bg-parchment-warm/60 py-16 sm:py-20"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <HistoryTimeline />
        </div>
      </section>

      {/* 4. Visit & Local Connections + Notable People */}
      <section aria-labelledby="visit-heading" className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Reunion-Friendly Landmarks */}
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-antique-gold-dark">
              <MapPin className="h-3.5 w-3.5" />
              Visit &amp; Local Connections
            </p>
            <h2
              id="visit-heading"
              className="mt-2 font-serif text-3xl font-bold text-royal-purple sm:text-4xl"
            >
              Reunion-Friendly Landmarks in Ninety Six
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-charcoal/80 sm:text-base">
              Planning a family trip home to South Carolina? These historic and
              outdoor destinations are right in the heart of Ninety Six.
            </p>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {LOCAL_LANDMARKS.map((landmark) => (
              <div
                key={landmark.id}
                className="flex flex-col justify-between rounded-2xl border border-card-border bg-white p-6 shadow-card transition-all hover:border-antique-gold"
              >
                <div>
                  <span className="inline-block rounded-full border border-card-border bg-parchment px-2.5 py-1 text-[11px] font-semibold text-royal-blue">
                    {landmark.distance}
                  </span>
                  <h3 className="mt-3 font-serif text-xl font-bold text-royal-purple">
                    {landmark.name}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-charcoal/80 sm:text-sm">
                    {landmark.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Notable People & Heritage Mentions */}
          <div className="mt-16">
            <div className="max-w-3xl">
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-antique-gold-dark">
                <Award className="h-3.5 w-3.5" />
                Notable Figures
              </p>
              <h2 className="mt-2 font-serif text-2xl font-bold text-royal-purple sm:text-3xl">
                Notable People &amp; Heritage Mentions
              </h2>
            </div>

            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {NOTABLE_PEOPLE.map((person) => (
                <div
                  key={person.id}
                  className="rounded-2xl border border-card-border bg-white p-5 shadow-card"
                >
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-antique-gold-dark">
                    {person.role}
                  </p>
                  <h3 className="mt-1.5 font-serif text-xl font-bold text-royal-purple">
                    {person.name}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-charcoal/80">
                    {person.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Family Historian CTA */}
          <div className="mt-14 rounded-2xl border border-antique-gold/60 bg-white p-6 text-center shadow-card sm:p-8">
            <p className="font-serif text-xl font-bold text-royal-purple">
              Help Grow Our Ninety Six &amp; Calhoun Family Archive
            </p>
            <p className="mx-auto mt-2 max-w-2xl text-sm text-charcoal/75">
              Have dated Calhoun family milestones, photographs, church records,
              or stories from Ninety Six? Share them with our South Carolina
              branch historian to add them to our family timeline.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <Link
                href="/directory?branch=south-carolina"
                className="inline-flex items-center gap-2 rounded-xl bg-royal-purple px-5 py-2.5 text-sm font-semibold text-parchment transition-colors hover:bg-royal-purple-dark"
              >
                Contact Our Family Historian
                <ArrowRight className="h-4 w-4 text-antique-gold-light" />
              </Link>
              <Link
                href="/branches"
                className="inline-flex items-center gap-2 rounded-xl border border-card-border bg-parchment px-5 py-2.5 text-sm font-semibold text-royal-blue transition-colors hover:border-antique-gold hover:text-royal-purple"
              >
                Explore All Five Branches
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
