import csv
import json
import heapq
import time
from datetime import datetime, timezone
from collections import defaultdict
from pathlib import Path
from typing import Optional

import httpx
from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI(title="The North Tourism - Road Risk & Routing API", version="1.0.0")

# Allow Next.js frontend (localhost:3000) to call this API
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

DATA_DIR = Path(__file__).parent / "data"
SEASONAL_CSV = DATA_DIR / "gb_seasonal_road_risk_v2.csv"
GLOF_CSV = DATA_DIR / "gb_glof_hotspots_v2.csv"
ROAD_GEOM_JSON = DATA_DIR / "road_segments.json"
# --- 1. CONFIG: WEIGHTS (SRS FR-RP-01) ---
DEFAULT_WEIGHTS = {
    "weather": 0.35,
    "ndma": 0.25,
    "slope": 0.20,
    "history": 0.10,
    "freshness": 0.10,
}

# --- 2. ROAD GRAPH SEGMENTS (Approx coordinates for Open-Meteo + Leaflet) ---
# Later replace geometry/distances from offline road_segments.json (Overpass)
SEGMENTS = [
    {
        "segment_id": "SEG_NARAN_CHILAS",
        "from": "Naran",
        "to": "Chilas",
        "name": "Naran – Babusar Pass – Chilas (N-15)",
        "distance_km": 115.0,
        "corridor_id": "C03_BABUSAR_N15",
        "verified_status": "Red",  # Demo toggle default (winter closure)
        "slope": 90,
        "history": 75,
        "freshness": 20,
        "coords": [[34.9093, 73.6500], [35.1463, 74.0483], [35.4167, 74.1000]],
    },
    {
        "segment_id": "SEG_NARAN_BESHAM",
        "from": "Naran",
        "to": "Besham",
        "name": "Naran – Mansehra – Besham",
        "distance_km": 210.0,
        "corridor_id": "C07_KP_AJK_APPROACH",
        "verified_status": "Green",
        "slope": 50,
        "history": 40,
        "freshness": 20,
        "coords": [[34.9093, 73.6500], [34.3313, 73.1980], [34.9261, 72.8780]],
    },
    {
        "segment_id": "SEG_BESHAM_CHILAS",
        "from": "Besham",
        "to": "Chilas",
        "name": "Besham – Dassu – Chilas (KKH N-35)",
        "distance_km": 200.0,
        "corridor_id": "C02_KKH_DIAMER",
        "verified_status": "Yellow",
        "slope": 75,
        "history": 65,
        "freshness": 20,
        "coords": [[34.9261, 72.8780], [35.2600, 73.2100], [35.4167, 74.1000]],
    },
    {
        "segment_id": "SEG_CHILAS_JAGLOT",
        "from": "Chilas",
        "to": "Jaglot",
        "name": "Chilas – Raikot – Jaglot (KKH N-35)",
        "distance_km": 90.0,
        "corridor_id": "C02_KKH_DIAMER",
        "verified_status": "Green",
        "slope": 65,
        "history": 55,
        "freshness": 20,
        "coords": [[35.4167, 74.1000], [35.4900, 74.3800], [35.6900, 74.6300]],
    },
    {
        "segment_id": "SEG_JAGLOT_GILGIT",
        "from": "Jaglot",
        "to": "Gilgit",
        "name": "Jaglot – Gilgit (KKH N-35)",
        "distance_km": 45.0,
        "corridor_id": "C01_KKH_GOJAL",
        "verified_status": "Green",
        "slope": 45,
        "history": 40,
        "freshness": 20,
        "coords": [[35.6900, 74.6300], [35.9208, 74.3089]],
    },
    {
        "segment_id": "SEG_GILGIT_HUNZA",
        "from": "Gilgit",
        "to": "Hunza",
        "name": "Gilgit – Aliabad – Karimabad (KKH N-35)",
        "distance_km": 98.0,
        "corridor_id": "C01_KKH_GOJAL",
        "verified_status": "Yellow",
        "slope": 70,
        "history": 60,
        "freshness": 20,
        "coords": [[35.9208, 74.3089], [36.1000, 74.4800], [36.3167, 74.6500]],
    },
    {
        "segment_id": "SEG_JAGLOT_SKARDU",
        "from": "Jaglot",
        "to": "Skardu",
        "name": "Jaglot – Rondu – Skardu (S-1)",
        "distance_km": 165.0,
        "corridor_id": "C04_SKARDU_ASTORE",
        "verified_status": "Green",
        "slope": 60,
        "history": 50,
        "freshness": 20,
        "coords": [[35.6900, 74.6300], [35.6000, 75.1500], [35.2971, 75.6333]],
    },
    {
        "segment_id": "SEG_GILGIT_GAHKUCH",
        "from": "Gilgit",
        "to": "Gahkuch",
        "name": "Gilgit – Gahkuch / Ghizer (N-140)",
        "distance_km": 75.0,
        "corridor_id": "C05_GHIZER_N140",
        "verified_status": "Green",
        "slope": 55,
        "history": 45,
        "freshness": 20,
        "coords": [[35.9208, 74.3089], [36.1768, 73.7638]],
    },
]
if ROAD_GEOM_JSON.exists():
    with open(ROAD_GEOM_JSON, mode="r", encoding="utf-8") as _f:
        _cached = json.load(_f)
    for _seg in SEGMENTS:
        _g = _cached.get(_seg["segment_id"])
        if _g and len(_g.get("coords", [])) >= 2:
            _seg["coords"] = _g["coords"]
            _seg["distance_km"] = _g["distance_km"]
# In-memory demo status override (SRS: clearly labelled "Demo Toggle")
STATUS_OVERRIDES = {}

# 1-hour weather cache (lat, lng) -> (timestamp, weather_dict)
WEATHER_CACHE = {}
CACHE_TTL_SEC = 3600


# --- 3. LOAD NDMA SEASONAL CSV ---
def load_seasonal_risk(month: str = "Dec"):
    risk_map = {}
    if not SEASONAL_CSV.exists():
        return risk_map
    with open(SEASONAL_CSV, mode="r", encoding="utf-8") as f:
        for row in csv.DictReader(f):
            if row.get("month", "").strip().lower() == month.strip().lower():
                raw_score = row.get("risk_score_base", "").strip()
                risk_map[row["corridor_id"].strip()] = {
                    "score_10": float(raw_score) if raw_score else None,
                    "risk_level": row.get("risk_level", "").strip() or "Unknown",
                    "main_hazard": row.get("main_hazard", "").strip() or "No data",
                    "source_pdf": row.get("source_pdf", "").strip(),
                    "report_period": row.get("report_period", "").strip(),
                }
    return risk_map


# --- 4. LIVE OPEN-METEO WEATHER (1h Cache + Freeze-Thaw 0°C Check) ---
async def fetch_weather_score(lat: float, lng: float):
    key = (round(lat, 2), round(lng, 2))
    now = time.time()
    if key in WEATHER_CACHE and (now - WEATHER_CACHE[key][0]) < CACHE_TTL_SEC:
        return WEATHER_CACHE[key][1]

    url = (
        f"https://api.open-meteo.com/v1/forecast"
        f"?latitude={lat}&longitude={lng}"
        f"&hourly=precipitation,snowfall,temperature_2m,windspeed_10m"
        f"&forecast_days=1&timezone=Asia%2FKarachi"
    )
    try:
        async with httpx.AsyncClient(timeout=5.0) as client:
            resp = await client.get(url)
            resp.raise_for_status()
            hourly = resp.json().get("hourly", {})

        precip = sum(x for x in hourly.get("precipitation", [])[:24] if x is not None)
        snow = sum(x for x in hourly.get("snowfall", [])[:24] if x is not None)
        temps = [x for x in hourly.get("temperature_2m", [])[:24] if x is not None]
        max_wind = max((x for x in hourly.get("windspeed_10m", [])[:24] if x is not None), default=0.0)

        freeze_thaw = bool(temps and min(temps) < 0 and max(temps) > 0)

        # Simple transparent heuristic (0..100)
        score = min(100.0, precip * 3.0 + snow * 12.0 + (20.0 if freeze_thaw else 0.0) + max(0.0, max_wind - 25) * 0.8)
        result = {
            "score": round(score, 1),
            "precip_24h_mm": round(precip, 1),
            "snow_24h_cm": round(snow, 1),
            "temp_min_c": round(min(temps), 1) if temps else None,
            "temp_max_c": round(max(temps), 1) if temps else None,
            "max_wind_kmh": round(max_wind, 1),
            "freeze_thaw": freeze_thaw,
            "source": "Open-Meteo (CC BY 4.0)",
        }
        WEATHER_CACHE[key] = (now, result)
        return result
    except Exception:
        # FR-RP-04: Return None so engine re-normalises remaining weights
        return None


# --- 5. WEIGHTED RISK ENGINE (SRS FR-RP-01 to FR-RP-04) ---
def compute_risk(factors: dict):
    available = {k: v for k, v in factors.items() if v is not None}
    if not available:
        return None, "Unknown", [], list(DEFAULT_WEIGHTS.keys())

    missing = [k for k in DEFAULT_WEIGHTS if k not in available]
    total_w = sum(DEFAULT_WEIGHTS[k] for k in available)

    total_score = 0.0
    breakdown = []
    for k, val in available.items():
        norm_w = DEFAULT_WEIGHTS[k] / total_w
        contrib = val * norm_w
        total_score += contrib
        breakdown.append({
            "factor": k,
            "value": round(val, 1),
            "weight": round(norm_w, 3),
            "contribution": round(contrib, 1),
        })

    if total_score < 35:
        band = "Low"
    elif total_score < 60:
        band = "Moderate"
    elif total_score < 80:
        band = "High"
    else:
        band = "Critical"

    return round(total_score, 1), band, breakdown, missing


async def evaluate_all_segments(month: str = "Dec"):
    seasonal = load_seasonal_risk(month)
    enriched = []
    for seg in SEGMENTS:
        mid = seg["coords"][len(seg["coords"]) // 2]
        weather = await fetch_weather_score(mid[0], mid[1])
        ndma_info = seasonal.get(seg["corridor_id"], {})
        ndma_100 = ndma_info["score_10"] * 10 if ndma_info.get("score_10") is not None else None

        score, band, breakdown, missing = compute_risk({
            "weather": weather["score"] if weather else None,
            "ndma": ndma_100,
            "slope": seg["slope"],
            "history": seg["history"],
            "freshness": seg["freshness"],
        })

        v_status = STATUS_OVERRIDES.get(seg["segment_id"], seg["verified_status"])
        enriched.append({
            **seg,
            "verified_status": v_status,
            "status_source": "Demo Toggle" if seg["segment_id"] in STATUS_OVERRIDES else "Simulated Baseline",
            "estimated_risk": score,
            "risk_band": band,
            "risk_label": "Estimated (Unvalidated)",
            "breakdown": breakdown,
            "missing_inputs": missing,
            "ndma": ndma_info or None,
            "weather": weather,
        })
    return enriched


# --- 6. DIJKSTRA ROUTING ---
STALE_HOURS = 6.0  # NORTH-109 / HM-04: records older than 6h => Grey / Needs update


def is_segment_outdated(seg: dict, now_utc: Optional[datetime] = None) -> bool:
    """Returns True if segment has no valid timestamp or is older than 6 hours."""
    raw_ts = seg.get("last_updated")
    if not raw_ts:
        return True
    try:
        dt = datetime.fromisoformat(str(raw_ts).replace("Z", "+00:00"))
        if dt.tzinfo is None:
            dt = dt.replace(tzinfo=timezone.utc)
        now = now_utc or datetime.now(timezone.utc)
        return (now - dt).total_seconds() > STALE_HOURS * 3600
    except (ValueError, TypeError):
        return True


def run_dijkstra(
    segments,
    start: str,
    goal: str,
    risk_aware: bool = False,
    penalty: float = 1.5,
    uncertain_penalty: float = 0.35,
    stale_penalty: float = 0.50,
    now_utc: Optional[datetime] = None,
):
    graph = defaultdict(list)
    for s in segments:
        graph[s["from"]].append((s["to"], s))
        graph[s["to"]].append((s["from"], s))

    pq = [(0.0, 0.0, start, [start], [])]
    visited = {}

    while pq:
        cost, dist_sum, node, path, edge_logs = heapq.heappop(pq)
        if node in visited and visited[node] <= cost:
            continue
        visited[node] = cost

        if node == goal:
            max_risk = max((e["estimated_risk"] or 0 for e in edge_logs), default=0)
            avg_risk = round(
                sum((e["estimated_risk"] or 0) for e in edge_logs) / len(edge_logs), 1
            ) if edge_logs else 0
            return {
                "path": path,
                "distance_km": round(dist_sum, 1),
                "weighted_cost": round(cost, 1),
                "max_segment_risk": max_risk,
                "avg_segment_risk": avg_risk,
                "segments": [
                    {
                        "segment_id": e["segment_id"],
                        "name": e["name"],
                        "distance_km": e["distance_km"],
                        "verified_status": e["verified_status"],
                        "effective_status": e.get("effective_status", e["verified_status"]),
                        "is_outdated": e.get("is_outdated", False),
                        "estimated_risk": e["estimated_risk"],
                        "risk_band": e["risk_band"],
                        "coords": e["coords"],
                    }
                    for e in edge_logs
                ],
            }

        for nxt, seg in graph[node]:
            status = seg.get("verified_status", "Grey")
            outdated = is_segment_outdated(seg, now_utc=now_utc)

            # 1) PB-144: Verified Blocked (Red) edges are NEVER used in risk-aware mode
            if risk_aware and status == "Red":
                continue

            if risk_aware:
                r_norm = (seg["estimated_risk"] / 100.0) if seg.get("estimated_risk") is not None else 0.75
                extra_penalty = 0.0

                # 2) PB-144: Uncertain (Yellow) penalty
                if status == "Yellow":
                    extra_penalty += uncertain_penalty

                # 3) PB-144 + NORTH-109 (HM-04): Grey or >6h outdated penalty
                if status == "Grey" or outdated:
                    extra_penalty += stale_penalty

                step_cost = seg["distance_km"] * (1.0 + penalty * r_norm + extra_penalty)
            else:
                step_cost = seg["distance_km"]

            edge_entry = dict(seg)
            edge_entry["is_outdated"] = outdated
            edge_entry["effective_status"] = "Grey" if (status != "Red" and outdated) else status

            heapq.heappush(
                pq,
                (cost + step_cost, dist_sum + seg["distance_km"], nxt, path + [nxt], edge_logs + [edge_entry]),
            )

    return None
def find_alternative_routes(
    segments: list,
    origin: str,
    destination: str,
    penalty: float = 1.5,
    max_alternatives: int = 2,
):
    """Return up to `max_alternatives` distinct risk-aware routes excluding blocked roads."""
    primary = run_dijkstra(segments, origin, destination, risk_aware=True, penalty=penalty)
    if not primary:
        return None, []

    primary_ids = tuple(e["segment_id"] for e in primary.get("segments", []))
    seen_paths = {primary_ids}
    alternatives = []
    # Keep track of blocked edge sets to discover multiple distinct detours
    queue = [set()]

    while queue and len(alternatives) < max_alternatives:
        blocked_set = queue.pop(0)
        base_segs = [s for s in segments if s["segment_id"] not in blocked_set]
        current = run_dijkstra(base_segs, origin, destination, risk_aware=True, penalty=penalty)
        if not current:
            continue

        for edge in current.get("segments", []):
            new_blocked = blocked_set | {edge["segment_id"]}
            filtered = [s for s in segments if s["segment_id"] not in new_blocked]
            candidate = run_dijkstra(filtered, origin, destination, risk_aware=True, penalty=penalty)
            if not candidate:
                continue
            cand_ids = tuple(e["segment_id"] for e in candidate.get("segments", []))
            if cand_ids and cand_ids not in seen_paths:
                seen_paths.add(cand_ids)
                alternatives.append(candidate)
                queue.append(new_blocked)
                if len(alternatives) >= max_alternatives:
                    break

    alternatives.sort(key=lambda r: r.get("weighted_cost", r.get("distance_km", 0)))
    return primary, alternatives[:max_alternatives]
# --- 7. API ENDPOINTS ---
class RouteRequest(BaseModel):
    origin: str = "Naran"
    destination: str = "Hunza"
    penalty: float = 1.5
    month: str = "Dec"


class ToggleRequest(BaseModel):
    segment_id: str
    status: str  # Green, Yellow, Red, Grey


@app.get("/health")
def health():
    return {"status": "ok", "service": "north-ai-service", "seasonal_csv_found": SEASONAL_CSV.exists()}


@app.get("/api/risk/segments")
async def get_segments(month: str = Query("Dec")):
    segs = await evaluate_all_segments(month)
    return {
        "month": month,
        "attribution": {
            "weather": "Open-Meteo (CC BY 4.0)",
            "map": "OpenStreetMap (ODbL)",
            "hazard": "NDMA Seasonal Reports (DEW-3 / DEW-4 2026)",
        },
        "segments": segs,
    }


@app.post("/api/route/compare")
async def compare_routes(req: RouteRequest):
    t0 = time.perf_counter()
    segs = await evaluate_all_segments(req.month)
    baseline = run_dijkstra(segs, req.origin, req.destination, risk_aware=False)
    risk_aware, alternatives = find_alternative_routes(
        segs, req.origin, req.destination, penalty=req.penalty, max_alternatives=2
    )
    compute_time_ms = round((time.perf_counter() - t0) * 1000, 2)

    if not baseline and not risk_aware:
        raise HTTPException(status_code=404, detail="No route found between selected nodes.")

    # PB-146: Warning when no supported/open risk-aware route exists
    has_supported_route = risk_aware is not None
    warning = None
    if not has_supported_route:
        warning = (
            "No fully supported open route is currently available. "
            "All corridors between the selected nodes are blocked or unverified. "
            "Please check with local authorities before travelling."
        )
    elif any(e.get("is_outdated") for e in risk_aware.get("segments", [])):
        warning = (
            "One or more segments on this route have outdated status (>6h). "
            "Proceed with caution and confirm conditions locally."
        )

    return {
        "origin": req.origin,
        "destination": req.destination,
        "penalty": req.penalty,
        "month": req.month,
        "baseline_shortest": baseline,
        "risk_aware": risk_aware,
        "alternatives": alternatives,
        "has_supported_route": has_supported_route,
        "warning": warning,
        "compute_time_ms": compute_time_ms,
    }


@app.post("/api/demo/toggle-status")
def toggle_status(req: ToggleRequest):
    if req.status not in {"Green", "Yellow", "Red", "Grey"}:
        raise HTTPException(status_code=400, detail="Invalid status.")
    STATUS_OVERRIDES[req.segment_id] = req.status
    return {"segment_id": req.segment_id, "verified_status": req.status, "label": "Demo Toggle"}