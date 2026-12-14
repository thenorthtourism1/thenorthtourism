// Story: WS-01 | Owner: Nazish | RoadStatusSection component
import Link from "next/link";

const routes = [
  {
    corridor: "Main Highway",
    title: "KKH Gilgit – Chilas",
    status: "Caution: Rockfall",
    note: "Passable with careful single-lane traffic",
    updated: "Updated 2 h ago",
    badgeStyle: "bg-amber-100 text-amber-900 border-amber-300",
    iconColor: "text-amber-600",
    iconType: "warning",
  },
  {
    corridor: "Upper Hunza",
    title: "KKH Gilgit – Karimabad",
    status: "Open: Clear",
    note: "All vehicular traffic moving smoothly",
    updated: "Updated 2 h ago",
    badgeStyle: "bg-emerald-100 text-emerald-900 border-emerald-300",
    iconColor: "text-emerald-600",
    iconType: "open",
  },
  {
    corridor: "High Mountain Pass",
    title: "Babusar Top Road",
    status: "Blocked: Landslide",
    note: "Heavy machinery deployed for clearance",
    updated: "Updated 2 h ago",
    badgeStyle: "bg-red-100 text-brand-sos border-red-300",
    iconColor: "text-brand-sos",
    iconType: "blocked",
  },
  {
    corridor: "Baltistan Highway",
    title: "Skardu – Gilgit Road",
    status: "Open: Clear",
    note: "Smooth conditions across Jaglot canyon",
    updated: "Updated 2 h ago",
    badgeStyle: "bg-emerald-100 text-emerald-900 border-emerald-300",
    iconColor: "text-emerald-600",
    iconType: "open",
  },
  {
    corridor: "Astore Valley",
    title: "Astore – Rama Road",
    status: "Unknown: Needs Update",
    note: "Local scout dispatched for ground check",
    updated: "Updated 2 h ago",
    badgeStyle: "bg-slate-200 text-slate-800 border-slate-300",
    iconColor: "text-slate-600",
    iconType: "unknown",
  },
  {
    corridor: "Khunjerab Corridor",
    title: "KKH Karimabad – Sost",
    status: "Caution: Snow",
    note: "Snow tires or chains strongly advised",
    updated: "Updated 2 h ago",
    badgeStyle: "bg-amber-100 text-amber-900 border-amber-300",
    iconColor: "text-amber-600",
    iconType: "snow",
  },
];

function StatusIcon({ type, className }) {
  if (type === "open") {
    return (
      <svg
        className={`w-4 h-4 shrink-0 ${className}`}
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
    );
  }
  if (type === "blocked") {
    return (
      <svg
        className={`w-4 h-4 shrink-0 ${className}`}
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636"
        />
      </svg>
    );
  }
  if (type === "unknown") {
    return (
      <svg
        className={`w-4 h-4 shrink-0 ${className}`}
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
    );
  }
  if (type === "snow") {
    return (
      <svg
        className={`w-4 h-4 shrink-0 ${className}`}
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M12 3v18m9-9H3"
        />
      </svg>
    );
  }
  return (
    <svg
      className={`w-4 h-4 shrink-0 ${className}`}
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
  );
}

export default function RoadStatusSection() {
  return (
    <section
      className="py-16 bg-white border-y border-emerald-900/5"
      data-purpose="road-status"
      id="road-status"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-base font-semibold text-brand-primary mb-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
              Live Route Intelligence
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-ink tracking-tight">
              Road Status Now
            </h2>
          </div>

          <div className="text-base text-brand-secondary bg-emerald-50 border border-emerald-200/60 rounded-xl px-4 py-2.5 flex items-center gap-2 self-start md:self-auto">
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
                d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <span>Verified by North Admin and volunteers</span>
          </div>
        </div>

        {/* 6 Route Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {routes.map((route) => (
            <div
              key={route.title}
              className="p-6 rounded-[20px] bg-[#F4FBF6] border border-emerald-100 flex flex-col justify-between"
            >
              <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                <div>
                  <span className="text-base font-bold text-brand-secondary">
                    {route.corridor}
                  </span>
                  <h3 className="text-lg font-bold text-brand-ink mt-0.5">
                    {route.title}
                  </h3>
                </div>
                <span
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-base font-bold border ${route.badgeStyle}`}
                >
                  <StatusIcon
                    type={route.iconType}
                    className={route.iconColor}
                  />
                  {route.status}
                </span>
              </div>

              <div className="text-base text-slate-500 flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-slate-200/70">
                <span>{route.note}</span>
                <span className="font-medium text-slate-600">
                  {route.updated}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/safety-map"
            className="inline-flex items-center gap-2.5 px-8 min-h-[48px] rounded-full border-2 border-brand-primary text-brand-primary hover:bg-brand-primary hover:text-white font-bold text-base transition-all shadow-sm"
          >
            <svg
              className="w-5 h-5"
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
            View all road status
          </Link>
        </div>
      </div>
    </section>
  );
}
