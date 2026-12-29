import Link from "next/link";
import { ArrowRight, BookOpen, Crown, MapPin, Users } from "lucide-react";
import { FAMILY_BRANCHES } from "@/data/branches";

export function BranchesSection() {
  return (
    <section
      aria-labelledby="branches-heading"
      className="border-t border-card-border bg-parchment-warm/60 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-antique-gold-dark">
              <Crown className="h-3.5 w-3.5" />
              One Shield, Five Regions
            </p>
            <h2
              id="branches-heading"
              className="mt-2 font-serif text-3xl font-bold text-royal-purple sm:text-4xl"
            >
              Our Family Branches
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-charcoal/75 sm:text-base">
              Rooted in South Carolina and flourishing across the Midwest, East,
              West, and South. Select any branch to explore regional updates,
              traditions, and photo memories.
            </p>
          </div>
          <Link
            href="/branches"
            className="inline-flex items-center gap-2 text-sm font-semibold text-royal-blue transition-colors hover:text-royal-purple"
          >
            Explore All Branches
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {FAMILY_BRANCHES.map((branch) => {
            const isRoot = Boolean(branch.isRoot);
            return (
              <div
                key={branch.slug}
                className={`group relative flex flex-col justify-between rounded-2xl p-6 transition-all duration-200 hover:-translate-y-1 ${
                  isRoot
                    ? "border-2 border-antique-gold bg-gradient-to-b from-royal-purple to-royal-purple-dark text-parchment shadow-crest"
                    : "border border-card-border bg-white text-charcoal shadow-card hover:border-royal-blue hover:shadow-md"
                }`}
              >
                <Link
                  href={`/branches?region=${branch.slug}`}
                  className="flex flex-1 flex-col justify-between focus:outline-none"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider ${
                          isRoot
                            ? "bg-antique-gold text-charcoal"
                            : branch.accentColor === "blue"
                            ? "bg-royal-blue/10 text-royal-blue"
                            : "bg-royal-purple/10 text-royal-purple"
                        }`}
                      >
                        {isRoot && <Crown className="h-3 w-3" />}
                        {isRoot ? "Our Root" : `Est. ${branch.established}`}
                      </span>
                    </div>

                    <h3
                      className={`mt-4 font-serif text-2xl font-bold ${
                        isRoot
                          ? "text-antique-gold-light"
                          : "text-royal-purple group-hover:text-royal-blue"
                      }`}
                    >
                      {branch.name}
                    </h3>

                    <p
                      className={`mt-2 text-xs leading-relaxed ${
                        isRoot ? "text-parchment/85" : "text-charcoal/75"
                      }`}
                    >
                      {branch.tagline}
                    </p>
                  </div>

                  <div
                    className={`mt-6 space-y-2 border-t pt-4 text-xs ${
                      isRoot
                        ? "border-antique-gold/30 text-parchment/90"
                        : "border-card-border text-charcoal/70"
                    }`}
                  >
                    <p className="inline-flex items-center gap-1.5 font-medium">
                      <MapPin
                        className={`h-3.5 w-3.5 shrink-0 ${
                          isRoot ? "text-antique-gold-light" : "text-antique-gold-dark"
                        }`}
                      />
                      <span className="truncate">{branch.hubCity}</span>
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5">
                        <Users
                          className={`h-3.5 w-3.5 ${
                            isRoot ? "text-antique-gold-light" : "text-royal-blue"
                          }`}
                        />
                        {branch.memberCount} members
                      </span>
                      <ArrowRight
                        className={`h-4 w-4 transition-transform group-hover:translate-x-1 ${
                          isRoot ? "text-antique-gold-light" : "text-royal-blue"
                        }`}
                      />
                    </div>
                  </div>
                </Link>

                {isRoot && (
                  <div className="mt-4 border-t border-antique-gold/30 pt-3">
                    <Link
                      href="/history"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-antique-gold-light transition-colors hover:text-parchment"
                    >
                      <BookOpen className="h-3.5 w-3.5" />
                      Ninety Six, SC History →
                    </Link>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
