// Story: WS-01 | Owner: Nazish | Hero component
import Link from "next/link";

export default function Hero() {
  return (
    <header
      className="relative min-h-[880px] lg:min-h-[920px] w-full pt-32 pb-20 flex flex-col justify-between overflow-hidden"
      data-purpose="hero-section"
    >
      {/* Hero Background Image & Gradient Overlays */}
      <div className="absolute inset-0 -z-10 bg-slate-900">
        <img
          src="/images/hero/karakoram-hero.jpg"
          alt="Karakoram Mountains Gilgit-Baltistan with tent and lake"
          className="w-full h-full object-cover object-center filter brightness-[0.92]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B2415]/95 via-[#0B2415]/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B2415] via-transparent to-black/30" />
      </div>

      {/* Main Hero Content */}
      <div className="max-w-7xl mx-auto px-6 w-full my-auto pt-8 sm:pt-10">
        <div className="max-w-3xl">
          {/* Region Pill */}
          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full glass-dark text-emerald-300 text-base font-semibold tracking-wide border border-brand-accent/30 mb-6">
            <svg
              className="w-5 h-5 text-brand-accent shrink-0"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 19l7-14 7 14M12 5v14"
              />
            </svg>
            <span>Gilgit-Baltistan</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold text-white tracking-tight leading-[1.08] mb-6 drop-shadow-md">
            Explore North with{" "}
            <span className="text-brand-accent underline decoration-brand-accent/40 decoration-wavy decoration-2">
              The North
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-emerald-50/90 font-normal leading-relaxed mb-9 max-w-2xl">
            Live road status, trusted local volunteers and smart trip planning
            for Gilgit-Baltistan.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/#how-it-works"
              className="min-h-[52px] px-7 sm:px-8 rounded-full bg-brand-primary hover:bg-brand-primaryDark text-white font-bold text-base inline-flex items-center gap-3 shadow-xl shadow-brand-primary/40 transition-all hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-brand-accent"
            >
              <svg
                className="w-5 h-5 text-brand-accent shrink-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
              Plan a Trip
            </Link>

            <Link
              href="/#road-status"
              className="min-h-[52px] px-7 sm:px-8 rounded-full glass-light text-brand-ink hover:bg-white font-bold text-base inline-flex items-center gap-3 border border-white/60 transition-all hover:scale-[1.02] shadow-lg focus:outline-none focus:ring-2 focus:ring-brand-accent"
            >
              <svg
                className="w-5 h-5 text-brand-primary shrink-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                />
              </svg>
              Check Road Status
            </Link>
          </div>
        </div>
      </div>

      {/* Feature Highlight Strip (3 Glass Cards at Base) */}
      <div className="max-w-7xl mx-auto px-6 w-full mt-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="glass-dark rounded-2xl p-5 border border-white/15 flex items-center gap-4 text-white hover:border-brand-accent/50 transition-all">
            <div className="w-12 h-12 rounded-xl bg-brand-primary/30 text-brand-accent flex items-center justify-center shrink-0 border border-brand-accent/30">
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
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <div>
              <div className="text-white font-bold text-base leading-snug">
                Live Road Status
              </div>
              <div className="text-emerald-200/80 text-base mt-0.5">
                Verified by North Admin &amp; volunteers
              </div>
            </div>
          </div>

          <div className="glass-dark rounded-2xl p-5 border border-white/15 flex items-center gap-4 text-white hover:border-brand-accent/50 transition-all">
            <div className="w-12 h-12 rounded-xl bg-brand-primary/30 text-brand-accent flex items-center justify-center shrink-0 border border-brand-accent/30">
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
                  d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                />
              </svg>
            </div>
            <div>
              <div className="text-white font-bold text-base leading-snug">
                Plan a Trip
              </div>
              <div className="text-emerald-200/80 text-base mt-0.5">
                Arranged by our team
              </div>
            </div>
          </div>

          <div className="glass-dark rounded-2xl p-5 border border-white/15 flex items-center gap-4 text-white hover:border-brand-accent/50 transition-all">
            <div className="w-12 h-12 rounded-xl bg-brand-sos/30 text-red-300 flex items-center justify-center shrink-0 border border-brand-sos/40">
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
                  d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z"
                />
              </svg>
            </div>
            <div>
              <div className="text-white font-bold text-base leading-snug">
                SOS Help
              </div>
              <div className="text-emerald-200/80 text-base mt-0.5">
                Admin and volunteers
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
