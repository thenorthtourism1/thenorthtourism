"""
SIMULATED DATA ONLY - No real-world accuracy claimed.
Baseline incident classifier & PB-120 labelling guideline for NORTH-307 / NORTH-353.
"""

from dataclasses import dataclass
from typing import Dict, List, Tuple


INCIDENT_CATEGORIES: Dict[str, Dict[str, object]] = {
    "WEATHER_HAZARD": {
        "description": "Snowfall, landslides, flash floods, avalanches, dense fog, or road washouts.",
        "keywords": ["snow", "landslide", "flood", "fog", "avalanch", "blocked road", "slippery"],
        "default_severity": "HIGH",
    },
    "INFRASTRUCTURE_FAILURE": {
        "description": "Bridge damage, power outages, telecom/network loss, or fuel shortages.",
        "keywords": ["bridge", "outage", "blackout", "signal", "fuel", "collapse", "repair"],
        "default_severity": "MEDIUM",
    },
    "MEDICAL_EMERGENCY": {
        "description": "Altitude sickness, injury, accident requiring evacuation, or clinic unavailability.",
        "keywords": ["injury", "accident", "altitude", "ambulance", "bleeding", "medical", "hospital"],
        "default_severity": "CRITICAL",
    },
    "SECURITY_ACCESS": {
        "description": "Checkpost closures, curfews, local protests, theft, or restricted permit zones.",
        "keywords": ["checkpost", "closed", "permit", "protest", "theft", "curfew", "restricted"],
        "default_severity": "HIGH",
    },
    "GENERAL_ADVISORY": {
        "description": "Non-urgent travel notices, schedule shifts, or unverified reports needing review.",
        "keywords": ["delay", "advisory", "notice", "update", "info"],
        "default_severity": "LOW",
    },
}

LABELLING_GUIDELINES: List[str] = [
    "1. Primary label = highest-impact operational category affecting traveler safety.",
    "2. If multiple hazards coexist (e.g., landslide + injury), assign MEDICAL_EMERGENCY as primary and record secondary tags.",
    "3. Ambiguous or low-detail reports default to GENERAL_ADVISORY with needs_review=True.",
    "4. Never infer verified ground truth from simulated fixtures; flag unconfirmed reports.",
]

# SIMULATED sample incident reports for prototype validation only
SIMULATED_SAMPLES: List[Dict[str, str]] = [
    {
        "id": "SIM-01",
        "text": "Heavy landslide blocked KKH near Dassu; vehicles stopped.",
        "expected_category": "WEATHER_HAZARD",
    },
    {
        "id": "SIM-02",
        "text": "Tourist van accident near Naran; two passengers need medical evacuation.",
        "expected_category": "MEDICAL_EMERGENCY",
    },
    {
        "id": "SIM-03",
        "text": "Mobile signal outage and bridge repair reported in valley sector.",
        "expected_category": "INFRASTRUCTURE_FAILURE",
    },
    {
        "id": "SIM-04",
        "text": "Police checkpost closed due to local protest; permit required.",
        "expected_category": "SECURITY_ACCESS",
    },
    {
        "id": "SIM-05",
        "text": "Minor shuttle delay notice posted at terminal.",
        "expected_category": "GENERAL_ADVISORY",
    },
]


@dataclass
class ClassificationResult:
    sample_id: str
    category: str
    severity: str
    matched_keywords: List[str]
    needs_review: bool


def classify_simulated_report(text: str, sample_id: str = "SIM-CUSTOM") -> ClassificationResult:
    lowered = text.lower()
    scores: Dict[str, List[str]] = {}

    for category, meta in INCIDENT_CATEGORIES.items():
        keywords = meta["keywords"]  # type: ignore[index]
        hits = [kw for kw in keywords if kw in lowered]
        if hits:
            scores[category] = hits

    if not scores:
        meta = INCIDENT_CATEGORIES["GENERAL_ADVISORY"]
        return ClassificationResult(
            sample_id=sample_id,
            category="GENERAL_ADVISORY",
            severity=str(meta["default_severity"]),
            matched_keywords=[],
            needs_review=True,
        )

    # Priority order for safety-critical tie-breaking
    priority = [
        "MEDICAL_EMERGENCY",
        "WEATHER_HAZARD",
        "SECURITY_ACCESS",
        "INFRASTRUCTURE_FAILURE",
        "GENERAL_ADVISORY",
    ]
    chosen = max(
        scores.keys(),
        key=lambda cat: (len(scores[cat]), -priority.index(cat) if cat in priority else -99),
    )
    meta = INCIDENT_CATEGORIES[chosen]
    return ClassificationResult(
        sample_id=sample_id,
        category=chosen,
        severity=str(meta["default_severity"]),
        matched_keywords=scores[chosen],
        needs_review=len(scores) > 1,
    )


def validate_pb120_samples() -> Tuple[int, int, List[dict]]:
    rows = []
    passed = 0
    for item in SIMULATED_SAMPLES:
        res = classify_simulated_report(item["text"], sample_id=item["id"])
        is_match = res.category == item["expected_category"]
        if is_match:
            passed += 1
        rows.append(
            {
                "id": item["id"],
                "expected": item["expected_category"],
                "predicted": res.category,
                "severity": res.severity,
                "needs_review": res.needs_review,
                "pass": is_match,
            }
        )
    return passed, len(SIMULATED_SAMPLES), rows


if __name__ == "__main__":
    passed, total, rows = validate_pb120_samples()
    print("SIMULATED DATA ONLY - No real-world accuracy claimed.")
    print(f"PB-120 sample check: {passed}/{total} matched")
    for r in rows:
        print(r)

