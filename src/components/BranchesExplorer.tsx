"use client";

import { useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  BookOpen,
  Calendar,
  Crown,
  Mail,
  MapPin,
  Sparkles,
  Users,
} from "lucide-react";
import {
  BranchSlug,
  FAMILY_BRANCHES,
  FamilyBranch,
} from "@/data/branches";
import { FAMILY_UPDATES } from "@/data/updates";
import { INITIAL_EVENTS } from "@/data/events";
import { FAMILY_PHOTOS } from "@/data/photos";

export function BranchesExplorer() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const regionParam = searchParams.get("region") as BranchSlug | null;

  const [activeSlug, setActiveSlug] = useState<BranchSlug>(
    regionParam && FAMILY_BRANCHES.some((b) => b.slug === regionParam)
      ? regionParam
      : "south-carolina"
  );

  useEffect(() => {
    if (regionParam && FAMILY_BRANCHES.some((b) => b.slug === regionParam)) {
      setActiveSlug(regionParam);
    }
  }, [regionParam]);

  const handleSelectBranch = (slug: BranchSlug) => {
    setActiveSlug(slug);
    router.replace(`/branches?region=${slug}`, { scroll: false });
  };

  const activeBranch: FamilyBranch =
    FAMILY_BRANCHES.find((b) => b.slug === activeSlug) || FAMILY_BRANCHES[0];

  const branchUpdates = FAMILY_UPDATES.filter(
    (u) => u.branch === activeBranch.slug
  );
  const branchEvents = INITIAL_EVENTS.filter(
    (e) => e.branch === activeBranch.slug || e.branch === "all"
  );
  const branchPhotos = FAMILY_PHOTOS.filter(
    (p) => p.branch === activeBranch.slug
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Five Branch Selector Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {FAMILY_BRANCHES.map((branch) => {
          const selected = branch.slug === activeBranch.slug;
          const isRoot = Boolean(branch.isRoot);
          return (
            <button
              key={branch.slug}
              type="button"
              onClick={() => handleSelectBranch(branch.slug)}
              className={`flex flex-col items-start rounded-2xl p-5 text-left transition-all duration-200 ${
                selected
                  ? "border-2 border-antique-gold bg-royal-purple text-parchment shadow-crest ring-2 ring-antique-gold/30"
                  : isRoot
                  ? "border-2 border-antique-gold/70 bg-white text-charcoal shadow-card hover:bg-parchment"
                  : "border border-card-border bg-white text-charcoal shadow-card hover:border-royal-blue"
              }`}
            >
              <div className="flex w-full items-center justify-between gap-2">
                <span
                  className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider ${
                    selected
                      ? "bg-antique-gold text-charcoal"
                      : isRoot
                      ? "bg-antique-gold/20 text-antique-gold-dark"
                      : "bg-parchment text-royal-blue"
                  }`}
                >
                  {isRoot && <Crown className="h-3 w-3" />}
                  {isRoot ? "Our Root" : `Est. ${branch.established}`}
                </span>
                <span
                  className={`text-xs font-semibold ${
                    selected ? "text-antique-gold-light" : "text-charcoal/55"
                  }`}
                >
                  {branch.memberCount}
                </span>
              </div>

              <h2
                className={`mt-3 font-serif text-xl font-bold ${
                  selected ? "text-parchment" : "text-royal-purple"
                }`}
              >
                {branch.name}
              </h2>
              <p
                className={`mt-1 text-xs ${
                  selected ? "text-parchment/80" : "text-charcoal/70"
                }`}
              >
                {branch.hubCity}
              </p>
            </button>
          );
        })}
      </div>

      {/* Selected Branch Spotlight */}
      <div className="mt-10 rounded-3xl border-2 border-antique-gold/70 bg-white p-6 shadow-card sm:p-10">
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-4">
            <div className="flex flex-wrap items-center gap-2.5">
              {activeBranch.isRoot && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-antique-gold px-3 py-1 text-xs font-bold uppercase tracking-wider text-charcoal">
                  <Crown className="h-3.5 w-3.5" />
                  Ancestral Heritage Root
                </span>
              )}
              <span className="rounded-full bg-royal-purple/10 px-3 py-1 text-xs font-semibold text-royal-purple">
                Established {activeBranch.established}
              </span>
              <span className="rounded-full bg-royal-blue/10 px-3 py-1 text-xs font-semibold text-royal-blue">
                {activeBranch.memberCount} Registered Relatives
              </span>
            </div>

            <h3 className="font-serif text-3xl font-bold text-royal-purple sm:text-4xl">
              {activeBranch.name} Branch
            </h3>
            <p className="text-sm font-semibold text-antique-gold-dark">
              {activeBranch.tagline}
            </p>
            <p className="text-sm leading-relaxed text-charcoal/85 sm:text-base">
              {activeBranch.story}
            </p>

            <div className="pt-2">
              <h4 className="font-serif text-lg font-bold text-royal-purple">
                Signature Branch Traditions
              </h4>
              <ul className="mt-3 grid gap-2.5 sm:grid-cols-3">
                {activeBranch.traditions.map((tradition) => (
                  <li
                    key={tradition}
                    className="flex items-start gap-2 rounded-xl border border-card-border bg-parchment p-3.5 text-xs font-medium leading-relaxed text-charcoal/85"
                  >
                    <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-antique-gold-dark" />
                    <span>{tradition}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Coordinator & States Sidebar */}
          <div className="flex flex-col justify-between rounded-2xl border border-card-border bg-parchment p-6">
            <div className="space-y-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-antique-gold-dark">
                  Branch Coordinator
                </p>
                <p className="mt-1 font-serif text-xl font-bold text-royal-purple">
                  {activeBranch.coordinator}
                </p>
                <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-royal-blue">
                  <Mail className="h-3.5 w-3.5 text-antique-gold-dark" />
                  {activeBranch.coordinatorEmail}
                </p>
              </div>

              <div className="border-t border-card-border pt-4">
                <p className="text-xs font-semibold uppercase tracking-widest text-antique-gold-dark">
                  Primary Hub
                </p>
                <p className="mt-1 inline-flex items-center gap-1.5 text-sm font-medium text-charcoal">
                  <MapPin className="h-4 w-4 text-royal-purple" />
                  {activeBranch.hubCity}
                </p>
              </div>

              <div className="border-t border-card-border pt-4">
                <p className="text-xs font-semibold uppercase tracking-widest text-antique-gold-dark">
                  States Represented
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {activeBranch.states.map((st) => (
                    <span
                      key={st}
                      className="rounded-full border border-card-border bg-white px-2.5 py-1 text-xs font-medium text-charcoal/80"
                    >
                      {st}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-2.5">
              {activeBranch.isRoot && (
                <Link
                  href="/history"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-antique-gold bg-white px-4 py-2.5 text-sm font-semibold text-royal-purple transition-colors hover:bg-antique-gold hover:text-charcoal"
                >
                  <BookOpen className="h-4 w-4 text-antique-gold-dark" />
                  Read Ninety Six, SC History
                </Link>
              )}
              <Link
                href={`/directory?branch=${activeBranch.slug}`}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-royal-purple px-4 py-2.5 text-sm font-semibold text-parchment transition-colors hover:bg-royal-purple-dark"
              >
                <Users className="h-4 w-4 text-antique-gold-light" />
                View {activeBranch.name} Contacts
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Filtered Updates, Events & Photos for this Branch */}
      <div className="mt-12 grid gap-8 lg:grid-cols-2">
        {/* Branch Updates */}
        <div className="rounded-2xl border border-card-border bg-white p-6 shadow-card">
          <div className="flex items-center justify-between">
            <h3 className="font-serif text-2xl font-bold text-royal-purple">
              {activeBranch.name} Updates
            </h3>
            <Link
              href="/updates"
              className="text-xs font-semibold text-royal-blue hover:text-royal-purple"
            >
              All Updates →
            </Link>
          </div>
          <div className="mt-4 space-y-4">
            {branchUpdates.length === 0 ? (
              <p className="text-sm text-charcoal/70">
                No recent updates posted for this branch yet.
              </p>
            ) : (
              branchUpdates.map((upd) => (
                <div
                  key={upd.id}
                  className="rounded-xl border border-card-border bg-parchment/70 p-4"
                >
                  <div className="flex items-center justify-between text-xs text-charcoal/65">
                    <span className="font-semibold text-royal-purple">
                      {upd.category}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3 w-3 text-antique-gold-dark" />
                      {upd.date}
                    </span>
                  </div>
                  <h4 className="mt-1.5 font-serif text-lg font-bold text-royal-purple">
                    {upd.title}
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-charcoal/80">
                    {upd.excerpt}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Branch Events */}
        <div className="rounded-2xl border border-card-border bg-white p-6 shadow-card">
          <div className="flex items-center justify-between">
            <h3 className="font-serif text-2xl font-bold text-royal-purple">
              Upcoming {activeBranch.name} Events
            </h3>
            <Link
              href="/events"
              className="text-xs font-semibold text-royal-blue hover:text-royal-purple"
            >
              Full Calendar →
            </Link>
          </div>
          <div className="mt-4 space-y-4">
            {branchEvents.length === 0 ? (
              <p className="text-sm text-charcoal/70">
                No branch-specific events scheduled right now.
              </p>
            ) : (
              branchEvents.map((evt) => (
                <div
                  key={evt.id}
                  className="flex items-start gap-4 rounded-xl border border-card-border bg-parchment/70 p-4"
                >
                  <div className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-lg border border-antique-gold bg-royal-purple text-parchment">
                    <span className="text-[10px] font-bold uppercase text-antique-gold-light">
                      {evt.month}
                    </span>
                    <span className="font-serif text-lg font-extrabold leading-none">
                      {evt.day}
                    </span>
                  </div>
                  <div>
                    <h4 className="font-serif text-base font-bold text-royal-purple">
                      {evt.title}
                    </h4>
                    <p className="mt-1 text-xs text-charcoal/75">
                      {evt.location} • {evt.time}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Branch Photos */}
      {branchPhotos.length > 0 && (
        <div className="mt-10">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-serif text-2xl font-bold text-royal-purple">
              {activeBranch.name} Photo Memories
            </h3>
            <Link
              href="/photos"
              className="text-xs font-semibold text-royal-blue hover:text-royal-purple"
            >
              Open Full Gallery →
            </Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {branchPhotos.map((photo) => (
              <div
                key={photo.id}
                className="overflow-hidden rounded-2xl border border-card-border bg-white shadow-card"
              >
                <div className="relative aspect-[4/3] w-full bg-parchment-warm">
                  <Image
                    src={photo.src}
                    alt={photo.title}
                    fill
                    sizes="(max-width: 640px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-4">
                  <h4 className="font-serif text-base font-bold text-royal-purple">
                    {photo.title}
                  </h4>
                  <p className="mt-1 text-xs text-charcoal/75">
                    {photo.location} • {photo.date}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
