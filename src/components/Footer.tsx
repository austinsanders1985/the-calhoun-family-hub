import Link from "next/link";
import Image from "next/image";
import { FAMILY_BRANCHES } from "@/data/branches";

const QUICK_LINKS = [
  { href: "/", label: "Home" },
  { href: "/history", label: "Our History" },
  { href: "/updates", label: "Updates & News" },
  { href: "/events", label: "Family Events" },
  { href: "/photos", label: "Photo Gallery" },
  { href: "/branches", label: "Family Branches" },
  { href: "/directory", label: "Directory" },
];

export function Footer() {
  return (
    <footer className="border-t-4 border-antique-gold bg-royal-purple text-parchment">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Crest & Heritage Identity */}
          <div className="space-y-4">
            <div className="flex items-center gap-3.5">
              <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border-2 border-antique-gold bg-parchment p-1 shadow-md">
                <Image
                  src="/images/calhoun-shield.png"
                  alt="The Calhoun Family Shield"
                  fill
                  sizes="56px"
                  className="object-contain p-0.5"
                />
              </div>
              <div>
                <h3 className="font-serif text-xl font-bold text-parchment">
                  The Calhoun Family Hub
                </h3>
                <p className="text-xs uppercase tracking-[0.2em] text-antique-gold-light">
                  Est. 1894 • South Carolina
                </p>
              </div>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-parchment/80">
              A shared digital home for honoring our South Carolina heritage,
              celebrating milestones, and keeping every branch of the Calhoun
              family closely connected.
            </p>
          </div>

          {/* Quick Navigation */}
          <div>
            <h4 className="font-serif text-base font-semibold tracking-wide text-antique-gold-light">
              Quick Navigation
            </h4>
            <ul className="mt-4 grid grid-cols-2 gap-2.5 text-sm">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-parchment/85 transition-colors hover:text-antique-gold-light"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Regional Branches */}
          <div>
            <h4 className="font-serif text-base font-semibold tracking-wide text-antique-gold-light">
              Our Five Branches
            </h4>
            <ul className="mt-4 space-y-2 text-sm">
              {FAMILY_BRANCHES.map((branch) => (
                <li key={branch.slug}>
                  <Link
                    href={`/branches?region=${branch.slug}`}
                    className="inline-flex items-center gap-2 text-parchment/85 transition-colors hover:text-antique-gold-light"
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        branch.isRoot ? "bg-antique-gold" : "bg-parchment/50"
                      }`}
                    />
                    <span>{branch.name}</span>
                    {branch.isRoot && (
                      <span className="rounded bg-antique-gold/20 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-antique-gold-light">
                        Root
                      </span>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-antique-gold/25 pt-6 text-xs text-parchment/75 sm:flex-row">
          <p>
            © {new Date().getFullYear()} The Calhoun Family Hub. All rights
            reserved.
          </p>
          <p className="text-antique-gold-light/90">
            South Carolina • Midwest • East • West • South
          </p>
        </div>
      </div>
    </footer>
  );
}
