// Story: WS-01 | Owner: Nazish | MobileMenu component
"use client";

import { useState } from "react";
import Link from "next/link";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Places", href: "/#places" },
  { label: "Stays", href: "/#stays" },
  { label: "Weather", href: "/#weather" },
  { label: "Gallery", href: "/#gallery" },
  { label: "Stories", href: "/#gallery" },
  { label: "Hazard Map", href: "/#road-status" },
  { label: "Plan a Trip", href: "/#how-it-works" },
];

export default function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="xl:hidden">
      <button
        type="button"
        aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={isOpen}
        onClick={() => setIsOpen((prev) => !prev)}
        className="min-h-[48px] min-w-[48px] rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white flex items-center justify-center transition-colors focus:outline-none focus:ring-2 focus:ring-brand-accent"
      >
        {isOpen ? (
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        ) : (
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        )}
      </button>

      {isOpen && (
        <div className="mt-3 glass-dark rounded-2xl p-4 shadow-2xl border border-white/15 flex flex-col gap-2">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
            {navLinks.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="min-h-[48px] px-4 rounded-xl text-slate-100 hover:text-white hover:bg-white/10 font-medium text-base flex items-center transition-colors focus:outline-none focus:ring-2 focus:ring-brand-accent"
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="border-t border-white/15 pt-3 mt-1 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
            <Link
              href="/#volunteer"
              onClick={() => setIsOpen(false)}
              className="min-h-[48px] px-4 rounded-full border border-brand-accent/50 text-brand-accent hover:bg-brand-accent/10 font-semibold text-base inline-flex items-center justify-center gap-2 transition-colors"
            >
              Become a Volunteer
            </Link>
            <div className="flex items-center gap-2">
              <Link
                href="/login"
                onClick={() => setIsOpen(false)}
                className="flex-1 min-h-[48px] px-4 rounded-full bg-white/10 hover:bg-white/15 text-white font-semibold text-base inline-flex items-center justify-center transition-colors"
              >
                Login
              </Link>
              <Link
                href="/signup"
                onClick={() => setIsOpen(false)}
                className="flex-1 min-h-[48px] px-5 rounded-full bg-brand-primary hover:bg-brand-primaryDark text-white font-semibold text-base inline-flex items-center justify-center transition-colors"
              >
                Sign up
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
