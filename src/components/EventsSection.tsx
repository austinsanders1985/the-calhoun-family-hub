"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Clock,
  MapPin,
  Plus,
  Users,
  X,
} from "lucide-react";
import {
  EventCategory,
  FamilyEvent,
  INITIAL_EVENTS,
} from "@/data/events";
import { BranchSlug, FAMILY_BRANCHES } from "@/data/branches";

const EVENT_CATEGORIES: ("All" | EventCategory)[] = [
  "All",
  "Reunion",
  "Celebration",
  "Regional Gathering",
  "Heritage",
  "Virtual",
];

const MONTHS = [
  "JAN",
  "FEB",
  "MAR",
  "APR",
  "MAY",
  "JUN",
  "JUL",
  "AUG",
  "SEP",
  "OCT",
  "NOV",
  "DEC",
];

interface EventsSectionProps {
  mode?: "home" | "full";
}

export function EventsSection({ mode = "home" }: EventsSectionProps) {
  const [events, setEvents] = useState<FamilyEvent[]>(INITIAL_EVENTS);
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | EventCategory
  >("All");
  const [selectedBranch, setSelectedBranch] = useState<BranchSlug | "all">(
    "all"
  );
  const [rsvpedIds, setRsvpedIds] = useState<Record<string, number>>({});

  // Modals
  const [rsvpEvent, setRsvpEvent] = useState<FamilyEvent | null>(null);
  const [rsvpName, setRsvpName] = useState("");
  const [rsvpGuests, setRsvpGuests] = useState("1");
  const [rsvpBranch, setRsvpBranch] = useState<BranchSlug>("south-carolina");
  const [rsvpSubmitted, setRsvpSubmitted] = useState(false);

  const [addModalOpen, setAddModalOpen] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newDate, setNewDate] = useState("2027-08-15");
  const [newTime, setNewTime] = useState("2:00 PM – 6:00 PM");
  const [newLocation, setNewLocation] = useState("");
  const [newCategory, setNewCategory] =
    useState<EventCategory>("Regional Gathering");
  const [newBranch, setNewBranch] = useState<BranchSlug>("south-carolina");
  const [newHost, setNewHost] = useState("");
  const [newDescription, setNewDescription] = useState("");

  const filteredEvents =
    mode === "home"
      ? events.slice(0, 4)
      : events.filter((evt) => {
          const catMatch =
            selectedCategory === "All" || evt.category === selectedCategory;
          const branchMatch =
            selectedBranch === "all" ||
            evt.branch === selectedBranch ||
            evt.branch === "all";
          return catMatch && branchMatch;
        });

  const handleRsvpSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!rsvpEvent || !rsvpName.trim()) return;
    const guestCount = Math.max(1, parseInt(rsvpGuests, 10) || 1);

    setEvents((prev) =>
      prev.map((evt) =>
        evt.id === rsvpEvent.id
          ? { ...evt, rsvpCount: evt.rsvpCount + guestCount }
          : evt
      )
    );
    setRsvpedIds((prev) => ({
      ...prev,
      [rsvpEvent.id]: (prev[rsvpEvent.id] || 0) + guestCount,
    }));
    setRsvpSubmitted(true);
  };

  const openRsvpModal = (evt: FamilyEvent) => {
    setRsvpEvent(evt);
    setRsvpName("");
    setRsvpGuests("1");
    setRsvpSubmitted(false);
  };

  const handleAddEvent = (e: FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newLocation.trim() || !newDate) return;

    const parsed = new Date(`${newDate}T12:00:00`);
    const month = MONTHS[parsed.getMonth()] || "TBD";
    const day = String(parsed.getDate()).padStart(2, "0");
    const year = String(parsed.getFullYear());
    const branchObj = FAMILY_BRANCHES.find((b) => b.slug === newBranch);

    const created: FamilyEvent = {
      id: `evt-custom-${Date.now()}`,
      title: newTitle.trim(),
      month,
      day,
      year,
      isoDate: newDate,
      time: newTime.trim() || "Time TBD",
      location: newLocation.trim(),
      branch: newBranch,
      branchLabel: branchObj ? branchObj.name : "All Branches",
      category: newCategory,
      description:
        newDescription.trim() ||
        "Family gathering added via The Calhoun Family Hub.",
      host: newHost.trim() || "Calhoun Family Member",
      rsvpCount: 1,
    };

    setEvents((prev) =>
      [...prev, created].sort((a, b) => a.isoDate.localeCompare(b.isoDate))
    );
    setNewTitle("");
    setNewLocation("");
    setNewHost("");
    setNewDescription("");
    setAddModalOpen(false);
  };

  return (
    <section
      aria-labelledby="events-heading"
      className={
        mode === "home"
          ? "border-y border-card-border bg-parchment-warm/50 py-16 sm:py-20"
          : "py-10"
      }
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-antique-gold-dark">
              <CalendarDays className="h-3.5 w-3.5" />
              Mark Your Calendar
            </p>
            <h2
              id="events-heading"
              className="mt-2 font-serif text-3xl font-bold text-royal-purple sm:text-4xl"
            >
              {mode === "home" ? "Upcoming Family Events" : "Family Events Calendar"}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setAddModalOpen(true)}
              className="inline-flex items-center gap-2 rounded-lg bg-royal-purple px-4 py-2.5 text-sm font-semibold text-parchment shadow-sm transition-colors hover:bg-royal-purple-dark"
            >
              <Plus className="h-4 w-4 text-antique-gold-light" />
              Add Event
            </button>
            {mode === "home" && (
              <Link
                href="/events"
                className="inline-flex items-center gap-2 rounded-lg border border-card-border bg-white px-4 py-2.5 text-sm font-semibold text-royal-blue transition-colors hover:border-antique-gold hover:text-royal-purple"
              >
                Full Calendar
                <ArrowRight className="h-4 w-4" />
              </Link>
            )}
          </div>
        </div>

        {mode === "full" && (
          <div className="mb-8 space-y-4 rounded-2xl border border-card-border bg-white p-5 shadow-card">
            <div className="flex flex-wrap items-center gap-2">
              <span className="mr-1 text-xs font-semibold uppercase tracking-wider text-charcoal/60">
                Category:
              </span>
              {EVENT_CATEGORIES.map((cat) => (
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

        <div className="space-y-4">
          {filteredEvents.map((evt) => {
            const userGuests = rsvpedIds[evt.id];
            const isReunion = evt.category === "Reunion";
            return (
              <div
                key={evt.id}
                className={`flex flex-col gap-5 rounded-2xl border bg-white p-5 shadow-card transition-all duration-200 hover:border-antique-gold sm:flex-row sm:items-center sm:p-6 ${
                  isReunion
                    ? "border-antique-gold ring-1 ring-antique-gold/30"
                    : "border-card-border"
                }`}
              >
                {/* Date Badge */}
                <div
                  className={`flex h-20 w-20 shrink-0 flex-col items-center justify-center rounded-xl border-2 text-center shadow-sm ${
                    isReunion
                      ? "border-antique-gold bg-royal-purple text-parchment"
                      : "border-antique-gold/60 bg-parchment text-royal-purple"
                  }`}
                >
                  <span
                    className={`text-xs font-bold uppercase tracking-widest ${
                      isReunion ? "text-antique-gold-light" : "text-antique-gold-dark"
                    }`}
                  >
                    {evt.month}
                  </span>
                  <span className="font-serif text-2xl font-extrabold leading-none">
                    {evt.day}
                  </span>
                  <span
                    className={`mt-0.5 text-[10px] font-medium ${
                      isReunion ? "text-parchment/80" : "text-charcoal/60"
                    }`}
                  >
                    {evt.year}
                  </span>
                </div>

                {/* Event Details */}
                <div className="flex-1 space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                        isReunion
                          ? "bg-antique-gold text-charcoal"
                          : "bg-royal-purple/10 text-royal-purple"
                      }`}
                    >
                      {evt.category}
                    </span>
                    <span className="rounded-full border border-card-border bg-parchment px-2.5 py-0.5 text-xs font-medium text-royal-blue">
                      {evt.branchLabel}
                    </span>
                  </div>

                  <h3 className="font-serif text-xl font-bold text-royal-purple">
                    {evt.title}
                  </h3>

                  <p className="text-sm leading-relaxed text-charcoal/80">
                    {evt.description}
                  </p>

                  <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 pt-1 text-xs font-medium text-charcoal/70">
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-antique-gold-dark" />
                      {evt.time}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-antique-gold-dark" />
                      {evt.location}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Users className="h-3.5 w-3.5 text-antique-gold-dark" />
                      {evt.rsvpCount} attending • Host: {evt.host}
                    </span>
                  </div>
                </div>

                {/* RSVP Action */}
                <div className="flex shrink-0 flex-row items-center gap-3 sm:flex-col sm:items-end">
                  {userGuests ? (
                    <span className="inline-flex items-center gap-1.5 rounded-lg border border-antique-gold bg-parchment px-4 py-2.5 text-sm font-semibold text-royal-purple">
                      <CheckCircle2 className="h-4 w-4 text-antique-gold-dark" />
                      RSVP&apos;d ({userGuests})
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => openRsvpModal(evt)}
                      className="inline-flex items-center justify-center rounded-lg border-2 border-royal-blue bg-royal-blue px-5 py-2.5 text-sm font-semibold text-parchment transition-colors hover:border-royal-purple hover:bg-royal-purple"
                    >
                      RSVP Now
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* RSVP Modal */}
      {rsvpEvent && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="rsvp-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/60 p-4 backdrop-blur-sm"
          onClick={() => setRsvpEvent(null)}
        >
          <div
            className="relative w-full max-w-md rounded-2xl border-2 border-antique-gold bg-parchment p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setRsvpEvent(null)}
              aria-label="Close RSVP dialog"
              className="absolute right-4 top-4 rounded-full border border-card-border bg-white p-1.5 text-charcoal/70 hover:text-royal-purple"
            >
              <X className="h-4 w-4" />
            </button>

            {rsvpSubmitted ? (
              <div className="py-4 text-center">
                <CheckCircle2 className="mx-auto h-12 w-12 text-antique-gold-dark" />
                <h3
                  id="rsvp-modal-title"
                  className="mt-3 font-serif text-2xl font-bold text-royal-purple"
                >
                  You&apos;re on the List!
                </h3>
                <p className="mt-2 text-sm text-charcoal/80">
                  Thank you, <span className="font-semibold">{rsvpName}</span>.
                  We&apos;ve recorded your RSVP for{" "}
                  <span className="font-semibold">{rsvpEvent.title}</span>.
                </p>
                <button
                  type="button"
                  onClick={() => setRsvpEvent(null)}
                  className="mt-6 rounded-lg bg-royal-purple px-6 py-2.5 text-sm font-semibold text-parchment hover:bg-royal-purple-dark"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleRsvpSubmit} className="space-y-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-antique-gold-dark">
                    Family Event RSVP
                  </p>
                  <h3
                    id="rsvp-modal-title"
                    className="mt-1 font-serif text-2xl font-bold text-royal-purple"
                  >
                    {rsvpEvent.title}
                  </h3>
                  <p className="mt-1 text-xs text-charcoal/70">
                    {rsvpEvent.month} {rsvpEvent.day}, {rsvpEvent.year} •{" "}
                    {rsvpEvent.location}
                  </p>
                </div>

                <div>
                  <label
                    htmlFor="rsvp-name"
                    className="block text-xs font-semibold uppercase tracking-wider text-charcoal/75"
                  >
                    Your Name
                  </label>
                  <input
                    id="rsvp-name"
                    type="text"
                    required
                    value={rsvpName}
                    onChange={(e) => setRsvpName(e.target.value)}
                    placeholder="e.g., Denise Calhoun"
                    className="mt-1.5 w-full rounded-lg border border-card-border bg-white px-3.5 py-2.5 text-sm text-charcoal focus:border-antique-gold focus:outline-none focus:ring-2 focus:ring-antique-gold/30"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="rsvp-guests"
                      className="block text-xs font-semibold uppercase tracking-wider text-charcoal/75"
                    >
                      Party Size
                    </label>
                    <select
                      id="rsvp-guests"
                      value={rsvpGuests}
                      onChange={(e) => setRsvpGuests(e.target.value)}
                      className="mt-1.5 w-full rounded-lg border border-card-border bg-white px-3 py-2.5 text-sm text-charcoal focus:border-antique-gold focus:outline-none"
                    >
                      {[1, 2, 3, 4, 5, 6].map((n) => (
                        <option key={n} value={n}>
                          {n} {n === 1 ? "Guest" : "Guests"}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="rsvp-branch"
                      className="block text-xs font-semibold uppercase tracking-wider text-charcoal/75"
                    >
                      Your Branch
                    </label>
                    <select
                      id="rsvp-branch"
                      value={rsvpBranch}
                      onChange={(e) =>
                        setRsvpBranch(e.target.value as BranchSlug)
                      }
                      className="mt-1.5 w-full rounded-lg border border-card-border bg-white px-3 py-2.5 text-sm text-charcoal focus:border-antique-gold focus:outline-none"
                    >
                      {FAMILY_BRANCHES.map((b) => (
                        <option key={b.slug} value={b.slug}>
                          {b.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="flex justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setRsvpEvent(null)}
                    className="rounded-lg border border-card-border bg-white px-4 py-2 text-sm font-semibold text-charcoal/80 hover:border-antique-gold"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="rounded-lg bg-royal-purple px-5 py-2 text-sm font-semibold text-parchment hover:bg-royal-purple-dark"
                  >
                    Confirm RSVP
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Add Event Modal */}
      {addModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="add-event-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/60 p-4 backdrop-blur-sm"
          onClick={() => setAddModalOpen(false)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border-2 border-antique-gold bg-parchment p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setAddModalOpen(false)}
              aria-label="Close add event dialog"
              className="absolute right-4 top-4 rounded-full border border-card-border bg-white p-1.5 text-charcoal/70 hover:text-royal-purple"
            >
              <X className="h-4 w-4" />
            </button>

            <p className="text-xs font-semibold uppercase tracking-widest text-antique-gold-dark">
              Share a Gathering
            </p>
            <h3
              id="add-event-modal-title"
              className="mt-1 font-serif text-2xl font-bold text-royal-purple"
            >
              Add a Family Event
            </h3>

            <form onSubmit={handleAddEvent} className="mt-5 space-y-4">
              <div>
                <label
                  htmlFor="new-event-title"
                  className="block text-xs font-semibold uppercase tracking-wider text-charcoal/75"
                >
                  Event Title
                </label>
                <input
                  id="new-event-title"
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g., Autumn Sunday Dinner in Columbia"
                  className="mt-1 w-full rounded-lg border border-card-border bg-white px-3.5 py-2 text-sm text-charcoal focus:border-antique-gold focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="new-event-date"
                    className="block text-xs font-semibold uppercase tracking-wider text-charcoal/75"
                  >
                    Date
                  </label>
                  <input
                    id="new-event-date"
                    type="date"
                    required
                    value={newDate}
                    onChange={(e) => setNewDate(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-card-border bg-white px-3 py-2 text-sm text-charcoal focus:border-antique-gold focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="new-event-time"
                    className="block text-xs font-semibold uppercase tracking-wider text-charcoal/75"
                  >
                    Time
                  </label>
                  <input
                    id="new-event-time"
                    type="text"
                    value={newTime}
                    onChange={(e) => setNewTime(e.target.value)}
                    placeholder="2:00 PM – 6:00 PM"
                    className="mt-1 w-full rounded-lg border border-card-border bg-white px-3 py-2 text-sm text-charcoal focus:border-antique-gold focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="new-event-location"
                  className="block text-xs font-semibold uppercase tracking-wider text-charcoal/75"
                >
                  Location
                </label>
                <input
                  id="new-event-location"
                  type="text"
                  required
                  value={newLocation}
                  onChange={(e) => setNewLocation(e.target.value)}
                  placeholder="City, State or Virtual Link"
                  className="mt-1 w-full rounded-lg border border-card-border bg-white px-3.5 py-2 text-sm text-charcoal focus:border-antique-gold focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="new-event-category"
                    className="block text-xs font-semibold uppercase tracking-wider text-charcoal/75"
                  >
                    Category
                  </label>
                  <select
                    id="new-event-category"
                    value={newCategory}
                    onChange={(e) =>
                      setNewCategory(e.target.value as EventCategory)
                    }
                    className="mt-1 w-full rounded-lg border border-card-border bg-white px-3 py-2 text-sm text-charcoal focus:border-antique-gold focus:outline-none"
                  >
                    {EVENT_CATEGORIES.filter((c) => c !== "All").map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="new-event-branch"
                    className="block text-xs font-semibold uppercase tracking-wider text-charcoal/75"
                  >
                    Hosting Branch
                  </label>
                  <select
                    id="new-event-branch"
                    value={newBranch}
                    onChange={(e) =>
                      setNewBranch(e.target.value as BranchSlug)
                    }
                    className="mt-1 w-full rounded-lg border border-card-border bg-white px-3 py-2 text-sm text-charcoal focus:border-antique-gold focus:outline-none"
                  >
                    {FAMILY_BRANCHES.map((b) => (
                      <option key={b.slug} value={b.slug}>
                        {b.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="new-event-host"
                  className="block text-xs font-semibold uppercase tracking-wider text-charcoal/75"
                >
                  Host Name
                </label>
                <input
                  id="new-event-host"
                  type="text"
                  value={newHost}
                  onChange={(e) => setNewHost(e.target.value)}
                  placeholder="e.g., Evelyn Calhoun-Rivers"
                  className="mt-1 w-full rounded-lg border border-card-border bg-white px-3.5 py-2 text-sm text-charcoal focus:border-antique-gold focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="new-event-desc"
                  className="block text-xs font-semibold uppercase tracking-wider text-charcoal/75"
                >
                  Description
                </label>
                <textarea
                  id="new-event-desc"
                  rows={3}
                  value={newDescription}
                  onChange={(e) => setNewDescription(e.target.value)}
                  placeholder="Share details, what to bring, or dress code..."
                  className="mt-1 w-full rounded-lg border border-card-border bg-white px-3.5 py-2 text-sm text-charcoal focus:border-antique-gold focus:outline-none"
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setAddModalOpen(false)}
                  className="rounded-lg border border-card-border bg-white px-4 py-2 text-sm font-semibold text-charcoal/80 hover:border-antique-gold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-royal-purple px-5 py-2 text-sm font-semibold text-parchment hover:bg-royal-purple-dark"
                >
                  Post Event
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
