// Story: WS-01 | Owner: Nazish | HotelsTeaser component
import Link from "next/link";

const hotels = [
  {
    name: "Karakoram View Inn",
    district: "District: Hunza",
    rating: "4.9 (128)",
    pricePkr: "PKR 14,500",
    priceUsd: "(~$52)",
    verified: true,
    image: "/images/stays/karakoram-inn.jpg",
    alt: "Karakoram View Inn hotel exterior with mountain backdrop",
  },
  {
    name: "Deosai Rest House",
    district: "District: Skardu",
    rating: "4.8 (94)",
    pricePkr: "PKR 18,000",
    priceUsd: "(~$65)",
    verified: true,
    image: "/images/stays/deosai-rest.jpg",
    alt: "Deosai Rest House wooden eco lodge",
  },
  {
    name: "Mountain Guest House",
    district: "District: Gilgit",
    rating: "4.6 (62)",
    pricePkr: "PKR 9,500",
    priceUsd: "(~$34)",
    verified: false,
    image: "/images/stays/mountain-guest.jpg",
    alt: "Mountain Guest House in Gilgit city center",
  },
  {
    name: "Valley Lodge",
    district: "District: Nagar",
    rating: "4.5 (45)",
    pricePkr: "PKR 11,000",
    priceUsd: "(~$40)",
    verified: false,
    image: "/images/stays/valley-lodge.jpg",
    alt: "Valley Lodge serene retreat in Nagar valley",
  },
];

export default function HotelsTeaser() {
  return (
    <section
      className="py-20 bg-white border-t border-emerald-900/5"
      data-purpose="featured-stays"
      id="stays"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-base font-bold text-brand-primary">
              Authentic Hospitality
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-ink tracking-tight mt-1">
              Featured Stays
            </h2>
          </div>
          <p className="text-brand-secondary text-base max-w-md">
            Hotels and guest houses in Gilgit-Baltistan. Verified hotels show a
            badge.
          </p>
        </div>

        {/* 4 Hotel Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {hotels.map((hotel) => (
            <article
              key={hotel.name}
              className="rounded-[20px] bg-[#F4FBF6] border border-emerald-100 overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col"
            >
              <div className="relative h-48 w-full bg-slate-200">
                <img
                  src={hotel.image}
                  alt={hotel.alt}
                  className="w-full h-full object-cover"
                />
                {hotel.verified && (
                  <div className="absolute top-3 right-3 bg-brand-primary text-white text-base font-bold px-3.5 py-1 rounded-full flex items-center gap-1.5 shadow-md">
                    <svg
                      className="w-4 h-4 text-brand-accent"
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
                    Verified
                  </div>
                )}
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-base text-brand-secondary font-medium">
                    <span>{hotel.district}</span>
                    <span className="flex items-center text-amber-700 font-bold">
                      ★ {hotel.rating}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-brand-ink mt-1">
                    {hotel.name}
                  </h3>
                </div>

                <div className="mt-6 pt-3 border-t border-slate-200 flex items-center justify-between gap-2">
                  <div>
                    <span className="text-base text-slate-500 block">
                      Per night
                    </span>
                    <div className="text-base font-extrabold text-brand-ink">
                      {hotel.pricePkr}{" "}
                      <span className="text-base font-normal text-slate-500">
                        {hotel.priceUsd}
                      </span>
                    </div>
                  </div>
                  <Link
                    href="/hotels"
                    className={`min-h-[48px] px-5 rounded-full text-white text-base font-bold inline-flex items-center justify-center transition-colors shrink-0 ${
                      hotel.verified
                        ? "bg-brand-primary hover:bg-brand-primaryDark"
                        : "bg-slate-800 hover:bg-slate-900"
                    }`}
                  >
                    Details
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/hotels"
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
                d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
              />
            </svg>
            View all stays
          </Link>
        </div>
      </div>
    </section>
  );
}
