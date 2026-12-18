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

function getLocalPlacePhoto(name = "", category = "") {
  const n = (name || "").toLowerCase();
  const found = PLACE_PHOTO_MAP.find((item) => n.includes(item.match));
  if (found) return found.src;

  const c = (category || "").toLowerCase();
  if (c.includes("lake")) return "/images/places/attabad-lake.jpeg";
  if (c.includes("fort") || c.includes("heritage")) {
    return "/images/places/baltit-fort.jpeg";
  }
  if (c.includes("valley")) return "/images/places/basho-valley.jpeg";
  if (c.includes("glacier")) return "/images/places/hopar-glacier.jpeg";
  if (c.includes("park")) return "/images/places/deosai-park.jpeg";
  if (c.includes("pass")) return "/images/places/khunjerab-pass.jpeg";
  if (c.includes("desert")) return "/images/places/sarfaranga-desert.jpg";
  if (c.includes("peak")) return "/images/places/nanga-parbat.jpg";
  return "/images/places/passu-cones.jpg";
}

function getInitialSrc(place, fallbackSrc) {
  const raw = Array.isArray(place?.photos) ? place.photos.find(Boolean) : "";
  if (!raw) return fallbackSrc;
  if (raw.startsWith("http://") || raw.startsWith("https://")) {
    return raw;
  }
  const normalized = raw.startsWith("/") ? raw : `/${raw}`;
  if (
    normalized.includes("rama-lake.jpg") ||
    normalized.includes("chunda-valley.jpg")
  ) {
    return fallbackSrc;
  }
  return normalized;
}

export default function PlaceCard({ place }) {
  const fallbackSrc = getLocalPlacePhoto(place?.name, place?.category);
  const [imgSrc, setImgSrc] = useState(() => getInitialSrc(place, fallbackSrc));
  const [failedOnce, setFailedOnce] = useState(false);

  useEffect(() => {
    setFailedOnce(false);
    setImgSrc(getInitialSrc(place, fallbackSrc));
  }, [place, fallbackSrc]);

  const id = place?._id || place?.id;

  return (
    <article className="rounded-[20px] bg-white border border-emerald-900/10 overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 flex flex-col group">
      <div className="relative h-64 w-full overflow-hidden bg-emerald-950/5">
        <img
          src={imgSrc}
          alt={place?.name || "Destination photo"}
          onError={() => {
            if (!failedOnce) {
              setFailedOnce(true);
              setImgSrc(fallbackSrc);
            }
          }}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {place?.category && (
          <div className="absolute top-4 left-4">
            <span className="inline-flex items-center gap-1.5 h-9 px-4 rounded-full bg-white/95 backdrop-blur-md text-[#0B2415] text-xs font-semibold shadow-sm border border-emerald-900/10">
              <svg
                className="w-3.5 h-3.5 text-[#15803D]"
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
              <span>{place.category}</span>
            </span>
          </div>
        )}
      </div>

      <div className="p-6 flex flex-col flex-grow justify-between gap-6">
        <div>
          <h2 className="text-xl font-bold text-[#0B2415] mb-2">
            {place?.name}
          </h2>
          <div className="flex items-center gap-1.5 text-sm text-[#3C5446]">
            <svg
              className="w-4 h-4 text-[#15803D] shrink-0"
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
            <span>{place?.area || "Gilgit-Baltistan"}</span>
          </div>
        </div>

        <Link
          href={`/places/${id}`}
          className="w-full h-12 rounded-full bg-[#15803D] hover:bg-[#166534] text-white text-sm font-semibold flex items-center justify-center gap-2 shadow-sm transition-all active:scale-95"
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
              d="M12 6.25v13m0-13C10.83 5.48 9.25 5 7.5 5S4.17 5.48 3 6.25v13C4.17 18.48 5.75 18 7.5 18s3.33.48 4.5 1.25m0-13C13.17 5.48 14.75 5 16.5 5c1.75 0 3.33.48 4.5 1.25v13C19.83 18.48 18.25 18 16.5 18c-1.75 0-3.33.48-4.5 1.25"
            />
          </svg>
          <span>View Guide</span>
        </Link>
      </div>
    </article>
  );
}