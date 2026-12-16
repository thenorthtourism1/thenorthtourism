// Story: AM-02 | Owner: Nazish | Shows tools for the logged-in role
"use client";

import Link from "next/link";
import RoleGuard from "@/components/auth/RoleGuard";
import { useAuth } from "@/context/AuthContext";
import { ROLE_LABELS } from "@/lib/auth";

const ROLE_CONFIG = {
  tourist: {
    badge: "Tourist Workspace",
    headline: "Plan your highland journey safely",
    subtitle:
      "Check live mountain pass conditions, explore verified stays, and connect with trusted local volunteers.",
    tools: [
      {
        title: "Live Hazard & Road Map",
        description:
          "View real-time landslide alerts, Karakoram Highway status, and pass openings before you depart.",
        href: "/safety-map",
        actionLabel: "Open Hazard Map",
      },
      {
        title: "Verified Highland Stays",
        description:
          "Browse vetted hotels, guesthouses, and eco-lodges across Hunza, Skardu, and Gilgit.",
        href: "/hotels",
        actionLabel: "Browse Stays",
      },
      {
        title: "Explore Destinations",
        description:
          "Discover curated valleys, lakes, and seasonal travel advisories across Gilgit-Baltistan.",
        href: "/places",
        actionLabel: "Explore Places",
      },
      {
        title: "Smart Trip Planner",
        description:
          "Build a weather-aware itinerary tailored to your route, altitude, and travel dates.",
        href: "/#how-it-works",
        actionLabel: "Plan a Trip",
      },
    ],
  },
  volunteer: {
    badge: "Volunteer Responder Portal",
    headline: "Support travelers on the ground",
    subtitle:
      "Monitor active highland routes, submit field road updates, and assist tourists in your region.",
    tools: [
      {
        title: "Field Hazard & Road Map",
        description:
          "Inspect active road blockages and verify route conditions across Gilgit-Baltistan.",
        href: "/safety-map",
        actionLabel: "Inspect Road Map",
      },
      {
        title: "Community Volunteer Network",
        description:
          "Review responder guidelines and coordinate regional traveler assistance.",
        href: "/#volunteer",
        actionLabel: "View Network",
      },
      {
        title: "Regional Weather Hub",
        description:
          "Track mountain pass forecasts and sudden weather alerts for your assigned valley.",
        href: "/#weather",
        actionLabel: "Check Weather",
      },
    ],
  },
  hotel_partner: {
    badge: "Hotel Partner Console",
    headline: "Manage your verified property",
    subtitle:
      "Keep your property listing accurate, review guest inquiries, and showcase verified alpine hospitality.",
    tools: [
      {
        title: "Property Listings & Visibility",
        description:
          "Preview how your verified stay appears to travelers searching Gilgit-Baltistan accommodations.",
        href: "/hotels",
        actionLabel: "View Stays Directory",
      },
      {
        title: "Regional Route Advisories",
        description:
          "Monitor highway closures and pass weather affecting incoming guest arrivals.",
        href: "/safety-map",
        actionLabel: "Check Guest Routes",
      },
      {
        title: "Destination Guides",
        description:
          "Share nearby attractions and local travel tips with guests staying at your property.",
        href: "/places",
        actionLabel: "View Nearby Places",
      },
    ],
  },
  admin: {
    badge: "System Administrator Console",
    headline: "Platform governance & safety dispatch",
    subtitle:
      "Oversee verified hotel onboarding, volunteer coordination, and platform-wide road safety alerts.",
    tools: [
      {
        title: "Hazard & Safety Dispatch Map",
        description:
          "Audit live road status alerts and emergency routing across all northern districts.",
        href: "/safety-map",
        actionLabel: "Open Safety Dispatch",
      },
      {
        title: "Verified Stays Directory",
        description:
          "Review listed partner hotels and audit verification status across the platform.",
        href: "/hotels",
        actionLabel: "Audit Hotels",
      },
      {
        title: "Destinations & Content Catalog",
        description:
          "Inspect published places, seasonal advisories, and regional travel guides.",
        href: "/places",
        actionLabel: "Manage Places",
      },
      {
        title: "Volunteer Onboarding Overview",
        description:
          "Review community responder coverage and regional volunteer readiness.",
        href: "/#volunteer",
        actionLabel: "View Volunteers",
      },
    ],
  },
};

function DashboardContent() {
  const { user, role, logout } = useAuth();
  const activeRole = ROLE_CONFIG[role] ? role : "tourist";
  const config = ROLE_CONFIG[activeRole];
  const roleLabel = ROLE_LABELS[activeRole] || "Member";

  return (
    <main className="w-full min-h-screen pt-28 pb-16 px-4 sm:px-6 lg:px-8 bg-[#F4FBF6]">
      <div className="max-w-[1280px] mx-auto flex flex-col gap-8">
        {/* Header Banner */}
        <section className="rounded-[24px] bg-[#0B2415] text-white p-6 sm:p-10 shadow-xl flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="flex flex-col gap-2.5 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 w-fit">
              <span className="w-2 h-2 rounded-full bg-[#3DDC6A]" />
              <span className="text-xs sm:text-sm font-semibold text-[#d3ffd5]">
                {config.badge}
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-bold tracking-tight">
              Welcome back, {user?.name || "Traveler"}
            </h1>
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
              {config.subtitle}
            </p>
          </div>

          {/* Account Summary & Logout */}
          <div className="flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end justify-between gap-3 bg-white/10 border border-white/15 rounded-2xl p-4 sm:p-5 shrink-0">
            <div className="flex flex-col lg:items-end">
              <span className="text-xs uppercase tracking-wider text-[#79db8d] font-semibold">
                Signed in as {roleLabel}
              </span>
              <span className="text-sm font-medium text-white mt-0.5">
                {user?.email}
              </span>
            </div>

            <button
              type="button"
              onClick={() => logout("/login")}
              className="px-5 h-11 rounded-full bg-red-500/20 hover:bg-red-500/30 border border-red-400/40 text-red-100 hover:text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer"
            >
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
                  d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                />
              </svg>
              <span>Logout</span>
            </button>
          </div>
        </section>

        {/* Role-Specific Tools Grid */}
        <section className="flex flex-col gap-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-[#0B2415]">
                {config.headline}
              </h2>
              <p className="text-sm text-[#3C5446]">
                Showing tools and modules authorized for your{" "}
                <span className="font-semibold text-[#15803D]">
                  {roleLabel}
                </span>{" "}
                role.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {config.tools.map((tool) => (
              <article
                key={tool.title}
                className="rounded-[20px] bg-white border border-emerald-100 p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between gap-5"
              >
                <div className="flex flex-col gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#15803D]">
                    {roleLabel} Tool
                  </span>
                  <h3 className="text-lg sm:text-xl font-bold text-[#0B2415]">
                    {tool.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#3C5446] leading-relaxed">
                    {tool.description}
                  </p>
                </div>

                <div>
                  <Link
                    href={tool.href}
                    className="inline-flex items-center gap-2 px-5 h-11 rounded-full bg-[#15803D] hover:bg-[#126b33] text-white text-sm font-semibold transition-colors"
                  >
                    <span>{tool.actionLabel}</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}

export default function DashboardPage() {
  return (
    <RoleGuard
      allowedRoles={["tourist", "volunteer", "hotel_partner", "admin"]}
    >
      <DashboardContent />
    </RoleGuard>
  );
}
