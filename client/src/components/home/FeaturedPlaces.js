// Story: WS-01 | Owner: Nazish | FeaturedPlaces component
"use client";

import { useState } from "react";
import Link from "next/link";

const placesData = [
  {
    id: "naltar",
    name: "Naltar Valley",
    district: "District Gilgit",
    region: "Gilgit",
    category: "Valleys",
    image: "/images/places/naltar.jpg",
    alt: "Naltar Valley pine forests and lake",
  },
  {
    id: "attabad",
    name: "Attabad Lake",
    district: "District Hunza",
    region: "Gilgit",
    category: "Lakes",
    image: "/images/places/attabad.jpg",
    alt: "Attabad Lake turquoise waters",
  },
  {
    id: "baltit",
    name: "Baltit Fort",
    district: "District Hunza",
    region: "Baltistan",
    category: "Forts & Heritage",
    image: "/images/places/baltit-fort.jpg",
    alt: "Baltit Fort Hunza historic stone building",
  },
  {
    id: "passu",
    name: "Passu Cones",
    district: "District Hunza",
    region: "Baltistan",
    category: "Viewpoints",
    image: "/images/places/passu-cones.jpg",
    alt: "Passu Cones sharp jagged mountain peaks",
  },
  {
    id: "rakaposhi",
    name: "Rakaposhi View",
    district: "District Nagar",
    region: "Diamer",
    category: "Viewpoints",
    image: "/images/places/rakaposhi.jpg",
    alt: "Rakaposhi Peak view with snowy glacier slope",
  },
];

const tabs = ["Gilgit", "Baltistan", "Diamer"];

export default function FeaturedPlaces() {
  const [activeTab, setActiveTab] = useState("Gilgit");

  // Keep all 5 prototype cards visible on the default tab while highlighting matching region cards on switch
  const displayedPlaces =
    activeTab === "Gilgit"
      ? placesData
      : [
          ...placesData.filter((p) => p.region === activeTab),
          ...placesData.filter((p) => p.region !== activeTab),
        ];

  return (
    <section
      className="py-20 px-6 max-w-7xl mx-auto"
      data-purpose="popular-places"
      id="places"
    >
      {/* Section Title & Subtitle */}
      <div className="text-center max-w-3xl mx-auto mb-10">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-100 text-brand-primary text-base font-bold mb-3 border border-emerald-200">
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
              d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
            />
          </svg>
          Popular Tourist Places
        </div>

        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-brand-ink tracking-tight mb-4">
          Discover the Hidden Gems of North
        </h2>
        <p className="text-brand-secondary text-lg">
          From majestic mountain peaks to serene high-altitude lakes, explore
          authentic destinations.
        </p>
      </div>

      {/* Category Filter Tabs */}
      <div
        className="flex flex-wrap justify-center items-center gap-2 mb-12"
        role="tablist"
        aria-label="District filter"
      >
        {tabs.map((tab) => {
          const isActive = activeTab === tab;
          return (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTab(tab)}
              className={`min-h-[48px] px-6 py-2.5 rounded-full text-base transition-all focus:outline-none focus:ring-2 focus:ring-brand-primary ${
                isActive
                  ? "bg-brand-primary text-white font-semibold shadow-md"
                  : "bg-white text-brand-secondary hover:text-brand-ink hover:bg-emerald-50 border border-slate-200 font-medium"
              }`}
            >
              {tab}
            </button>
          );
        })}
      </div>

      {/* 5 Photo Cards Responsive Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
        {displayedPlaces.map((place) => (
          <article
            key={place.id}
            className="group relative rounded-[20px] overflow-hidden bg-white shadow-md hover:shadow-xl transition-all duration-300 flex flex-col border border-emerald-900/5"
          >
            <div className="relative h-64 w-full overflow-hidden">
              <img
                src={place.image}
                alt={place.alt}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <span className="absolute top-3 left-3 bg-[#0B2415]/75 backdrop-blur-md text-emerald-200 text-base font-semibold px-3.5 py-1.5 rounded-full border border-white/20">
                {place.category}
              </span>
            </div>

            <div className="p-5 flex-1 flex flex-col justify-between">
              <div>
                <div className="text-base font-semibold text-brand-secondary">
                  {place.district}
                </div>
                <h3 className="text-lg font-bold text-brand-ink mt-0.5">
                  {place.name}
                </h3>
              </div>

              <Link
                href="/places"
                className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-brand-primary font-semibold text-base min-h-[48px]"
              >
                <span>View Guide</span>
                <div className="w-8 h-8 rounded-full bg-emerald-50 text-brand-primary flex items-center justify-center group-hover:bg-brand-primary group-hover:text-white transition-colors">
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
                      d="M14 5l7 7m0 0l-7 7m7-7H3"
                    />
                  </svg>
                </div>
              </Link>
            </div>
          </article>
        ))}
      </div>

      {/* View All Places Button */}
      <div className="mt-12 text-center">
        <Link
          href="/places"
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
              d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          View all places
        </Link>
      </div>
    </section>
  );
}
