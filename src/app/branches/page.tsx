import { Suspense } from "react";
import type { Metadata } from "next";
import { Crown } from "lucide-react";
import { BranchesExplorer } from "@/components/BranchesExplorer";

export const metadata: Metadata = {
  title: "Family Branches",
  description:
    "Explore the five regional branches of the Calhoun family: South Carolina (our root), Midwest, East, West, and South.",
};

export default function BranchesPage() {
  return (
    <div>
      <section className="border-b-2 border-antique-gold/70 bg-gradient-to-r from-royal-purple-dark via-royal-purple to-royal-blue py-12 text-parchment sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-antique-gold-light">
            <Crown className="h-3.5 w-3.5" />
            Our Regional Heritage
          </p>
          <h1 className="mt-2 font-serif text-3xl font-bold sm:text-5xl">
            Five Branches, One Family
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-parchment/85 sm:text-base">
            From our ancestral roots in South Carolina to thriving households
            across the Midwest, East, West, and South—discover each branch&apos;s
            story, coordinators, traditions, and latest news.
          </p>
        </div>
      </section>

      <Suspense
        fallback={
          <div className="mx-auto max-w-7xl px-4 py-16 text-center text-sm text-charcoal/70">
            Loading regional branches...
          </div>
        }
      >
        <BranchesExplorer />
      </Suspense>
    </div>
  );
}
