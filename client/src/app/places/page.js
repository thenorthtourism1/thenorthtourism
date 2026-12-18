'use client';

import { useEffect, useMemo, useState } from 'react';
import { apiGet } from '@/lib/api';
import PlaceFilters from '@/components/places/PlaceFilters';
import PlaceCard from '@/components/places/PlaceCard';

function getPlaceAreaText(place) {
  return (place?.area || place?.district || place?.region || '').trim();
}

export default function PlacesPage() {
  const [places, setPlaces] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [area, setArea] = useState('All');
  const [category, setCategory] = useState('All');

  useEffect(() => {
    let active = true;

    async function loadPlaces() {
      try {
        setLoading(true);
        setError('');
        const data = await apiGet('/api/places');
        const list = Array.isArray(data)
          ? data
          : data.places || data.data || [];
        if (active) setPlaces(list);
      } catch (err) {
        if (active) setError(err.message || 'Failed to load places');
      } finally {
        if (active) setLoading(false);
      }
    }

    loadPlaces();
    return () => {
      active = false;
    };
  }, []);

  const categories = useMemo(() => {
    const set = new Set();
    places.forEach((p) => {
      if (p?.category) set.add(p.category);
    });
    return Array.from(set);
  }, [places]);

  const filteredPlaces = useMemo(() => {
    const q = search.trim().toLowerCase();
    const selectedAreaLower = (area || 'All').trim().toLowerCase();
    const selectedCatLower = (category || 'All').trim().toLowerCase();

    return places.filter((place) => {
      const placeAreaLower = getPlaceAreaText(place).toLowerCase();
      const placeCatLower = (place?.category || '').trim().toLowerCase();

      const matchesArea =
        selectedAreaLower === 'all' ||
        placeAreaLower === selectedAreaLower ||
        placeAreaLower.includes(selectedAreaLower);

      const matchesCategory =
        selectedCatLower === 'all' ||
        placeCatLower === selectedCatLower ||
        placeCatLower.includes(selectedCatLower);

      const matchesSearch =
        !q ||
        (place?.name && place.name.toLowerCase().includes(q)) ||
        placeAreaLower.includes(q) ||
        placeCatLower.includes(q) ||
        (place?.description && place.description.toLowerCase().includes(q));

      return matchesArea && matchesCategory && matchesSearch;
    });
  }, [places, search, area, category]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F4FBF6] text-[#0B2415]">
      <main className="flex-grow mx-auto w-full max-w-7xl px-6 pt-28 pb-16 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-100 text-[#15803D] text-xs font-semibold mb-3 shadow-sm">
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
                  d="M3 19l6.5-11 4.5 7 3-4.5L21 19H3z"
                />
              </svg>
              <span>Regional Directory</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight text-[#0B2415]">
              Places in Gilgit-Baltistan
            </h1>

            <p className="mt-2 text-base text-[#3C5446]">
              Browse by division, district and category. Showing{' '}
              <span className="font-semibold text-[#0B2415]">
                {filteredPlaces.length}
              </span>{' '}
              of{' '}
              <span className="font-semibold text-[#0B2415]">
                {places.length}
              </span>{' '}
              destinations
            </p>
          </div>
        </div>

        <PlaceFilters
          search={search}
          onSearchChange={setSearch}
          area={area}
          onAreaChange={setArea}
          category={category}
          onCategoryChange={setCategory}
          categories={categories}
        />

        {loading && (
          <p className="text-sm font-medium text-[#3C5446]">
            Loading places...
          </p>
        )}

        {error && (
          <p className="text-sm font-semibold text-red-600">{error}</p>
        )}

        {!loading && !error && filteredPlaces.length === 0 && (
          <div className="rounded-[20px] bg-white border border-emerald-900/10 p-8 text-center space-y-3">
            <p className="text-sm font-medium text-[#3C5446]">
              No places match your current filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearch('');
                setArea('All');
                setCategory('All');
              }}
              className="inline-flex items-center px-4 py-2 rounded-full bg-[#15803D] text-white text-xs font-semibold hover:bg-[#166534] transition-colors"
            >
              Reset Filters
            </button>
          </div>
        )}

        {!loading && !error && filteredPlaces.length > 0 && (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filteredPlaces.map((place) => (
              <PlaceCard
                key={place._id || place.id || place.name}
                place={place}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}