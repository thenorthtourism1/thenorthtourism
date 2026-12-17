"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const PLACE_PHOTO_MAP = [
  { match: "nanga parbat", src: "/images/places/nanga-parbat.jpg" },
  { match: "passu", src: "/images/places/passu-cones.jpg" },
  { match: "minimarg", src: "/images/places/minimarg.jpg" },
  { match: "rama lake", src: "/images/places/rama-lake.webp" },
  { match: "rakaposhi", src: "/images/places/rakaposhi-viewpoint.jpg" },
  { match: "deosai", src: "/images/places/deosai-park.jpeg" },
  { match: "hopar", src: "/images/places/hopar-glacier.jpeg" },
  { match: "chunda", src: "/images/places/chunda-valley.webp" },
  { match: "basho", src: "/images/places/basho-valley.jpeg" },
  { match: "sarfaranga", src: "/images/places/sarfaranga-desert.jpg" },
  { match: "upper kachura", src: "/images/places/upper-kachura.jpeg" },
  { match: "shangrila", src: "/images/places/shangrila-kachura.jpeg" },
  { match: "khunjerab", src: "/images/places/khunjerab-pass.jpeg" },
  { match: "hussaini", src: "/images/places/hussaini-bridge.jpeg" },
  { match: "attabad", src: "/images/places/attabad-lake.jpeg" },
  { match: "altit", src: "/images/places/altit-fort.jpeg" },
  { match: "baltit", src: "/images/places/baltit-fort.jpeg" },
];

// Har place ki extra photos yahan add karein (jab photos mil jayein).
// Key place ke naam ka chhota hissa (small letters mein) hoti hai.
// Example: "nanga parbat": ["/images/places/nanga-parbat-2.jpg"]
const PLACE_EXTRA_PHOTOS = {};

const NEARBY_STAYS = [
  {
    name: "Karakoram View Inn",
    district: "Hunza District",
    price: "PKR 14,500 (~$52)",
    verified: true,
    image:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Mountain Guest House",
    district: "Gilgit District",
    price: "PKR 9,500 (~$34)",
    verified: false,
    image:
      "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Valley Lodge",
    district: "Nagar District",
    price: "PKR 11,000 (~$40)",
    verified: false,
    image:
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=800&q=80",
  },
];

function resolvePrimaryLocalPhoto(title = "", category = "") {
  const nameLower = title.toLowerCase();
  const matched = PLACE_PHOTO_MAP.find((item) => nameLower.includes(item.match));
  if (matched) return matched.src;

  const catLower = category.toLowerCase();
  if (catLower.includes("lake")) return "/images/places/attabad-lake.jpeg";
  if (catLower.includes("fort") || catLower.includes("heritage")) {
    return "/images/places/baltit-fort.jpeg";
  }
  if (catLower.includes("valley")) return "/images/places/basho-valley.jpeg";
  if (catLower.includes("glacier")) return "/images/places/hopar-glacier.jpeg";
  if (catLower.includes("park")) return "/images/places/deosai-park.jpeg";
  if (catLower.includes("pass")) return "/images/places/khunjerab-pass.jpeg";
  if (catLower.includes("desert")) return "/images/places/sarfaranga-desert.jpg";
  if (catLower.includes("peak")) return "/images/places/nanga-parbat.jpg";
  return "/images/places/passu-cones.jpg";
}

function buildGalleryImages(title, primaryPhoto) {
  const nameLower = title.toLowerCase();
  const key = Object.keys(PLACE_EXTRA_PHOTOS).find((k) => nameLower.includes(k));
  const extras = key ? PLACE_EXTRA_PHOTOS[key] : [];
  return [primaryPhoto, ...extras].slice(0, 5);
}

export default function PlaceDetailClient({ id }) {
  const [place, setPlace] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);

  useEffect(() => {
    if (!id) return;

    let isMounted = true;

    async function fetchPlace() {
      setLoading(true);
      setError("");
      setActivePhotoIndex(0);

      try {
        const baseUrl =
          process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
        const res = await fetch(`${baseUrl}/api/places/${id}`);

        if (!res.ok) {
          throw new Error("Could not load place details.");
        }

        const data = await res.json();
        const placeData = data?.data || data?.place || data;

        if (isMounted) {
          setPlace(placeData);
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message || "Something went wrong.");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    fetchPlace();

    return () => {
      isMounted = false;
    };
  }, [id]);

  if (loading) {
    return (
      <div className="mx-auto w-full max-w-7xl px-6 pt-28 pb-16">
        <div className="rounded-[20px] bg-white border border-emerald-900/10 p-10 text-center shadow-sm">
          <p className="text-sm font-medium text-[#3C5446]">
            Loading destination details...
          </p>
        </div>
      </div>
    );
  }

  if (error || !place) {
    return (
      <div className="mx-auto w-full max-w-7xl px-6 pt-28 pb-16">
        <div className="rounded-[20px] bg-white border border-red-200 p-8 text-center shadow-sm space-y-4">
          <p className="text-sm font-semibold text-red-600">
            {error || "This destination was not found."}
          </p>
          <Link
            href="/places"
            className="inline-flex items-center px-5 py-2.5 rounded-full bg-[#15803D] text-white text-sm font-semibold hover:bg-[#166534] transition-colors"
          >
            Back to Places
          </Link>
        </div>
      </div>
    );
  }

  const title = place.name || place.title || "Destination";
  const area =
    place.area ||
    place.district ||
    place.region ||
    place.location ||
    "Gilgit-Baltistan";
  const category = place.category || place.type || "Destination";
  const description =
    place.description ||
    place.summary ||
    "Explore this scenic highland destination in Gilgit-Baltistan with verified local routes and travel guidance.";
  const bestTime =
    place.bestTimeToVisit || place.bestSeason || place.season || "May to October";
  const howToReach =
    place.howToReach || `By road via Karakoram Highway (KKH) towards ${area}`;

  const primaryPhoto = resolvePrimaryLocalPhoto(title, category);
  const gallery = buildGalleryImages(title, primaryPhoto);
  const heroSrc = gallery[activePhotoIndex] || primaryPhoto;

  return (
    <div className="mx-auto w-full max-w-7xl px-6 pt-28 pb-16 flex flex-col space-y-10">
      {/* Breadcrumb & Back to Places */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center flex-wrap gap-2 text-sm text-[#3C5446]"
        >
          <Link
            href="/places"
            className="hover:text-[#15803D] transition-colors inline-flex items-center gap-1.5 font-medium"
          >
            <svg
              className="w-4 h-4 text-[#15803D]"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <circle cx="12" cy="12" r="9" strokeWidth="2" />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M14.8 9.2l-1.9 4.7-4.7 1.9 1.9-4.7 4.7-1.9z"
              />
            </svg>
            <span>Places</span>
          </Link>
          <span className="text-slate-400">/</span>
          <span>{area}</span>
          <span className="text-slate-400">/</span>
          <span aria-current="page" className="text-[#15803D] font-bold">
            {title}
          </span>
        </nav>

        <Link
          href="/places"
          className="inline-flex items-center gap-2 h-11 px-5 rounded-full bg-white hover:bg-emerald-50 text-[#15803D] border border-emerald-900/15 text-sm font-semibold shadow-sm transition-all active:scale-95 self-start sm:self-auto"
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
              strokeWidth="2"
              d="M15 19l-7-7 7-7"
            />
          </svg>
          <span>Back to Places</span>
        </Link>
      </div>

      {/* Header & Photo Gallery */}
      <div>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <div className="flex flex-wrap items-center gap-3 mb-3">
              <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-emerald-100 text-[#15803D] text-xs font-semibold shadow-sm">
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M3 19l6.5-11 4.5 7 3-4.5L21 19H3z"
                  />
                </svg>
                <span>{category}</span>
              </span>
              <span className="text-sm text-[#3C5446] inline-flex items-center gap-1.5 font-medium">
                <svg
                  className="w-4 h-4 text-[#15803D]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M12 21s-6-5.33-6-10a6 6 0 1112 0c0 4.67-6 10-6 10z"
                  />
                  <circle cx="12" cy="11" r="2.2" strokeWidth="2" />
                </svg>
                <span>Gilgit-Baltistan &gt; {area}</span>
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold text-[#0B2415] tracking-tight leading-tight">
              {title}
            </h1>
          </div>

          <div className="hidden lg:inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-emerald-900/10 text-[#3C5446] text-xs font-semibold shadow-sm">
            <svg
              className="w-4 h-4 text-[#15803D]"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
              />
            </svg>
            <span>Verified Destination Profile</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className={`${gallery.length > 1 ? "lg:col-span-8" : "lg:col-span-12"} relative h-[340px] sm:h-[440px] md:h-[500px] rounded-[20px] overflow-hidden shadow-md group`}>
            <img
              src={heroSrc}
              alt={title}
              onError={() => {
                if (heroSrc !== primaryPhoto) {
                  setActivePhotoIndex(0);
                }
              }}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B2415]/80 via-transparent to-transparent pointer-events-none" />
            <div className="absolute bottom-5 left-5 flex items-center gap-2 bg-[#0B2415]/75 backdrop-blur-md text-white px-4 py-2 rounded-full text-xs font-semibold">
              <svg
                className="w-4 h-4 text-[#3DDC6A]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M3 9a2 2 0 012-2h2l2-2h6l2 2h2a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"
                />
                <circle cx="12" cy="13" r="3" strokeWidth="2" />
              </svg>
              <span>
                {title} · {area}
              </span>
            </div>
          </div>

          {gallery.length > 1 && (
          <div className="lg:col-span-4 grid grid-cols-2 lg:grid-cols-1 gap-4">
            {gallery.slice(1, 5).map((src, idx) => {
              const actualIndex = idx + 1;
              const isSelected = activePhotoIndex === actualIndex;
              return (
                <button
                  key={`${src}-${idx}`}
                  type="button"
                  onClick={() => setActivePhotoIndex(actualIndex)}
                  className={`relative h-[160px] sm:h-[200px] lg:h-[113px] rounded-[18px] overflow-hidden shadow-sm group text-left transition-all cursor-pointer ${
                    isSelected ? "ring-2 ring-[#15803D]" : ""
                  }`}
                >
                  <img
                    src={src}
                    alt={`${title} view ${actualIndex}`}
                    onError={(e) => {
                      if (
                        e.currentTarget.src !==
                        window.location.origin + primaryPhoto
                      ) {
                        e.currentTarget.src = primaryPhoto;
                      }
                    }}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-[#0B2415]/20 group-hover:bg-transparent transition-colors" />
                  <div className="absolute bottom-2 left-3 bg-[#0B2415]/75 backdrop-blur-sm text-white px-3 py-1 rounded-full text-[11px] font-medium">
                    Photo {actualIndex + 1}
                  </div>
                </button>
              );
            })}
          </div>
          )}
        </div>
      </div>

      {/* Travel Facts, About & Road Status */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 bg-white rounded-[20px] border border-emerald-900/10 p-6 sm:p-8 shadow-sm flex flex-col gap-7">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex items-start gap-4 p-5 rounded-[18px] bg-[#F4FBF6] border border-emerald-900/10">
              <div className="w-11 h-11 rounded-full bg-emerald-100 text-[#15803D] flex items-center justify-center shrink-0">
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-medium text-[#3C5446]">
                  Best time to visit
                </span>
                <span className="text-base font-bold text-[#0B2415] mt-0.5">
                  {bestTime}
                </span>
              </div>
            </div>

            <div className="flex items-start gap-4 p-5 rounded-[18px] bg-[#F4FBF6] border border-emerald-900/10">
              <div className="w-11 h-11 rounded-full bg-emerald-100 text-[#15803D] flex items-center justify-center shrink-0">
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"
                  />
                </svg>
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-medium text-[#3C5446]">
                  How to reach
                </span>
                <span className="text-base font-bold text-[#0B2415] mt-0.5">
                  {howToReach}
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <h2 className="text-2xl font-bold text-[#0B2415]">
              About the Destination
            </h2>
            <p className="text-base text-[#3C5446] leading-relaxed">
              {description}
            </p>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <Link
              href="/#how-it-works"
              className="inline-flex items-center justify-center gap-2.5 h-12 px-7 rounded-full bg-[#15803D] hover:bg-[#166534] text-white text-sm font-bold shadow-md transition-all active:scale-95"
            >
              <svg
                className="w-4 h-4 text-[#3DDC6A]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
              <span>Plan a Trip here</span>
            </Link>
            <span className="text-xs sm:text-sm text-[#3C5446] text-center sm:text-left">
              Customized travel itinerary coordinated by local North volunteers
            </span>
          </div>
        </div>

        {/* Road Status Card */}
        <div className="lg:col-span-4 bg-white rounded-[20px] border border-emerald-900/10 p-6 sm:p-7 shadow-sm flex flex-col gap-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-[#15803D] font-bold text-lg">
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <span>Road Status</span>
            </div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F4FBF6] text-[#3C5446] text-xs font-semibold">
              <span className="w-2 h-2 rounded-full bg-[#15803D]" />
              <span>Live Monitor</span>
            </span>
          </div>

          <div className="p-4 rounded-[16px] bg-[#F4FBF6] border border-emerald-900/10 flex flex-col gap-3">
            <div>
              <span className="text-xs text-[#3C5446] block">
                Primary Corridor
              </span>
              <span className="text-sm font-bold text-[#0B2415] block mt-0.5">
                Route: KKH towards {area}
              </span>
            </div>
            <div className="flex items-center justify-between pt-1">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-100 text-[#15803D] text-xs font-bold">
                <span className="w-2 h-2 rounded-full bg-[#15803D]" />
                <span>Open</span>
              </span>
              <span className="text-xs text-[#3C5446]">Updated 2h ago</span>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-[#3C5446] leading-relaxed">
            Karakoram Highway approach routes are clear with standard two-way
            alpine traffic flowing smoothly.
          </p>

          <Link
            href="/#road-status"
            className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-full bg-[#F4FBF6] hover:bg-emerald-100/70 text-[#0B2415] border border-emerald-900/15 text-sm font-semibold transition-all"
          >
            <span>View on Hazard Map</span>
          </Link>
        </div>
      </div>

      {/* Nearby Stays */}
      <div className="pt-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-100 text-[#15803D] text-xs font-semibold mb-2">
              <span>Accommodations</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B2415] tracking-tight">
              Nearby Stays
            </h2>
          </div>
          <p className="text-sm text-[#3C5446] max-w-md">
            Carefully selected lodgings positioned along the Karakoram route with
            verified host contacts.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {NEARBY_STAYS.map((stay) => (
            <div
              key={stay.name}
              className="bg-white rounded-[20px] border border-emerald-900/10 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group"
            >
              <div className="relative h-52 w-full overflow-hidden">
                <img
                  src={stay.image}
                  alt={stay.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {stay.verified && (
                  <div className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 backdrop-blur-md text-[#15803D] text-xs font-bold shadow-sm">
                    <span>Verified</span>
                  </div>
                )}
              </div>

              <div className="p-5 flex flex-col flex-grow justify-between gap-5">
                <div>
                  <span className="text-xs text-[#3C5446] block mb-1">
                    {stay.district}
                  </span>
                  <h3 className="text-lg font-bold text-[#0B2415]">
                    {stay.name}
                  </h3>
                </div>

                <div className="pt-3 border-t border-emerald-900/10 flex items-center justify-between">
                  <div>
                    <span className="text-xs text-[#3C5446] block">
                      Per Night
                    </span>
                    <span className="text-sm font-bold text-[#0B2415]">
                      {stay.price}
                    </span>
                  </div>
                  <Link
                    href="/#stays"
                    className="inline-flex items-center justify-center h-10 px-4 rounded-full bg-[#F4FBF6] hover:bg-emerald-100/70 text-[#15803D] border border-emerald-900/15 text-xs font-bold transition-colors"
                  >
                    Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}