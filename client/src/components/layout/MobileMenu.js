// Story: WS-01 | Owner: Nazish | MobileMenu component
"use client";

import { useState } from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { ROLE_LABELS, getRedirectPathForRole } from "@/lib/auth";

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
  const { user, role, isAuthenticated, logout } = useAuth();

  const dashboardHref = getRedirectPathForRole(role);
  const roleLabel = ROLE_LABELS[role] || "Member";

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
        <div
          className="fixed inset-x-3 sm:inset-x-5 top-22 max-h-[calc(100dvh-6.5rem)] overflow-y-auto rounded-2xl bg-[#0B2415]/98 backdrop-blur-xl p-4 shadow-2xl border border-white/20 flex flex-col gap-3 z-50"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
            {navLinks.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="min-h-[46px] px-4 rounded-xl text-slate-100 hover:text-white hover:bg-white/10 font-semibold text-base flex items-center justify-between transition-colors focus:outline-none focus:ring-2 focus:ring-brand-accent"
              >
                <span>{item.label}</span>
                <svg
                  className="w-4 h-4 text-brand-accent shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </Link>
            ))}
          </div>

          <div className="border-t border-white/15 pt-3 flex flex-col gap-2.5">
            <Link
              href="/#volunteer"
              onClick={() => setIsOpen(false)}
              className="min-h-[48px] px-4 rounded-full border border-brand-accent/50 bg-brand-primary/25 text-brand-accent hover:bg-brand-accent/15 font-semibold text-base inline-flex items-center justify-center gap-2 transition-colors"
            >
              Become a Volunteer
            </Link>

            {isAuthenticated && user ? (
              <div className="grid grid-cols-2 gap-2.5">
                <Link
                  href={dashboardHref}
                  onClick={() => setIsOpen(false)}
                  className="min-h-[48px] px-4 rounded-full bg-brand-primary hover:bg-brand-primaryDark text-white font-semibold text-sm inline-flex items-center justify-center gap-1.5 shadow-md transition-colors"
                >
                  <span className="truncate">Dashboard ({roleLabel})</span>
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    setIsOpen(false);
                    logout("/login");
                  }}
                  className="min-h-[48px] px-4 rounded-full bg-red-500/20 hover:bg-red-500/30 border border-red-400/35 text-red-100 font-semibold text-base inline-flex items-center justify-center transition-colors cursor-pointer"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2.5">
                <Link
                  href="/login"
                  onClick={() => setIsOpen(false)}
                  className="min-h-[48px] px-4 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white font-semibold text-base inline-flex items-center justify-center transition-colors"
                >
                  Login
                </Link>
                <Link
                  href="/signup"
                  onClick={() => setIsOpen(false)}
                  className="min-h-[48px] px-5 rounded-full bg-brand-primary hover:bg-brand-primaryDark text-white font-semibold text-base inline-flex items-center justify-center shadow-md transition-colors"
                >
                  Sign up
                </Link>
              </div>
            )}

            <div className="flex items-center justify-center text-sm font-semibold py-2 rounded-xl bg-white/5 text-white border border-white/10">
              <span className="text-brand-accent">EN</span>
              <span className="mx-1.5 text-slate-400">|</span>
              <span className="text-slate-300">اردو</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
