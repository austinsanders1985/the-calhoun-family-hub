import type { Metadata } from "next";
import { Sparkles } from "lucide-react";
import { UpdatesSection } from "@/components/UpdatesSection";

export const metadata: Metadata = {
  title: "Updates & News",
  description:
    "Read the latest Calhoun family announcements, reunion updates, graduations, new arrivals, and milestones.",
};

export default function UpdatesPage() {
  return (
    <div>
      <section className="border-b-2 border-antique-gold/70 bg-gradient-to-r from-royal-purple-dark via-royal-purple to-royal-blue py-12 text-parchment sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-antique-gold-light">
            <Sparkles className="h-3.5 w-3.5" />
            Family Newsroom
          </p>
          <h1 className="mt-2 font-serif text-3xl font-bold sm:text-5xl">
            Updates &amp; Family News
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-parchment/85 sm:text-base">
            Celebrate graduations, welcome new arrivals, and stay up to date
            with reunion announcements across every Calhoun branch.
          </p>
        </div>
      </section>

      <UpdatesSection mode="full" />
    </div>
  );
}
