// Story: WS-01 | Owner: Nazish | VolunteerCta & Emergency Card Banners component
import Link from "next/link";

export default function VolunteerCta() {
  return (
    <>
      {/* Banner 1: Volunteer Network */}
      <section
        className="py-16 px-6 max-w-7xl mx-auto"
        data-purpose="volunteer-recruitment-banner"
        id="volunteer"
      >
        <div className="rounded-[24px] bg-gradient-to-r from-brand-primary to-emerald-900 text-white p-8 md:p-12 relative overflow-hidden shadow-xl">
          <div className="absolute right-0 bottom-0 top-0 w-1/2 opacity-15 pointer-events-none">
            <svg
              className="w-full h-full"
              preserveAspectRatio="none"
              viewBox="0 0 500 200"
            >
              <polygon
                fill="currentColor"
                points="0,200 150,50 300,200 400,80 500,200"
              />
            </svg>
          </div>

          <div className="max-w-2xl relative z-10">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/20 text-brand-accent text-base font-bold mb-4 backdrop-blur-sm">
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
                />
              </svg>
              Local Community Network
            </span>

            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4 text-white">
              Know the roads? Become a volunteer
            </h2>
            <p className="text-emerald-100 text-base md:text-lg mb-8 leading-relaxed">
              Help tourists safely navigate harsh mountain conditions, share
              instant road updates from your valley, and preserve the hospitable
              spirit of Gilgit-Baltistan.
            </p>

            <Link
              href="/signup"
              className="inline-flex items-center gap-3 px-8 min-h-[48px] rounded-full bg-brand-accent hover:bg-emerald-400 text-brand-ink font-bold text-base transition-transform active:scale-95 shadow-lg"
            >
              <svg
                className="w-5 h-5 text-brand-ink"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"
                />
              </svg>
              Join Volunteer Network
            </Link>
          </div>
        </div>
      </section>

      {/* Banner 2: Offline Emergency Card */}
      <section
        className="pb-20 px-6 max-w-7xl mx-auto"
        data-purpose="offline-emergency-card-banner"
      >
        <div className="rounded-[24px] bg-[#0B2415] border border-emerald-900/40 text-white p-8 md:p-10 shadow-xl flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 text-base font-bold text-red-400 mb-2">
              <svg
                className="w-5 h-5 shrink-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                />
              </svg>
              Crucial Safety Precaution
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white mb-2">
              Download your Emergency Card – works offline
            </h2>
            <p className="text-emerald-100 text-base leading-relaxed">
              Internet signals often fade in high mountain passes. Keep vital
              helplines on your phone lock screen.
            </p>

            <div className="flex flex-wrap gap-3 sm:gap-4 mt-6">
              <div className="bg-white/10 px-4 py-2.5 rounded-xl border border-white/10 text-base flex items-center gap-2">
                <span className="text-slate-300">Police:</span>
                <strong className="text-emerald-400 font-mono text-base">
                  15
                </strong>
              </div>
              <div className="bg-white/10 px-4 py-2.5 rounded-xl border border-white/10 text-base flex items-center gap-2">
                <span className="text-slate-300">Rescue:</span>
                <strong className="text-red-400 font-mono text-base">
                  1122
                </strong>
              </div>
              <div className="bg-white/10 px-4 py-2.5 rounded-xl border border-white/10 text-base flex items-center gap-2">
                <span className="text-slate-300">NDMA Helpline:</span>
                <strong className="text-amber-400 font-mono text-base">
                  1700
                </strong>
              </div>
            </div>
          </div>

          <div className="shrink-0">
            <Link
              href="/safety-map"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 min-h-[48px] rounded-full bg-brand-sos hover:bg-red-700 text-white font-bold text-base transition-colors shadow-lg shadow-red-900/40"
            >
              <svg
                className="w-5 h-5 text-white shrink-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                />
              </svg>
              Download Emergency Card (PDF)
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
