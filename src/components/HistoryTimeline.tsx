"use client";

import { useState } from "react";
import { BookOpen } from "lucide-react";
import { timeline, TimelineCategory } from "@/data/history";

type FilterOption = "All" | TimelineCategory;

const FILTER_TABS: { value: FilterOption; label: string }[] = [
  { value: "All", label: "All" },
  { value: "Town History", label: "Town History" },
  { value: "Family Milestone", label: "Family Milestones" },
];

export function HistoryTimeline() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>("All");

  const filteredEntries = timeline.filter(
    (item) => activeFilter === "All" || item.category === activeFilter
  );

  return (
    <div>
      <div className="flex flex-col items-center justify-between gap-5 text-center sm:flex-row sm:text-left">
        <div>
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-antique-gold-dark">
            <BookOpen className="h-3.5 w-3.5" />
            Through the Centuries
          </p>
          <h2
            id="timeline-heading"
            className="mt-2 font-serif text-3xl font-bold text-royal-purple sm:text-4xl"
          >
            Ninety Six &amp; Calhoun Timeline
          </h2>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter timeline milestones"
          className="inline-flex flex-wrap items-center justify-center gap-2 rounded-2xl border border-card-border bg-white p-1.5 shadow-sm"
        >
          {FILTER_TABS.map((tab) => {
            const active = activeFilter === tab.value;
            return (
              <button
                key={tab.value}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveFilter(tab.value)}
                className={`rounded-xl px-4 py-2 text-xs font-semibold transition-all ${
                  active
                    ? "bg-royal-purple text-parchment shadow-sm"
                    : "text-charcoal/75 hover:bg-parchment hover:text-royal-purple"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Vertical Gold & Purple Timeline */}
      <div className="relative mt-12">
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-5 top-0 w-0.5 bg-gradient-to-b from-antique-gold via-royal-purple to-antique-gold sm:left-1/2 sm:-translate-x-1/2"
        />

        <ol className="space-y-8">
          {filteredEntries.map((item, idx) => {
            const isFamily = item.category === "Family Milestone";
            const isRight = idx % 2 === 1;
            return (
              <li
                key={item.id}
                className={`relative flex flex-col pl-14 sm:w-1/2 sm:pl-0 ${
                  isRight
                    ? "sm:ml-auto sm:pl-10"
                    : "sm:mr-auto sm:pr-10 sm:text-right"
                }`}
              >
                {/* Gold Timeline Node */}
                <span
                  aria-hidden="true"
                  className={`absolute left-2.5 top-5 flex h-5 w-5 items-center justify-center rounded-full border-2 border-antique-gold shadow-sm ${
                    isFamily ? "bg-antique-gold" : "bg-royal-purple"
                  } ${
                    isRight
                      ? "sm:-left-2.5 sm:right-auto"
                      : "sm:-right-2.5 sm:left-auto"
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      isFamily ? "bg-royal-purple" : "bg-antique-gold-light"
                    }`}
                  />
                </span>

                <div
                  className={`rounded-2xl border bg-white p-5 shadow-card sm:p-6 ${
                    isFamily
                      ? "border-2 border-dashed border-antique-gold bg-parchment/70"
                      : "border-card-border"
                  }`}
                >
                  <div
                    className={`flex flex-wrap items-center gap-2 ${
                      isRight ? "sm:justify-start" : "sm:justify-end"
                    }`}
                  >
                    <span className="rounded-full bg-royal-purple px-3 py-0.5 font-serif text-xs font-bold tracking-wider text-antique-gold-light">
                      {item.year}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                        isFamily
                          ? "bg-royal-purple/10 text-royal-purple"
                          : "bg-royal-blue/10 text-royal-blue"
                      }`}
                    >
                      {item.category}
                    </span>
                  </div>

                  <h3 className="mt-3 font-serif text-xl font-bold text-royal-purple">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-charcoal/80">
                    {item.description}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
