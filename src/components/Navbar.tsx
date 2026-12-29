"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/history", label: "Our History" },
  { href: "/updates", label: "Updates & News" },
  { href: "/events", label: "Family Events" },
  { href: "/photos", label: "Photo Gallery" },
  { href: "/branches", label: "Family Branches" },
  { href: "/directory", label: "Directory" },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-card-border bg-parchment/95 backdrop-blur-md">
      {/* Subtle Antique Gold Crown Trim */}
      <div className="h-1 w-full bg-gradient-to-r from-royal-purple via-antique-gold to-royal-blue" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between gap-4">
          {/* Brand Logo */}
          <Link
            href="/"
            onClick={() => setMobileOpen(false)}
            className="group flex items-center gap-3 focus:outline-none"
          >
            <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border-2 border-antique-gold bg-parchment p-0.5 shadow-sm transition-transform duration-200 group-hover:scale-105">
              <Image
                src="/images/calhoun-shield.png"
                alt="The Calhoun Family Shield"
                fill
                sizes="48px"
                className="object-contain p-0.5"
                priority
              />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-lg font-bold tracking-wide text-royal-purple sm:text-xl">
                The Calhoun Family Hub
              </span>
              <span className="hidden text-[11px] font-medium uppercase tracking-[0.18em] text-antique-gold-dark sm:block">
                South Carolina Roots • Five Branches
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-1 lg:flex"
          >
            {NAV_LINKS.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative px-3.5 py-2 text-sm font-medium transition-colors duration-200 ${
                    active
                      ? "text-royal-purple font-semibold"
                      : "text-charcoal/80 hover:text-royal-purple"
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute bottom-0 left-3.5 right-3.5 h-0.5 rounded-full bg-antique-gold transition-transform duration-200 ${
                      active ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-lg border border-card-border bg-white p-2.5 text-royal-purple shadow-sm transition-colors hover:border-antique-gold hover:bg-parchment lg:hidden"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="border-t border-card-border bg-white px-4 pb-5 pt-3 shadow-lg lg:hidden"
        >
          <div className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center justify-between rounded-lg px-4 py-3 text-sm font-medium transition-colors ${
                    active
                      ? "border-l-4 border-antique-gold bg-parchment text-royal-purple font-semibold"
                      : "text-charcoal/85 hover:bg-parchment/70 hover:text-royal-purple"
                  }`}
                >
                  <span>{link.label}</span>
                  {active && (
                    <span className="h-2 w-2 rounded-full bg-antique-gold" />
                  )}
                </Link>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
