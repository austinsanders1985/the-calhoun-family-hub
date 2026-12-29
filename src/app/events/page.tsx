import type { Metadata } from "next";
import { CalendarDays } from "lucide-react";
import { EventsSection } from "@/components/EventsSection";

export const metadata: Metadata = {
  title: "Family Events",
  description:
    "Browse upcoming Calhoun family reunions, regional gatherings, celebrations, and virtual heritage nights.",
};

export default function EventsPage() {
  return (
    <div>
      <section className="border-b-2 border-antique-gold/70 bg-gradient-to-r from-royal-purple-dark via-royal-purple to-royal-blue py-12 text-parchment sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-antique-gold-light">
            <CalendarDays className="h-3.5 w-3.5" />
            Gatherings &amp; Reunions
          </p>
          <h1 className="mt-2 font-serif text-3xl font-bold sm:text-5xl">
            Family Events Calendar
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-parchment/85 sm:text-base">
            RSVP to upcoming gatherings, filter by branch or event type, or add
            a new Calhoun family celebration to our shared calendar.
          </p>
        </div>
      </section>

      <EventsSection mode="full" />
    </div>
  );
}
