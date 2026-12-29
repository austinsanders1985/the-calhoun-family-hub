import { Suspense } from "react";
import type { Metadata } from "next";
import { Users } from "lucide-react";
import { DirectoryExplorer } from "@/components/DirectoryExplorer";

export const metadata: Metadata = {
  title: "Family Directory",
  description:
    "Connect with Calhoun family coordinators, committee leads, and relatives across all five regional branches.",
};

export default function DirectoryPage() {
  return (
    <div>
      <section className="border-b-2 border-antique-gold/70 bg-gradient-to-r from-royal-purple-dark via-royal-purple to-royal-blue py-12 text-parchment sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-antique-gold-light">
            <Users className="h-3.5 w-3.5" />
            Stay Connected
          </p>
          <h1 className="mt-2 font-serif text-3xl font-bold sm:text-5xl">
            Calhoun Family Directory
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-parchment/85 sm:text-base">
            Find regional coordinators, reunion committee chairs, and family
            households across South Carolina, Midwest, East, West, and South.
          </p>
        </div>
      </section>

      <Suspense
        fallback={
          <div className="mx-auto max-w-7xl px-4 py-16 text-center text-sm text-charcoal/70">
            Loading family directory...
          </div>
        }
      >
        <DirectoryExplorer />
      </Suspense>
    </div>
  );
}
