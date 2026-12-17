// Story: HT-01 | Owner: Nazish | Hotels list with location and price filters (aligned with Hotel API schema)
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AREAS, STAY_TYPES, DUMMY_HOTELS } from "@/data/hotels";

export default function HotelsPage() {
  const [area, setArea] = useState("all");
  const [priceRange, setPriceRange] = useState("any");
  const [sortBy, setSortBy] = useState("recommended");
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [selectedType, setSelectedType] = useState("All");
  const [selectedHotel, setSelectedHotel] = useState(null);

  const verifiedCount = useMemo(
    () => DUMMY_HOTELS.filter((h) => h.verified).length,
    [],
  );

  const filteredHotels = useMemo(() => {
    let list = DUMMY_HOTELS.filter((hotel) => {
      const minPrice = hotel.priceRange?.min ?? 0;

      if (area !== "all" && hotel.area.toLowerCase() !== area.toLowerCase()) {
        return false;
      }

      if (priceRange === "under-10k" && minPrice >= 10000) {
        return false;
      }
      if (priceRange === "10k-20k" && (minPrice < 10000 || minPrice > 20000)) {
        return false;
      }
      if (priceRange === "20k-plus" && minPrice <= 20000) {
        return false;
      }

      if (verifiedOnly && !hotel.verified) {
        return false;
      }

      if (selectedType !== "All" && hotel.type !== selectedType) {
        return false;
      }

      return true;
    });

    if (sortBy === "asc") {
      list = [...list].sort(
        (a, b) => (a.priceRange?.min ?? 0) - (b.priceRange?.min ?? 0),
      );
    } else if (sortBy === "desc") {
      list = [...list].sort(
        (a, b) => (b.priceRange?.min ?? 0) - (a.priceRange?.min ?? 0),
      );
    } else if (sortBy === "rating") {
      list = [...list].sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0));
    }

    return list;
  }, [area, priceRange, sortBy, verifiedOnly, selectedType]);

  const resetFilters = () => {
    setArea("all");
    setPriceRange("any");
    setSortBy("recommended");
    setVerifiedOnly(false);
    setSelectedType("All");
  };

  return (
    <main className="w-full min-h-screen pt-28 pb-20 bg-[#e9ffec] text-[#072011]">
      {/* Breadcrumb & Header */}
      <section className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 pb-6">
        <div className="flex flex-wrap items-center gap-2 text-sm text-[#3f493f] mb-4">
          <Link
            href="/"
            className="text-[#00652c] font-semibold hover:underline"
          >
            Northern Portal
          </Link>
          <span>/</span>
          <span>Stays Directory</span>
          <span>/</span>
          <span className="text-[#072011] font-semibold">Gilgit-Baltistan</span>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#d2f0d7] text-[#00652c] text-xs font-semibold tracking-wide mb-3">
              <span>CURATED MOUNTAIN RETREATS &amp; GUEST HOMES</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#072011]">
              Stays in Gilgit-Baltistan
            </h1>
            <p className="mt-3 text-base sm:text-lg text-[#3f493f] max-w-2xl">
              Hotels and guest houses. Verified hotels show a badge and accept
              booking requests.
            </p>
          </div>

          <div className="flex items-center gap-4 bg-[#ddfbe2] p-3.5 rounded-2xl border border-[#ccead2] self-start lg:self-auto">
            <div className="flex items-center gap-3 px-2">
              <span className="w-3 h-3 rounded-full bg-[#15803d]" />
              <div className="flex flex-col">
                <span className="text-lg font-bold leading-none">100%</span>
                <span className="text-xs text-[#3f493f] mt-1">
                  Inspected Safety
                </span>
              </div>
            </div>
            <div className="w-px h-9 bg-[#becabc]" />
            <div className="flex flex-col px-2">
              <span className="text-lg font-bold leading-none text-[#00652c]">
                {verifiedCount} Verified
              </span>
              <span className="text-xs text-[#3f493f] mt-1">
                Direct Booking
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Console */}
      <section className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 mb-10">
        <div className="bg-white/95 backdrop-blur-md rounded-2xl p-5 sm:p-6 shadow-[0_10px_30px_rgba(0,101,44,0.06)] border border-[#ccead2] flex flex-col gap-5">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Area / District */}
            <div>
              <label
                htmlFor="area-select"
                className="block text-sm font-semibold text-[#3f493f] mb-1.5"
              >
                District / Area
              </label>
              <select
                id="area-select"
                value={area}
                onChange={(e) => setArea(e.target.value)}
                className="w-full h-12 bg-[#ddfbe2] text-[#072011] rounded-full px-4 border border-[#ccead2] focus:outline-none focus:ring-2 focus:ring-[#15803d] cursor-pointer"
              >
                <option value="all">All Districts</option>
                {AREAS.map((a) => (
                  <option key={a} value={a.toLowerCase()}>
                    {a}
                  </option>
                ))}
              </select>
            </div>

            {/* Price Range */}
            <div>
              <label
                htmlFor="price-select"
                className="block text-sm font-semibold text-[#3f493f] mb-1.5"
              >
                Price range
              </label>
              <select
                id="price-select"
                value={priceRange}
                onChange={(e) => setPriceRange(e.target.value)}
                className="w-full h-12 bg-[#ddfbe2] text-[#072011] rounded-full px-4 border border-[#ccead2] focus:outline-none focus:ring-2 focus:ring-[#15803d] cursor-pointer"
              >
                <option value="any">Any Price</option>
                <option value="under-10k">Under PKR 10,000</option>
                <option value="10k-20k">PKR 10,000 - 20,000</option>
                <option value="20k-plus">PKR 20,000+</option>
              </select>
            </div>

            {/* Sort */}
            <div>
              <label
                htmlFor="sort-select"
                className="block text-sm font-semibold text-[#3f493f] mb-1.5"
              >
                Sort
              </label>
              <select
                id="sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full h-12 bg-[#ddfbe2] text-[#072011] rounded-full px-4 border border-[#ccead2] focus:outline-none focus:ring-2 focus:ring-[#15803d] cursor-pointer"
              >
                <option value="recommended">Recommended</option>
                <option value="asc">Price: Low to High</option>
                <option value="desc">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>

            {/* Verified Toggle */}
            <div>
              <span className="block text-sm font-semibold text-[#3f493f] mb-1.5">
                Verification Status
              </span>
              <label className="h-12 bg-[#ddfbe2] border border-[#ccead2] rounded-full px-4 flex items-center justify-between cursor-pointer hover:bg-[#d2f0d7] transition-colors">
                <span className="text-sm font-medium text-[#072011] select-none">
                  Verified only
                </span>
                <input
                  type="checkbox"
                  checked={verifiedOnly}
                  onChange={(e) => setVerifiedOnly(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="relative w-11 h-6 bg-[#becabc] rounded-full peer peer-checked:bg-[#15803d] after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-5" />
              </label>
            </div>
          </div>

          {/* Type Chips + Counter */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-3 border-t border-[#ccead2]">
            <div className="flex items-center flex-wrap gap-2">
              <span className="text-sm font-semibold text-[#3f493f] mr-1">
                Type:
              </span>
              {STAY_TYPES.map((type) => {
                const active = selectedType === type;
                return (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setSelectedType(type)}
                    className={`h-10 px-4 rounded-full text-sm font-semibold transition-all cursor-pointer ${
                      active
                        ? "bg-[#15803d] text-white shadow-sm"
                        : "bg-[#f4fbf6] text-[#072011] border border-[#ccead2] hover:bg-[#d2f0d7]"
                    }`}
                  >
                    {type}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2 text-sm text-[#072011]">
              <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#15803d]" />
              <span className="font-bold">
                Showing {filteredHotels.length}{" "}
                {filteredHotels.length === 1 ? "stay" : "stays"}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Hotels Grid */}
      <section className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12">
        {filteredHotels.length === 0 ? (
          <div className="bg-white rounded-2xl border border-[#ccead2] p-12 text-center flex flex-col items-center gap-4">
            <h2 className="text-xl font-bold text-[#072011]">
              No stays match your filters
            </h2>
            <p className="text-sm text-[#3f493f]">
              Try changing the district, price range, or type filter to see more
              options.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="h-11 px-6 rounded-full bg-[#15803d] hover:bg-[#00652c] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredHotels.map((hotel) => (
              <article
                key={hotel._id}
                className="bg-white rounded-[20px] overflow-hidden border border-[#ccead2] shadow-[0_8px_24px_rgba(0,101,44,0.06)] flex flex-col hover:-translate-y-1 transition-all duration-300"
              >
                {/* Photo */}
                <div className="relative w-full h-56 overflow-hidden bg-[#0B2415]">
                  <img
                    src={hotel.photos?.[0] || "/images/hero/karakoram-hero.jpg"}
                    alt={`${hotel.name} in ${hotel.area}`}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3.5 left-3.5">
                    {hotel.verified ? (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 text-[#00652c] text-xs font-bold shadow">
                        <span className="w-2 h-2 rounded-full bg-[#15803d]" />
                        Verified
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#ccead2]/95 text-[#3f493f] text-xs font-semibold shadow">
                        Info only
                      </span>
                    )}
                  </div>
                  <div className="absolute top-3.5 right-3.5">
                    <span className="px-3 py-1 rounded-full bg-[#1d3625]/85 text-[#dbf8e0] text-xs font-medium">
                      {hotel.type}
                    </span>
                  </div>
                </div>

                {/* Body */}
                <div className="p-5 flex flex-col flex-1 justify-between gap-4">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-sm mb-2">
                      <span className="font-medium text-[#00652c]">
                        {hotel.area}
                      </span>
                      <span className="font-semibold text-[#072011]">
                        ★ {hotel.rating?.toFixed(1)}{" "}
                        <span className="font-normal text-[#3f493f]">
                          ({hotel.reviews})
                        </span>
                      </span>
                    </div>
                    <h2 className="text-xl font-bold text-[#072011]">
                      {hotel.name}
                    </h2>
                    <p className="text-sm text-[#3f493f] mt-1.5 leading-relaxed">
                      {hotel.description}
                    </p>
                  </div>

                  <div className="pt-4 mt-2 border-t border-[#ddfbe2] flex items-center justify-between gap-3">
                    <div className="flex flex-col">
                      <span className="text-xs text-[#3f493f]">
                        Starting rate
                      </span>
                      <span className="text-lg font-bold text-[#072011]">
                        {hotel.priceRange?.currency || "PKR"}{" "}
                        {(hotel.priceRange?.min ?? 0).toLocaleString()}{" "}
                        <span className="text-xs font-normal text-[#3f493f]">
                          / night
                        </span>
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedHotel(hotel)}
                      className={`h-11 px-4 rounded-full text-sm font-semibold transition-all cursor-pointer ${
                        hotel.verified
                          ? "bg-[#15803d] hover:bg-[#00652c] text-white"
                          : "bg-[#ccead2] hover:bg-[#b8e2c1] text-[#072011]"
                      }`}
                    >
                      {hotel.verified ? "Request Booking" : "View Info"}
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Details / Booking Modal */}
      {selectedHotel && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedHotel(null)}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl border border-[#ccead2] flex flex-col gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-xs font-semibold text-[#00652c] uppercase tracking-wider">
                  {selectedHotel.area} · {selectedHotel.type}
                </span>
                <h3 className="text-2xl font-bold text-[#072011] mt-1">
                  {selectedHotel.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedHotel(null)}
                className="text-sm font-semibold text-[#3f493f] hover:text-[#072011] px-2 py-1 cursor-pointer"
              >
                Close
              </button>
            </div>

            <p className="text-sm text-[#3f493f] leading-relaxed">
              {selectedHotel.description}
            </p>

            {selectedHotel.facilities?.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {selectedHotel.facilities.map((facility) => (
                  <span
                    key={facility}
                    className="px-3 py-1 rounded-full bg-[#e9ffec] border border-[#ccead2] text-xs font-medium text-[#00652c]"
                  >
                    {facility}
                  </span>
                ))}
              </div>
            )}

            <div className="rounded-xl bg-[#e9ffec] p-4 border border-[#ccead2] flex items-center justify-between">
              <span className="text-sm text-[#3f493f]">Price range</span>
              <span className="text-lg font-bold text-[#072011]">
                {selectedHotel.priceRange?.currency || "PKR"}{" "}
                {(selectedHotel.priceRange?.min ?? 0).toLocaleString()} –{" "}
                {(selectedHotel.priceRange?.max ?? 0).toLocaleString()}
              </span>
            </div>

            {selectedHotel.contact?.phone && (
              <div className="text-xs text-[#3f493f] space-y-0.5">
                <p>
                  <strong>Phone:</strong> {selectedHotel.contact.phone}
                </p>
                {selectedHotel.contact.email && (
                  <p>
                    <strong>Email:</strong> {selectedHotel.contact.email}
                  </p>
                )}
              </div>
            )}

            <p className="text-xs text-[#3f493f]">
              {selectedHotel.verified
                ? "Verified stay — live booking requests will connect to the backend booking API in the next sprint."
                : "Info-only listing — direct booking is available only for Verified hotels."}
            </p>
          </div>
        </div>
      )}
    </main>
  );
}
