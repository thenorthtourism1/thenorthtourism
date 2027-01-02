"use client";

import React, { useEffect, useMemo, useState } from "react";

const GB_DISTRICTS = [
  { name: "Gilgit", lat: 35.9208, lng: 74.308, elevation: "1,500 m" },
  { name: "Skardu", lat: 35.2971, lng: 75.6333, elevation: "2,228 m" },
  { name: "Hunza", lat: 36.3167, lng: 74.65, elevation: "2,438 m" },
  { name: "Nagar", lat: 36.2667, lng: 74.7333, elevation: "2,500 m" },
  { name: "Ghizer (Gahkuch)", lat: 36.1768, lng: 73.7638, elevation: "2,200 m" },
  { name: "Diamer (Chilas)", lat: 35.4206, lng: 74.0967, elevation: "1,265 m" },
  { name: "Astore", lat: 35.3667, lng: 74.85, elevation: "2,600 m" },
  { name: "Ghanche (Khaplu)", lat: 35.1614, lng: 76.3372, elevation: "2,600 m" },
  { name: "Shigar", lat: 35.4272, lng: 75.7364, elevation: "2,300 m" },
  { name: "Kharmang", lat: 35.0933, lng: 76.2167, elevation: "2,600 m" },
  { name: "Gupis-Yasin", lat: 36.225, lng: 73.446, elevation: "2,350 m" },
  { name: "Tangir", lat: 35.5667, lng: 73.4167, elevation: "1,950 m" },
  { name: "Darel", lat: 35.6167, lng: 73.6333, elevation: "2,000 m" },
  { name: "Roundu", lat: 35.55, lng: 75.2167, elevation: "2,100 m" },
];

function getConditionLabel(code) {
  if (code === 0) return { label: "Clear Sky", icon: "☀️" };
  if ([1, 2, 3].includes(code)) return { label: "Partly Cloudy", icon: "⛅" };
  if ([45, 48].includes(code)) return { label: "Fog / Mist", icon: "🌫️" };
  if ([51, 53, 55, 61, 63, 65, 80, 81, 82].includes(code))
    return { label: "Rain", icon: "🌧️" };
  if ([71, 73, 75, 77, 85, 86].includes(code))
    return { label: "Snowfall", icon: "❄️" };
  if ([95, 96, 99].includes(code)) return { label: "Thunderstorm", icon: "⛈️" };
  return { label: "Variable", icon: "🌤️" };
}

function getRiskBadge(current, daily) {
  const minT = daily?.temperature_2m_min?.[0];
  const maxT = daily?.temperature_2m_max?.[0];
  const snow = current?.snowfall || 0;
  const rain = current?.rain || 0;
  const wind = current?.wind_speed_10m || 0;

  if (snow > 1 || wind > 45) {
    return { text: "High Travel Caution", cls: "bg-red-100 text-red-700 border-red-200" };
  }
  if (minT !== undefined && maxT !== undefined && minT <= 0 && maxT > 2) {
    return { text: "Freeze-Thaw Risk", cls: "bg-amber-100 text-amber-800 border-amber-200" };
  }
  if (rain > 2 || snow > 0) {
    return { text: "Moderate Advisory", cls: "bg-yellow-100 text-yellow-800 border-yellow-200" };
  }
  return { text: "Generally Clear", cls: "bg-emerald-100 text-emerald-700 border-emerald-200" };
}

export default function WeatherPage() {
  const [weatherMap, setWeatherMap] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [selectedName, setSelectedName] = useState("Gilgit");
  const [lastUpdated, setLastUpdated] = useState(null);

  const fetchAllWeather = async () => {
    try {
      setLoading(true);
      setError("");

      const lats = GB_DISTRICTS.map((d) => d.lat).join(",");
      const lngs = GB_DISTRICTS.map((d) => d.lng).join(",");

      const url =
        `https://api.open-meteo.com/v1/forecast` +
        `?latitude=${lats}&longitude=${lngs}` +
        `&current=temperature_2m,relative_humidity_2m,rain,snowfall,weather_code,wind_speed_10m` +
        `&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum` +
        `&timezone=Asia%2FKarachi&forecast_days=7`;

      const res = await fetch(url);
      if (!res.ok) throw new Error(`Weather API error (${res.status})`);
      const data = await res.json();
      const list = Array.isArray(data) ? data : [data];

      const map = {};
      GB_DISTRICTS.forEach((d, idx) => {
        if (list[idx]) {
          map[d.name] = list[idx];
        }
      });

      setWeatherMap(map);
      setLastUpdated(new Date());
    } catch (err) {
      setError(err.message || "Failed to load weather data.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllWeather();
  }, []);

  const filteredDistricts = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return GB_DISTRICTS;
    return GB_DISTRICTS.filter((d) => d.name.toLowerCase().includes(q));
  }, [search]);

  const selectedDistrict =
    GB_DISTRICTS.find((d) => d.name === selectedName) || GB_DISTRICTS[0];
  const selectedData = weatherMap[selectedDistrict.name];

  return (
    <main className="min-h-screen bg-slate-50 pt-24 pb-16 px-4 md:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="inline-block text-xs font-semibold uppercase tracking-wider text-emerald-700 bg-emerald-100 px-3 py-1 rounded-full mb-2">
              Live Open-Meteo Hub
            </span>
            <h1 className="text-3xl md:text-4xl font-bold text-slate-900">
              Gilgit-Baltistan Weather (14 Districts)
            </h1>
            <p className="text-slate-600 mt-1">
              Check live conditions, freeze-thaw alerts, and 7-day forecasts before planning your route.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {lastUpdated && (
              <span className="text-xs text-slate-500 bg-white border border-slate-200 px-3 py-2 rounded-lg">
                Last updated: {lastUpdated.toLocaleTimeString()}
              </span>
            )}
            <button
              onClick={fetchAllWeather}
              className="px-4 py-2 text-sm font-medium bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg transition cursor-pointer"
            >
              Refresh Data
            </button>
          </div>
        </div>

        {/* Search & Destination Picker */}
        <div className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between shadow-sm">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search district (e.g., Hunza, Astore, Skardu)..."
            className="w-full sm:w-80 px-4 py-2.5 text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />

          <div className="flex items-center gap-2">
            <label className="text-sm text-slate-600 font-medium whitespace-nowrap">
              7-Day Forecast:
            </label>
            <select
              value={selectedName}
              onChange={(e) => setSelectedName(e.target.value)}
              className="px-3 py-2.5 text-sm border border-slate-300 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              {GB_DISTRICTS.map((d) => (
                <option key={d.name} value={d.name}>
                  {d.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm">
            {error}
          </div>
        )}

        {/* Selected District 7-Day Outlook */}
        {!loading && selectedData && (
          <section className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  {selectedDistrict.name} — 7-Day Forecast
                </h2>
                <p className="text-xs text-slate-500">
                  Elevation: {selectedDistrict.elevation} • Coordinates: {selectedDistrict.lat}, {selectedDistrict.lng}
                </p>
              </div>
              <div className="text-3xl font-bold text-slate-900">
                {Math.round(selectedData.current.temperature_2m)}°C{" "}
                <span className="text-base font-medium text-slate-500">
                  {getConditionLabel(selectedData.current.weather_code).label}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-3">
              {selectedData.daily.time.map((dateStr, idx) => {
                const cond = getConditionLabel(selectedData.daily.weather_code[idx]);
                const maxT = Math.round(selectedData.daily.temperature_2m_max[idx]);
                const minT = Math.round(selectedData.daily.temperature_2m_min[idx]);
                const precip = selectedData.daily.precipitation_sum[idx];
                const dayName = new Date(dateStr).toLocaleDateString("en-US", {
                  weekday: "short",
                  day: "numeric",
                });

                return (
                  <div
                    key={dateStr}
                    className="bg-slate-50 border border-slate-200 rounded-xl p-3 text-center"
                  >
                    <div className="text-xs font-semibold text-slate-700">{dayName}</div>
                    <div className="text-2xl my-1">{cond.icon}</div>
                    <div className="text-sm font-bold text-slate-900">
                      {maxT}° <span className="text-slate-400 font-normal">/ {minT}°</span>
                    </div>
                    <div className="text-[11px] text-slate-500 mt-1">
                      {precip > 0 ? `${precip} mm` : "Dry"}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* All 14 Districts Grid */}
        <section>
          <h2 className="text-lg font-bold text-slate-900 mb-4">
            All Districts ({filteredDistricts.length})
          </h2>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {Array.from({ length: 8 }).map((_, i) => (
                <div
                  key={i}
                  className="h-44 bg-slate-200/70 animate-pulse rounded-2xl"
                />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {filteredDistricts.map((d) => {
                const w = weatherMap[d.name];
                if (!w) return null;
                const cond = getConditionLabel(w.current.weather_code);
                const badge = getRiskBadge(w.current, w.daily);
                const isSelected = d.name === selectedName;

                return (
                  <button
                    key={d.name}
                    onClick={() => setSelectedName(d.name)}
                    className={`text-left bg-white rounded-2xl p-5 border transition shadow-sm hover:shadow-md cursor-pointer ${
                      isSelected
                        ? "border-emerald-500 ring-2 ring-emerald-200"
                        : "border-slate-200"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-bold text-slate-900">{d.name}</h3>
                        <p className="text-xs text-slate-500">{d.elevation}</p>
                      </div>
                      <span className="text-2xl">{cond.icon}</span>
                    </div>

                    <div className="mt-3 flex items-baseline gap-2">
                      <span className="text-3xl font-bold text-slate-900">
                        {Math.round(w.current.temperature_2m)}°C
                      </span>
                      <span className="text-xs text-slate-500">{cond.label}</span>
                    </div>

                    <div className="mt-3 grid grid-cols-3 gap-2 text-xs text-slate-600 bg-slate-50 rounded-lg p-2">
                      <div>
                        <div className="text-[10px] text-slate-400">Wind</div>
                        <div className="font-semibold">{w.current.wind_speed_10m} km/h</div>
                      </div>
                      <div>
                        <div className="text-[10px] text-slate-400">Rain</div>
                        <div className="font-semibold">{w.current.rain} mm</div>
                      </div>
                      <div>
                        <div className="text-[10px] text-slate-400">Snow</div>
                        <div className="font-semibold">{w.current.snowfall} cm</div>
                      </div>
                    </div>

                    <div className="mt-3">
                      <span
                        className={`inline-block text-[11px] font-medium px-2.5 py-0.5 rounded-full border ${badge.cls}`}
                      >
                        {badge.text}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </section>

        <p className="text-xs text-slate-400 text-center">
          Data provided by Open-Meteo API • Cached per page load • Always verify local road conditions before mountain travel.
        </p>
      </div>
    </main>
  );
}