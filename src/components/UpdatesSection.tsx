"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  MapPin,
  Sparkles,
  User,
  X,
} from "lucide-react";
import {
  FAMILY_UPDATES,
  FamilyUpdate,
  UpdateCategory,
} from "@/data/updates";
import { FAMILY_BRANCHES, BranchSlug } from "@/data/branches";

const CATEGORY_OPTIONS: ("All" | UpdateCategory)[] = [
  "All",
  "Reunion News",
  "Graduation",
  "New Arrival",
  "Milestone",
  "Heritage",
];

interface UpdatesSectionProps {
  mode?: "home" | "full";
  initialBranch?: BranchSlug | "all";
}

export function UpdatesSection({
  mode = "home",
  initialBranch = "all",
}: UpdatesSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | UpdateCategory
  >("All");
  const [selectedBranch, setSelectedBranch] = useState<BranchSlug | "all">(
    initialBranch
  );
  const [activeUpdate, setActiveUpdate] = useState<FamilyUpdate | null>(null);

  const displayedUpdates =
    mode === "home"
      ? FAMILY_UPDATES.filter((u) => u.featured).slice(0, 3)
      : FAMILY_UPDATES.filter((u) => {
          const catMatch =
            selectedCategory === "All" || u.category === selectedCategory;
          const branchMatch =
            selectedBranch === "all" || u.branch === selectedBranch;
          return catMatch && branchMatch;
        });

  return (
    <section
      aria-labelledby="updates-heading"
      className={mode === "home" ? "py-16 sm:py-20" : "py-10"}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {mode === "home" && (
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-antique-gold-dark">
                <Sparkles className="h-3.5 w-3.5" />
                Family Announcements
              </p>
              <h2
                id="updates-heading"
                className="mt-2 font-serif text-3xl font-bold text-royal-purple sm:text-4xl"
              >
                Latest Family Updates
              </h2>
            </div>
            <Link
              href="/updates"
              className="inline-flex items-center gap-2 text-sm font-semibold text-royal-blue transition-colors hover:text-royal-purple"
            >
              View All Updates
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        )}

        {mode === "full" && (
          <div className="mb-8 space-y-4 rounded-2xl border border-card-border bg-white p-5 shadow-card">
            <div className="flex flex-wrap items-center gap-2">
              <span className="mr-1 text-xs font-semibold uppercase tracking-wider text-charcoal/60">
                Category:
              </span>
              {CATEGORY_OPTIONS.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                    selectedCategory === cat
                      ? "bg-royal-purple text-parchment shadow-sm"
                      : "border border-card-border bg-parchment text-charcoal/80 hover:border-antique-gold hover:text-royal-purple"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-2 border-t border-card-border/70 pt-4">
              <span className="mr-1 text-xs font-semibold uppercase tracking-wider text-charcoal/60">
                Branch:
              </span>
              <button
                type="button"
                onClick={() => setSelectedBranch("all")}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                  selectedBranch === "all"
                    ? "bg-royal-blue text-parchment shadow-sm"
                    : "border border-card-border bg-parchment text-charcoal/80 hover:border-antique-gold hover:text-royal-blue"
                }`}
              >
                All Branches
              </button>
              {FAMILY_BRANCHES.map((branch) => (
                <button
                  key={branch.slug}
                  type="button"
                  onClick={() => setSelectedBranch(branch.slug)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                    selectedBranch === branch.slug
                      ? "bg-royal-blue text-parchment shadow-sm"
                      : "border border-card-border bg-parchment text-charcoal/80 hover:border-antique-gold hover:text-royal-blue"
                  }`}
                >
                  {branch.name}
                </button>
              ))}
            </div>
          </div>
        )}

        {displayedUpdates.length === 0 ? (
          <div className="rounded-2xl border border-card-border bg-white p-12 text-center shadow-card">
            <p className="font-serif text-xl font-semibold text-royal-purple">
              No updates match that filter yet.
            </p>
            <p className="mt-2 text-sm text-charcoal/70">
              Try selecting another category or viewing all regional branches.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("All");
                setSelectedBranch("all");
              }}
              className="mt-4 rounded-lg bg-royal-purple px-4 py-2 text-sm font-semibold text-parchment transition-colors hover:bg-royal-purple-dark"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {displayedUpdates.map((update) => (
              <article
                key={update.id}
                className="group flex flex-col justify-between rounded-2xl border border-card-border bg-white p-6 shadow-card transition-all duration-200 hover:-translate-y-1 hover:border-antique-gold"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full border border-antique-gold/40 bg-parchment px-3 py-1 text-xs font-semibold text-royal-purple">
                      {update.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-charcoal/65">
                      <Calendar className="h-3.5 w-3.5 text-antique-gold-dark" />
                      {update.date}
                    </span>
                  </div>

                  <h3 className="mt-4 font-serif text-xl font-bold leading-snug text-royal-purple transition-colors group-hover:text-royal-blue">
                    {update.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-charcoal/80">
                    {update.excerpt}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-card-border/70 pt-4">
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-royal-blue">
                    <MapPin className="h-3.5 w-3.5 text-antique-gold" />
                    {update.branchLabel}
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveUpdate(update)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-royal-purple transition-colors hover:text-antique-gold-dark"
                  >
                    Read More
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Read More Modal */}
      {activeUpdate && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="update-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/60 p-4 backdrop-blur-sm"
          onClick={() => setActiveUpdate(null)}
        >
          <div
            className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border-2 border-antique-gold bg-parchment p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveUpdate(null)}
              aria-label="Close announcement"
              className="absolute right-4 top-4 rounded-full border border-card-border bg-white p-2 text-charcoal/70 transition-colors hover:border-antique-gold hover:text-royal-purple"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex flex-wrap items-center gap-2 pr-10">
              <span className="rounded-full bg-royal-purple px-3 py-1 text-xs font-semibold text-parchment">
                {activeUpdate.category}
              </span>
              <span className="rounded-full border border-antique-gold/50 bg-white px-3 py-1 text-xs font-semibold text-royal-blue">
                {activeUpdate.branchLabel} Branch
              </span>
            </div>

            <h3
              id="update-modal-title"
              className="mt-4 font-serif text-2xl font-bold text-royal-purple sm:text-3xl"
            >
              {activeUpdate.title}
            </h3>

            <div className="mt-3 flex flex-wrap items-center gap-4 text-xs font-medium text-charcoal/70">
              <span className="inline-flex items-center gap-1.5">
                <User className="h-3.5 w-3.5 text-antique-gold-dark" />
                Posted by {activeUpdate.author}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-antique-gold-dark" />
                {activeUpdate.date}
              </span>
            </div>

            <div className="my-5 h-px w-full bg-card-border" />

            <div className="space-y-4 text-sm leading-relaxed text-charcoal/90 sm:text-base">
              {activeUpdate.content.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 flex justify-end gap-3">
              <Link
                href={`/branches?region=${activeUpdate.branch}`}
                onClick={() => setActiveUpdate(null)}
                className="rounded-lg border border-royal-blue/30 bg-white px-4 py-2.5 text-sm font-semibold text-royal-blue transition-colors hover:border-royal-blue hover:bg-royal-blue hover:text-parchment"
              >
                Visit {activeUpdate.branchLabel} Branch
              </Link>
              <button
                type="button"
                onClick={() => setActiveUpdate(null)}
                className="rounded-lg bg-royal-purple px-5 py-2.5 text-sm font-semibold text-parchment transition-colors hover:bg-royal-purple-dark"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
