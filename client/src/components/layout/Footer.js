// Story: WS-01 | Owner: Nazish | Footer component
import Link from "next/link";

export default function Footer() {
  return (
    <footer
      className="bg-[#0B2415] text-slate-300 pt-16 pb-12 border-t border-emerald-950"
      data-purpose="site-footer"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-brand-primary flex items-center justify-center text-brand-accent shrink-0">
                <svg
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
              <div>
                <span className="text-white font-bold text-xl block leading-none">
                  The North Tourism
                </span>
                <span className="text-brand-accent text-base font-medium">
                  Explore · Travel · Experience
                </span>
              </div>
            </div>

            <p className="text-slate-300 text-base leading-relaxed max-w-sm mb-6">
              A digital tourism portal connecting tourists with genuine northern
              volunteers, verified hosts, and live highland route updates.
            </p>

            <Link
              href="/hotels"
              className="inline-flex items-center gap-2.5 px-5 min-h-[48px] rounded-xl bg-white/10 hover:bg-white/15 border border-brand-accent/40 text-brand-accent text-base font-semibold transition-all"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                />
              </svg>
              Register Your Verified Hotel
            </Link>
          </div>

          {/* Explore Column */}
          <div>
            <h4 className="text-white font-bold text-base mb-4 tracking-wide">
              Explore
            </h4>
            <ul className="space-y-3 text-base">
              <li>
                <Link
                  href="/#places"
                  className="hover:text-brand-accent transition-colors"
                >
                  Places
                </Link>
              </li>
              <li>
                <Link
                  href="/#stays"
                  className="hover:text-brand-accent transition-colors"
                >
                  Stays
                </Link>
              </li>
              <li>
                <Link
                  href="/#road-status"
                  className="hover:text-brand-accent transition-colors"
                >
                  Hazard Map
                </Link>
              </li>
              <li>
                <Link
                  href="/#weather"
                  className="hover:text-brand-accent transition-colors"
                >
                  Weather
                </Link>
              </li>
            </ul>
          </div>

          {/* Community Column */}
          <div>
            <h4 className="text-white font-bold text-base mb-4 tracking-wide">
              Community
            </h4>
            <ul className="space-y-3 text-base">
              <li>
                <Link
                  href="/#gallery"
                  className="hover:text-brand-accent transition-colors"
                >
                  Gallery
                </Link>
              </li>
              <li>
                <Link
                  href="/#gallery"
                  className="hover:text-brand-accent transition-colors"
                >
                  Stories
                </Link>
              </li>
              <li>
                <Link
                  href="/#volunteer"
                  className="hover:text-brand-accent transition-colors"
                >
                  Become a Volunteer
                </Link>
              </li>
            </ul>
          </div>

          {/* Help Column */}
          <div>
            <h4 className="text-white font-bold text-base mb-4 tracking-wide">
              Help
            </h4>
            <ul className="space-y-3 text-base">
              <li>
                <Link
                  href="/safety-map"
                  className="text-red-400 hover:text-red-300 font-semibold flex items-center gap-1.5"
                >
                  <span className="w-2 h-2 rounded-full bg-brand-sos" />
                  Emergency SOS
                </Link>
              </li>
              <li>
                <Link
                  href="/#road-status"
                  className="hover:text-brand-accent transition-colors"
                >
                  Report a Road Issue
                </Link>
              </li>
              <li>
                <Link
                  href="/#volunteer"
                  className="hover:text-brand-accent transition-colors"
                >
                  Contact
                </Link>
              </li>
              <li>
                <Link
                  href="/#how-it-works"
                  className="hover:text-brand-accent transition-colors"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/#"
                  className="hover:text-brand-accent transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/#"
                  className="hover:text-brand-accent transition-colors"
                >
                  Terms
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-base text-slate-300">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 sm:gap-4 text-center md:text-left">
            <span>© 2027 North Tourism. All rights reserved.</span>
            <span className="hidden sm:inline text-slate-400">|</span>
            <span className="italic text-slate-300">
              Demo data (simulated for platform preview)
            </span>
          </div>
          <div className="flex flex-wrap justify-center gap-6">
            <Link href="/#" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/#" className="hover:text-white transition-colors">
              Terms of Service
            </Link>
            <Link href="/#" className="hover:text-white transition-colors">
              Cookie Preferences
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
