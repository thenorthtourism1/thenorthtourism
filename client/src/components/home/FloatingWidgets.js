// Story: WS-01 | Owner: Nazish | FloatingWidgets component
import Link from "next/link";

export default function FloatingWidgets() {
  return (
    <>
      {/* Floating Green Chat Button */}
      <Link
        href="/#volunteer"
        aria-label="Open Chat with Community"
        className="fixed bottom-24 right-5 sm:right-6 z-40 w-14 h-14 rounded-full bg-brand-primary hover:bg-brand-primaryDark text-white shadow-xl shadow-brand-primary/40 flex items-center justify-center transition-all hover:scale-105 active:scale-95 border-2 border-brand-accent/50 focus:outline-none focus:ring-2 focus:ring-brand-accent"
      >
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
            d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
          />
        </svg>
      </Link>

      {/* Floating Emergency SOS Button */}
      <Link
        href="/safety-map"
        aria-label="Emergency SOS Alert"
        className="sos-pulse fixed bottom-6 right-5 sm:right-6 z-40 h-14 px-5 rounded-full bg-brand-sos hover:bg-red-700 text-white shadow-2xl flex items-center gap-2.5 transition-transform active:scale-95 border-2 border-white/80 focus:outline-none focus:ring-2 focus:ring-white"
      >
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
            d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
          />
        </svg>
        <span className="font-extrabold text-base tracking-wider">SOS</span>
      </Link>
    </>
  );
}
