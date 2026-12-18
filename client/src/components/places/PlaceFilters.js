'use client';

const AREA_CHIPS = ['All', 'Hunza', 'Skardu', 'Astore', 'Nagar', 'Ghizer'];

export default function PlaceFilters({
  search = '',
  onSearchChange,
  area = 'All',
  onAreaChange,
  category = 'All',
  onCategoryChange,
  categories = [],
}) {
  return (
    <section className="rounded-[20px] bg-white border border-emerald-900/10 p-5 sm:p-6 shadow-sm">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        {/* Search Input */}
        <div className="relative w-full lg:max-w-sm">
          <svg
            className="w-4 h-4 text-[#3C5446] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M21 21l-4.35-4.35m1.85-5.15a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          <input
            type="text"
            value={search}
            onChange={(e) => onSearchChange?.(e.target.value)}
            placeholder="Search places, lakes, valleys..."
            className="w-full h-11 pl-10 pr-4 rounded-full bg-[#F4FBF6] border border-emerald-900/15 text-sm text-[#0B2415] placeholder:text-[#3C5446]/70 focus:outline-none focus:ring-2 focus:ring-[#15803D]/30"
          />
        </div>

        {/* Area Filter Chips */}
        <div className="flex items-center flex-wrap gap-2">
          {AREA_CHIPS.map((chip) => {
            const isActive = area === chip;
            return (
              <button
                key={chip}
                type="button"
                onClick={() => onAreaChange?.(chip)}
                className={`h-10 px-4 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#15803D] text-white shadow-sm'
                    : 'bg-[#F4FBF6] hover:bg-emerald-100/70 text-[#0B2415] border border-emerald-900/10'
                }`}
              >
                {chip}
              </button>
            );
          })}
        </div>

        {/* Category Dropdown */}
        <div className="w-full sm:w-auto lg:min-w-[200px]">
          <select
            value={category}
            onChange={(e) => onCategoryChange?.(e.target.value)}
            aria-label="Filter by category"
            className="w-full h-11 px-4 rounded-full bg-[#F4FBF6] border border-emerald-900/15 text-sm font-semibold text-[#0B2415] focus:outline-none focus:ring-2 focus:ring-[#15803D]/30 cursor-pointer"
          >
            <option value="All">All Categories</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>
      </div>
    </section>
  );
}