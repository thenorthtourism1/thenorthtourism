"""
NORTH-306 | Road Risk Engine | Baseline prototype
Owner: Shehroz Karim

*** SIMULATED DATA ONLY - no real-world accuracy claimed. ***
Road names are real Gilgit-Baltistan routes. All numbers are illustrative
sample values. Weights, limits and thresholds are initial assumptions.
"""
import pandas as pd

WEIGHTS = {"rain_mm": 0.25, "snow_cm": 0.20, "slope_deg": 0.20, "incidents": 0.20, "status": 0.15}
LIMITS = {"rain_mm": 100, "snow_cm": 50, "slope_deg": 45, "incidents": 10}  # value = maximum risk
STATUS = {"open": 0.0, "caution": 0.5, "damaged": 0.8, "blocked": 1.0}
MAX_STATUS_AGE = 24  # hours
BASE = {"open": "Low", "caution": "Moderate", "damaged": "High", "blocked": "Critical"}


def category(score):
    if score < 0.25: return "Low"
    if score < 0.50: return "Moderate"
    if score < 0.75: return "High"
    return "Critical"


def assess(road):
    values = {}
    for f, limit in LIMITS.items():
        if pd.notna(road[f]):
            values[f] = min(max(road[f] / limit, 0), 1)
    if road["status"] in STATUS and road["status_age_h"] <= MAX_STATUS_AGE:
        values["status"] = STATUS[road["status"]]

    available = sum(WEIGHTS[f] for f in values)
    missing = [f for f in WEIGHTS if f not in values]
    note = "missing/outdated: " + ", ".join(missing) if missing else "all data available"
    if available < 0.6:
        return pd.Series({"score": None, "risk": "Unknown", "main_factor": "-", "note": note})

    parts = {f: WEIGHTS[f] * v / available for f, v in values.items()}
    score = round(sum(parts.values()), 2)
    main = max(parts, key=parts.get) if score > 0 else "-"
    return pd.Series({"score": score, "risk": category(score), "main_factor": main, "note": note})


def sample_roads():
    cols = ["segment", "rain_mm", "snow_cm", "slope_deg", "incidents", "status", "status_age_h"]
    return pd.DataFrame([
        ["G01 Gilgit - Karimabad Hunza (KKH)",   0,  2, 10,  1, "open",     2],
        ["G02 Karimabad - Passu (KKH)",          2,  8, 18,  2, "open",     5],
        ["G03 Passu - Sost (KKH)",               0, 25, 22,  3, "caution",  3],
        ["G04 Gilgit - Chilas (KKH)",           30,  0, 30,  8, "damaged",  1],
        ["G05 Chilas - Babusar Top",             0, 48, 38,  5, "caution",  6],
        ["G06 Gilgit - Skardu Road (Jaglot)",   40,  5, 35, 10, "damaged",  2],
        ["G07 Skardu - Shigar",                  5, 10, 12,  1, "open",     4],
        ["G08 Skardu - Khaplu",                 15, 12, 20,  2, "open",    72],
        ["G09 Gakuch - Shandur Pass",         None, 40, 28,  2, "caution",  8],
        ["G10 Sost - Khunjerab Pass",         None, None, 32, None, "open", 48],
    ], columns=cols)


if __name__ == "__main__":
    print("SIMULATED DATA ONLY - no real-world accuracy claimed.\n")
    roads = sample_roads()
    result = pd.concat([roads[["segment", "status"]], roads.apply(assess, axis=1)], axis=1)
    result = result.rename(columns={"status": "last_verified_status"})
    print(result.to_string())
    result["baseline"] = result["last_verified_status"].map(BASE)
    diff = (result["risk"] != result["baseline"]).sum()
    print("\nDifferent from admin-status baseline:", diff, "of", len(result))