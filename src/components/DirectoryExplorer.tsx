"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { Mail, MapPin, Phone, Search, Users } from "lucide-react";
import { FAMILY_DIRECTORY } from "@/data/directory";
import { BranchSlug, FAMILY_BRANCHES } from "@/data/branches";

export function DirectoryExplorer() {
  const searchParams = useSearchParams();
  const branchParam = searchParams.get("branch") as BranchSlug | null;

  const [query, setQuery] = useState("");
  const [selectedBranch, setSelectedBranch] = useState<BranchSlug | "all">(
    branchParam && FAMILY_BRANCHES.some((b) => b.slug === branchParam)
      ? branchParam
      : "all"
  );

  useEffect(() => {
    if (branchParam && FAMILY_BRANCHES.some((b) => b.slug === branchParam)) {
      setSelectedBranch(branchParam);
    }
  }, [branchParam]);

  const filteredMembers = FAMILY_DIRECTORY.filter((member) => {
    const branchMatch =
      selectedBranch === "all" || member.branch === selectedBranch;
    const q = query.trim().toLowerCase();
    const queryMatch =
      !q ||
      member.name.toLowerCase().includes(q) ||
      member.city.toLowerCase().includes(q) ||
      member.role.toLowerCase().includes(q) ||
      member.branchLabel.toLowerCase().includes(q);
    return branchMatch && queryMatch;
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Search & Branch Filter Controls */}
      <div className="mb-8 space-y-4 rounded-2xl border border-card-border bg-white p-5 shadow-card">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal/50" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name, city, or committee role..."
            aria-label="Search family directory"
            className="w-full rounded-xl border border-card-border bg-parchment py-2.5 pl-10 pr-4 text-sm text-charcoal focus:border-antique-gold focus:bg-white focus:outline-none focus:ring-2 focus:ring-antique-gold/30"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 text-xs font-semibold uppercase tracking-wider text-charcoal/60">
            Branch:
          </span>
          <button
            type="button"
            onClick={() => setSelectedBranch("all")}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
              selectedBranch === "all"
                ? "bg-royal-purple text-parchment shadow-sm"
                : "border border-card-border bg-parchment text-charcoal/80 hover:border-antique-gold hover:text-royal-purple"
            }`}
          >
            All Branches ({FAMILY_DIRECTORY.length})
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

      {/* Directory Cards */}
      {filteredMembers.length === 0 ? (
        <div className="rounded-2xl border border-card-border bg-white p-12 text-center shadow-card">
          <Users className="mx-auto h-10 w-10 text-antique-gold-dark" />
          <p className="mt-3 font-serif text-xl font-bold text-royal-purple">
            No family contacts match your search.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setSelectedBranch("all");
            }}
            className="mt-4 rounded-lg bg-royal-purple px-4 py-2 text-sm font-semibold text-parchment hover:bg-royal-purple-dark"
          >
            Reset Search
          </button>
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredMembers.map((member) => (
            <div
              key={member.id}
              className="flex flex-col justify-between rounded-2xl border border-card-border bg-white p-6 shadow-card transition-all hover:border-antique-gold"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-royal-purple/10 px-3 py-1 text-xs font-semibold text-royal-purple">
                    {member.branchLabel}
                  </span>
                  <span className="text-xs font-medium text-charcoal/60">
                    {member.generation}
                  </span>
                </div>

                <h2 className="mt-3 font-serif text-xl font-bold text-royal-purple">
                  {member.name}
                </h2>
                <p className="mt-1 text-xs font-medium text-antique-gold-dark">
                  {member.role}
                </p>
              </div>

              <div className="mt-5 space-y-2 border-t border-card-border/70 pt-4 text-xs text-charcoal/80">
                <p className="inline-flex items-center gap-2">
                  <MapPin className="h-3.5 w-3.5 text-antique-gold-dark" />
                  {member.city}
                </p>
                <p className="flex items-center gap-2">
                  <Mail className="h-3.5 w-3.5 shrink-0 text-royal-blue" />
                  <span className="truncate">{member.email}</span>
                </p>
                <p className="inline-flex items-center gap-2">
                  <Phone className="h-3.5 w-3.5 text-royal-purple" />
                  {member.phone}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
