// Story: AM-02 | Owner: Nazish | Client auth controls for desktop Navbar
"use client";

import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { ROLE_LABELS, getRedirectPathForRole } from "@/lib/auth";

export default function NavbarAuthActions() {
  const { user, role, isAuthenticated, loading, logout } = useAuth();

  if (loading) {
    return (
      <div className="hidden sm:flex items-center gap-2 min-h-[44px] px-3">
        <span className="h-2.5 w-16 rounded-full bg-white/15 animate-pulse" />
      </div>
    );
  }

  if (isAuthenticated && user) {
    const dashboardHref = getRedirectPathForRole(role);
    const roleLabel = ROLE_LABELS[role] || "Member";

    return (
      <div className="hidden sm:flex items-center gap-1.5 2xl:gap-2 shrink-0">
        <Link
          href={dashboardHref}
          className="inline-flex items-center gap-1.5 px-3 2xl:px-3.5 min-h-[42px] rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white text-xs 2xl:text-sm font-semibold whitespace-nowrap transition-all"
        >
          <span className="w-2 h-2 rounded-full bg-brand-accent shrink-0" />
          <span className="max-w-[110px] truncate">{user.name}</span>
          <span className="text-[11px] px-2 py-0.5 rounded-full bg-brand-primary/50 text-brand-accent font-semibold">
            {roleLabel}
          </span>
        </Link>

        <button
          type="button"
          onClick={() => logout("/login")}
          className="inline-flex items-center gap-1.5 px-3 2xl:px-3.5 min-h-[42px] rounded-full bg-red-500/15 hover:bg-red-500/25 border border-red-400/30 text-red-200 hover:text-white text-xs 2xl:text-sm font-semibold whitespace-nowrap transition-all cursor-pointer"
        >
          <svg
            className="w-4 h-4 shrink-0"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
            />
          </svg>
          <span>Logout</span>
        </button>
      </div>
    );
  }

  return (
    <>
      <Link
        href="/login"
        className="hidden sm:inline-flex text-white hover:text-brand-accent font-medium text-xs 2xl:text-sm items-center gap-1 px-2 min-h-[44px] whitespace-nowrap transition-colors"
      >
        <svg
          className="w-4 h-4 shrink-0"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
          />
        </svg>
        <span>Login</span>
      </Link>

      <Link
        href="/signup"
        className="hidden sm:inline-flex bg-brand-primary hover:bg-brand-primaryDark text-white font-semibold text-xs 2xl:text-sm px-3.5 2xl:px-4 min-h-[44px] rounded-full items-center gap-1.5 shadow-lg shadow-brand-primary/30 whitespace-nowrap transition-transform active:scale-95"
      >
        <svg
          className="w-4 h-4 shrink-0"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            d="M13 10V3L4 14h7v7l9-11h-7z"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
          />
        </svg>
        <span>Sign up</span>
      </Link>
    </>
  );
}
