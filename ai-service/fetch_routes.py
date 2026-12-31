import json
from pathlib import Path
import httpx

OUT_FILE = Path(__file__).parent / "data" / "road_segments.json"

# Exact start/end (and optional via waypoint) for each segment: (lat, lng)
SEGMENT_WAYPOINTS = {
    "SEG_NARAN_CHILAS":   [(34.9093, 73.6500), (35.1463, 74.0483), (35.4167, 74.1000)],
    "SEG_NARAN_BESHAM":   [(34.9093, 73.6500), (34.3313, 73.1980), (34.9261, 72.8780)],
    "SEG_BESHAM_CHILAS":  [(34.9261, 72.8780), (35.2600, 73.2100), (35.4167, 74.1000)],
    "SEG_CHILAS_JAGLOT":  [(35.4167, 74.1000), (35.6900, 74.6300)],
    "SEG_JAGLOT_GILGIT":  [(35.6900, 74.6300), (35.9208, 74.3089)],
    "SEG_GILGIT_HUNZA":   [(35.9208, 74.3089), (36.3167, 74.6500)],
    "SEG_JAGLOT_SKARDU":  [(35.6900, 74.6300), (35.2971, 75.6333)],
    "SEG_GILGIT_GAHKUCH": [(35.9208, 74.3089), (36.1768, 73.7638)],
}

def fetch_osrm_geometry(points):
    # OSRM expects lng,lat order
    coord_str = ";".join(f"{lng},{lat}" for lat, lng in points)
    url = f"https://router.project-osrm.org/route/v1/driving/{coord_str}?overview=full&geometries=geojson"
    r = httpx.get(url, timeout=20.0)
    r.raise_for_status()
    data = r.json()
    route = data["routes"][0]
    # Convert GeoJSON [lng, lat] -> Leaflet [lat, lng]
    latlngs = [[round(c[1], 5), round(c[0], 5)] for c in route["geometry"]["coordinates"]]
    dist_km = round(route["distance"] / 1000.0, 1)
    return latlngs, dist_km

def main():
    result = {}
    for seg_id, pts in SEGMENT_WAYPOINTS.items():
        print(f"Fetching {seg_id}...")
        try:
            coords, dist_km = fetch_osrm_geometry(pts)
            result[seg_id] = {"coords": coords, "distance_km": dist_km}
            print(f"  OK -> {len(coords)} points, {dist_km} km")
        except Exception as e:
            print(f"  FAILED ({seg_id}): {e}")
    OUT_FILE.parent.mkdir(parents=True, exist_ok=True)
    with open(OUT_FILE, "w", encoding="utf-8") as f:
        json.dump(result, f)
    print(f"\nSaved to {OUT_FILE}")

if __name__ == "__main__":
    main()