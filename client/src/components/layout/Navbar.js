// Story: WS-01 | Owner: Nazish | Navbar component
import Link from "next/link";
import MobileMenu from "./MobileMenu";

export default function Navbar() {
  return (
    <nav
      className="fixed top-4 left-0 right-0 z-50 px-3 sm:px-5"
      data-purpose="site-navigation"
    >
      <div className="max-w-[1440px] mx-auto">
        <div className="glass-dark rounded-2xl px-3.5 sm:px-5 py-2.5 flex items-center justify-between gap-2 shadow-2xl transition-all duration-300">
          {/* Brand Logo */}
          <Link
            aria-label="North Tourism Home"
            href="/"
            className="flex items-center gap-2.5 group focus:outline-none focus:ring-2 focus:ring-brand-accent rounded-xl shrink-0"
          >
            <div className="w-10 h-10 rounded-xl bg-brand-primary/40 border border-brand-accent/40 flex items-center justify-center text-brand-accent shrink-0">
              <svg
                aria-hidden="true"
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  d="M13 3l7 14H4L11 5l2 4 4-2 3 7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                />
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="text-white font-bold text-base sm:text-lg tracking-tight leading-none whitespace-nowrap group-hover:text-brand-accent transition-colors">
                North Tourism
              </span>
              <span className="hidden sm:inline text-brand-accent text-[11px] font-medium tracking-wide mt-1 whitespace-nowrap">
                Explore · Travel · Experience
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden xl:flex items-center gap-0.5 2xl:gap-1 min-w-0">
            <Link
              href="/"
              className="px-2.5 2xl:px-3 py-2 rounded-full text-white bg-white/10 font-semibold text-xs 2xl:text-sm flex items-center gap-1.5 whitespace-nowrap transition-all"
            >
              <svg
                className="w-4 h-4 text-brand-accent shrink-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                />
              </svg>
              Home
            </Link>
            <Link
              href="/#places"
              className="px-2 2xl:px-2.5 py-2 rounded-full text-slate-200 hover:text-white hover:bg-white/5 font-medium text-xs 2xl:text-sm whitespace-nowrap transition-all"
            >
              Places
            </Link>
            <Link
              href="/#stays"
              className="px-2 2xl:px-2.5 py-2 rounded-full text-slate-200 hover:text-white hover:bg-white/5 font-medium text-xs 2xl:text-sm whitespace-nowrap transition-all"
            >
              Stays
            </Link>
            <Link
              href="/#weather"
              className="px-2 2xl:px-2.5 py-2 rounded-full text-slate-200 hover:text-white hover:bg-white/5 font-medium text-xs 2xl:text-sm whitespace-nowrap transition-all"
            >
              Weather
            </Link>
            <Link
              href="/#gallery"
              className="px-2 2xl:px-2.5 py-2 rounded-full text-slate-200 hover:text-white hover:bg-white/5 font-medium text-xs 2xl:text-sm whitespace-nowrap transition-all"
            >
              Gallery
            </Link>
            <Link
              href="/#gallery"
              className="px-2 2xl:px-2.5 py-2 rounded-full text-slate-200 hover:text-white hover:bg-white/5 font-medium text-xs 2xl:text-sm whitespace-nowrap transition-all"
            >
              Stories
            </Link>
            <Link
              href="/#road-status"
              className="px-2 2xl:px-2.5 py-2 rounded-full text-slate-200 hover:text-white hover:bg-white/5 font-medium text-xs 2xl:text-sm whitespace-nowrap transition-all"
            >
              Hazard Map
            </Link>
            <Link
              href="/#how-it-works"
              className="px-2 2xl:px-2.5 py-2 rounded-full text-slate-200 hover:text-white hover:bg-white/5 font-medium text-xs 2xl:text-sm whitespace-nowrap transition-all"
            >
              Plan a Trip
            </Link>
          </div>

          {/* Right Hand Utility Actions */}
          <div className="flex items-center gap-1.5 2xl:gap-2 shrink-0">
            <Link
              href="/#volunteer"
              className="hidden xl:inline-flex items-center gap-1.5 border border-brand-accent/50 text-brand-accent hover:bg-brand-accent/10 px-3 min-h-[42px] rounded-full text-xs 2xl:text-sm font-semibold whitespace-nowrap transition-all"
            >
              <svg
                className="w-4 h-4 shrink-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                />
              </svg>
              Become a Volunteer
            </Link>

            <div className="hidden sm:flex items-center text-xs 2xl:text-sm font-semibold px-2.5 py-1.5 rounded-lg bg-white/10 text-white border border-white/10 whitespace-nowrap">
              <span className="text-brand-accent">EN</span>
              <span className="mx-1 text-slate-400">|</span>
              <span className="text-slate-300">اردو</span>
            </div>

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

            <MobileMenu />
          </div>
        </div>
      </div>
    </nav>
  );
}
