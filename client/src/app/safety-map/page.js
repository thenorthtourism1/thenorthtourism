"use client";

import { useCallback, useEffect, useState } from "react";
import SafetyHazardMap from "@/components/SafetyHazardMap";

const API_BASE =
  process.env.NEXT_PUBLIC_AI_API_URL || "http://localhost:8001";

const NODES = {
  Naran: [34.9093, 73.65],
  Besham: [34.9261, 72.878],
  Chilas: [35.4167, 74.1],
  Jaglot: [35.69, 74.63],
  Gilgit: [35.9208, 74.3089],
  Hunza: [36.3167, 74.65],
  Skardu: [35.2971, 75.6333],
  Gahkuch: [36.1768, 73.7638],
};

const NODE_NAMES = Object.keys(NODES);
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function haversineKm(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function findNearestNode(lat, lng) {
  let best = "Naran";
  let bestDist = Infinity;
  for (const [name, [nLat, nLng]] of Object.entries(NODES)) {
    const d = haversineKm(lat, lng, nLat, nLng);
    if (d < bestDist) {
      bestDist = d;
      best = name;
    }
  }
  return { name: best, approxKm: bestDist };
}

export default function SafetyMapPage() {
  const [segments, setSegments] = useState([]);
  const [month, setMonth] = useState("Dec");
  const [layerMode, setLayerMode] = useState("verified");

  // Search box state for Origin (any city in Pakistan via Nominatim)
  const [originQuery, setOriginQuery] = useState("Naran");
  const [suggestions, setSuggestions] = useState([]);
  const [searching, setSearching] = useState(false);
  const [originPlace, setOriginPlace] = useState({
    label: "Naran",
    lat: 34.9093,
    lng: 73.65,
    isNode: true,
    gateway: "Naran",
  });

  const [destination, setDestination] = useState("Hunza");
  const [penalty, setPenalty] = useState(1.5);
  const [routeData, setRouteData] = useState(null);
  const [approachLeg, setApproachLeg] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Debounced Nominatim autocomplete search
  useEffect(() => {
    const q = originQuery.trim();
    if (q.length < 3 || NODE_NAMES.includes(q) || q === originPlace.label) {
      setSuggestions([]);
      return;
    }
    const timer = setTimeout(async () => {
      setSearching(true);
      try {
        const res = await fetch(
          `https://nominatim.openstreetmap.org/search?format=json&countrycodes=pk&limit=5&q=${encodeURIComponent(q)}`
        );
        if (res.ok) {
          const data = await res.json();
          setSuggestions(data || []);
        }
      } catch {
        setSuggestions([]);
      } finally {
        setSearching(false);
      }
    }, 400);
    return () => clearTimeout(timer);
  }, [originQuery, originPlace.label]);

  const handleSelectSuggestion = (item) => {
    const lat = Number(item.lat);
    const lng = Number(item.lon);
    const shortName = item.display_name.split(",")[0];
    const nearest = findNearestNode(lat, lng);
    setOriginQuery(shortName);
    setOriginPlace({
      label: shortName,
      lat,
      lng,
      isNode: nearest.approxKm < 8,
      gateway: nearest.name,
    });
    setSuggestions([]);
  };

  const fetchSegments = useCallback(async (selectedMonth) => {
    setError("");
    try {
      const res = await fetch(`${API_BASE}/api/risk/segments?month=${selectedMonth}`);
      if (!res.ok) throw new Error("Failed to fetch road segments");
      const data = await res.json();
      setSegments(data.segments || []);
    } catch {
      setError("AI Service (port 8001) se connect nahi ho saka. Check karo ke uvicorn chal raha hai.");
    }
  }, []);

  const compareRoutes = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      // 1. If starting outside GB corridor, fetch standard OSRM approach leg to nearest gateway
      if (!originPlace.isNode) {
        const [gLat, gLng] = NODES[originPlace.gateway];
        const osrmUrl = `https://router.project-osrm.org/route/v1/driving/${originPlace.lng},${originPlace.lat};${gLng},${gLat}?overview=full&geometries=geojson`;
        const oRes = await fetch(osrmUrl);
        if (oRes.ok) {
          const oData = await oRes.json();
          const route = oData.routes?.[0];
          if (route) {
            setApproachLeg({
              fromLabel: originPlace.label,
              gateway: originPlace.gateway,
              distance_km: Number((route.distance / 1000).toFixed(1)),
              coords: route.geometry.coordinates.map(([lng, lat]) => [lat, lng]),
            });
          } else {
            setApproachLeg(null);
          }
        } else {
          setApproachLeg(null);
        }
      } else {
        setApproachLeg(null);
      }

      // 2. Compare routes inside GB corridor via FastAPI
      const res = await fetch(`${API_BASE}/api/route/compare`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          origin: originPlace.gateway,
          destination,
          penalty: Number(penalty),
          month,
        }),
      });
      if (!res.ok) {
        const d = await res.json().catch(() => ({}));
        throw new Error(d.detail || "Route compare failed");
      }
      const data = await res.json();
      setRouteData(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [originPlace, destination, penalty, month]);

  const toggleStatus = async (segmentId, status) => {
    try {
      const res = await fetch(`${API_BASE}/api/demo/toggle-status`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ segment_id: segmentId, status }),
      });
      if (!res.ok) throw new Error("Toggle failed");
      await fetchSegments(month);
      await compareRoutes();
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    fetchSegments(month);
  }, [month, fetchSegments]);

  useEffect(() => {
    compareRoutes();
  }, [compareRoutes]);

  return (
    <main className="mx-auto max-w-7xl px-3 sm:px-6 pb-12 pt-24 sm:pt-28 text-slate-900">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Gilgit-Baltistan Hazard Map &amp; Risk-Aware Routing</h1>
          <p className="text-sm text-slate-600">
            Live Open-Meteo weather + NDMA seasonal hazard CSV ({month}) + Hybrid OSRM &amp; Risk-Aware Dijkstra
          </p>
        </div>
        <div className="flex items-center gap-2 rounded-lg border bg-white p-1 shadow-sm">
          <button
            onClick={() => setLayerMode("verified")}
            className={`rounded-md px-3 py-1.5 text-sm font-medium ${
              layerMode === "verified" ? "bg-slate-900 text-white" : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            Verified Status (Demo Toggle)
          </button>
          <button
            onClick={() => setLayerMode("estimated")}
            className={`rounded-md px-3 py-1.5 text-sm font-medium ${
              layerMode === "estimated" ? "bg-slate-900 text-white" : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            Estimated Risk (0–100)
          </button>
        </div>
      </div>

      {error && (
        <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 lg:gap-5 lg:grid-cols-12 items-start">
        {/* Left Route Planner Panel */}
        <section className="lg:col-span-4 xl:col-span-3 space-y-4 rounded-xl border bg-white p-4 sm:p-5 shadow-sm">
          <h2 className="text-lg font-semibold">Route Planner</h2>

          {/* Origin Search Box (Nominatim Autocomplete) */}
          <div className="relative">
            <label className="mb-1 block text-xs font-medium text-slate-600">
              From (Any city in Pakistan)
            </label>
            <input
              type="text"
              value={originQuery}
              onChange={(e) => setOriginQuery(e.target.value)}
              placeholder="e.g. Lahore, Islamabad, Naran..."
              className="w-full rounded-md border px-3 py-2 text-sm"
            />
            {searching && (
              <div className="mt-1 text-[11px] text-slate-500">Searching locations...</div>
            )}
            {suggestions.length > 0 && (
              <ul className="absolute z-50 mt-1 max-h-48 w-full overflow-y-auto rounded-md border bg-white shadow-lg">
                {suggestions.map((s) => (
                  <li
                    key={s.place_id}
                    onClick={() => handleSelectSuggestion(s)}
                    className="cursor-pointer border-b px-3 py-2 text-xs hover:bg-sky-50"
                  >
                    {s.display_name}
                  </li>
                ))}
              </ul>
            )}
            <div className="mt-1 flex flex-wrap gap-1">
              {["Naran", "Besham", "Gilgit"].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => {
                    const [lat, lng] = NODES[n];
                    setOriginQuery(n);
                    setOriginPlace({ label: n, lat, lng, isNode: true, gateway: n });
                    setSuggestions([]);
                  }}
                  className="rounded bg-slate-100 px-2 py-0.5 text-[11px] text-slate-700 hover:bg-slate-200"
                >
                  {n}
                </button>
              ))}
            </div>
            {!originPlace.isNode && (
              <p className="mt-1 text-[11px] text-slate-500">
                Gateway into GB: <strong>{originPlace.gateway}</strong> (dashed grey line outside GB).
              </p>
            )}
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-slate-600">To (GB Destination)</label>
            <select
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              className="w-full rounded-md border px-2 py-2 text-sm"
            >
              {NODE_NAMES.map((n) => (
                <option key={n} value={n}>{n}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-slate-600">NDMA Seasonal Month</label>
            <select
              value={month}
              onChange={(e) => setMonth(e.target.value)}
              className="w-full rounded-md border px-2 py-2 text-sm"
            >
              {MONTHS.map((m) => (
                <option key={m} value={m}>{m}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1 flex justify-between text-xs font-medium text-slate-600">
              <span>Risk Penalty Weight</span>
              <strong>{penalty}x</strong>
            </label>
            <input
              type="range"
              min="0.5"
              max="3"
              step="0.25"
              value={penalty}
              onChange={(e) => setPenalty(e.target.value)}
              className="w-full"
            />
          </div>

          <button
            onClick={compareRoutes}
            disabled={loading}
            className="w-full rounded-lg bg-sky-600 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-700 disabled:opacity-50"
          >
            {loading ? "Calculating..." : "Compare Routes"}
          </button>

          {/* Demo Toggle for Babusar Pass */}
          <div className="border-t pt-4">
            <div className="mb-2 text-xs font-semibold uppercase text-slate-500">
              Admin Demo Toggle — Babusar Pass (N-15)
            </div>
            <div className="grid grid-cols-3 gap-2">
              {["Green", "Yellow", "Red"].map((st) => (
                <button
                  key={st}
                  onClick={() => toggleStatus("SEG_NARAN_CHILAS", st)}
                  className={`rounded-md border px-2 py-1.5 text-xs font-semibold ${
                    st === "Green"
                      ? "border-green-300 bg-green-50 text-green-800 hover:bg-green-100"
                      : st === "Yellow"
                      ? "border-yellow-300 bg-yellow-50 text-yellow-800 hover:bg-yellow-100"
                      : "border-red-300 bg-red-50 text-red-800 hover:bg-red-100"
                  }`}
                >
                  Set {st}
                </button>
              ))}
            </div>
          </div>

          <p className="text-[11px] text-slate-500">
            Note: Risk scores are <strong>Estimated (Unvalidated)</strong> heuristics applied only inside the GB hazard corridor.
          </p>
        </section>

        {/* Right Map Area */}
        <section className="lg:col-span-8 xl:col-span-9 min-w-0">
          <div className="overflow-hidden rounded-xl border bg-white p-2 shadow-sm">
            <SafetyHazardMap
              segments={segments}
              layerMode={layerMode}
              routeData={routeData}
              approachLeg={approachLeg}
            />
          </div>
          <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
            <span>Click any road line on the map to see live weather &amp; factor breakdown.</span>
            <span>Dashed grey = Outside GB &bull; Dashed black = Shortest &bull; Blue halo = Risk-Aware</span>
          </div>
        </section>
      </div>

      {/* Side-by-Side Route Comparison Cards */}
 {/* Safety Warning Banner (PB-146 / NORTH-416) */}
      {routeData && (routeData.warning || routeData.has_supported_route === false) && (
        <div
          className={`mt-6 rounded-xl border px-5 py-4 text-sm shadow-sm ${
            routeData.has_supported_route === false
              ? "border-red-300 bg-red-50 text-red-900"
              : "border-amber-300 bg-amber-50 text-amber-900"
          }`}
        >
          <p className="font-bold">
            {routeData.has_supported_route === false
              ? "⚠️ No Supported Open Route Available"
              : "⚠️ Safety Notice / Outdated Segment Caution"}
          </p>
          <p className="mt-1">
            {routeData.warning ||
              "All corridors are currently blocked or unverified. Please contact local authorities / check back later."}
          </p>
        </div>
      )}

      {/* Side-by-Side Route Comparison Cards */}
      {routeData && (
        <div className="mt-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
            <span>
              <strong>Compute Time:</strong>{" "}
              {routeData.compute_time_ms !== undefined
                ? `${routeData.compute_time_ms} ms`
                : "N/A"}
            </span>
            <span>
              <strong>Supported Open Route:</strong>{" "}
              {routeData.has_supported_route === false ? (
                <span className="font-semibold text-red-600">No</span>
              ) : (
                <span className="font-semibold text-green-700">Yes</span>
              )}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="rounded-xl border bg-white p-5 shadow-sm">
              <h3 className="text-base font-bold text-slate-800">
                1. Baseline Shortest Route (Dijkstra)
              </h3>
              {routeData.baseline_shortest ? (
                <div className="mt-2 space-y-1 text-sm">
                  {approachLeg && (
                    <p className="text-xs text-slate-500">
                      Approach: {approachLeg.fromLabel} → {approachLeg.gateway} ({approachLeg.distance_km} km, outside GB)
                    </p>
                  )}
                  <p><strong>GB Path:</strong> {routeData.baseline_shortest.path.join(" → ")}</p>
                  <p><strong>GB Distance:</strong> {routeData.baseline_shortest.distance_km} km</p>
                  <p><strong>Highest Segment Risk:</strong> {routeData.baseline_shortest.max_segment_risk} / 100</p>
                  <p><strong>Avg Risk:</strong> {routeData.baseline_shortest.avg_segment_risk} / 100</p>
                </div>
              ) : (
                <p className="mt-2 text-sm text-red-600">No route available.</p>
              )}
            </div>

            <div className="rounded-xl border border-sky-200 bg-sky-50/40 p-5 shadow-sm">
              <h3 className="text-base font-bold text-sky-900">
                2. Primary Risk-Aware Route (Red Excluded)
              </h3>
              {routeData.risk_aware ? (
                <div className="mt-2 space-y-1 text-sm">
                  {approachLeg && (
                    <p className="text-xs text-slate-500">
                      Approach: {approachLeg.fromLabel} → {approachLeg.gateway} ({approachLeg.distance_km} km, outside GB)
                    </p>
                  )}
                  <p><strong>GB Path:</strong> {routeData.risk_aware.path.join(" → ")}</p>
                  <p><strong>GB Distance:</strong> {routeData.risk_aware.distance_km} km</p>
                  <p><strong>Weighted Cost:</strong> {routeData.risk_aware.weighted_cost}</p>
                  <p><strong>Highest Segment Risk:</strong> {routeData.risk_aware.max_segment_risk} / 100</p>
                </div>
              ) : (
                <p className="mt-2 text-sm text-red-600">
                  No safe route available (all paths blocked).
                </p>
              )}
            </div>
          </div>

          {/* Alternative Routes (PB-146 / NORTH-416) */}
          {Array.isArray(routeData.alternatives) && routeData.alternatives.length > 0 && (
            <div>
              <h3 className="mb-3 text-base font-bold text-slate-800">
                Alternative Risk-Aware Routes ({routeData.alternatives.length})
              </h3>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {routeData.alternatives.map((alt, idx) => (
                  <div
                    key={alt.path ? alt.path.join("-") : idx}
                    className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-4 shadow-sm"
                  >
                    <h4 className="text-sm font-bold text-emerald-900">
                      Alternative #{idx + 1}
                    </h4>
                    <div className="mt-2 space-y-1 text-sm">
                      <p><strong>GB Path:</strong> {alt.path?.join(" → ")}</p>
                      <p><strong>GB Distance:</strong> {alt.distance_km} km</p>
                      <p><strong>Weighted Cost:</strong> {alt.weighted_cost}</p>
                      <p><strong>Highest Segment Risk:</strong> {alt.max_segment_risk} / 100</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </main>
  );
}