import sys
import time
from datetime import datetime, timezone
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from main import find_alternative_routes
def _make_seg(seg_id, u, v, dist_km, status="Green", risk=10):
  return {
      "segment_id": seg_id,
      "name": f"{u} to {v}",
      "from": u,
      "to": v,
      "distance_km": dist_km,
      "verified_status": status,
      "estimated_risk": risk,
      "risk_band": "Low",
      "coords": [[35.0, 74.0], [35.5, 74.5]],
      "last_updated": datetime.now(timezone.utc).isoformat(),
  }

def _sample_graph():
  return [
      _make_seg("S1", "A", "B", 10, "Green", 10),
      _make_seg("S2", "B", "D", 10, "Green", 10),
      _make_seg("S3", "A", "C", 15, "Green", 15),
      _make_seg("S4", "C", "D", 15, "Green", 15),
      _make_seg("S5", "A", "E", 20, "Green", 20),
      _make_seg("S6", "E", "D", 20, "Green", 20),
  ]


def test_returns_at_least_two_distinct_alternatives():
  segs = _sample_graph()
  primary, alts = find_alternative_routes(
      segs, "A", "D", penalty=1.5, max_alternatives=2
  )
  assert primary is not None
  assert len(alts) == 2

  all_paths = [primary] + alts
  edge_tuples = {tuple(e["segment_id"] for e in r["segments"]) for r in all_paths}
  assert len(edge_tuples) == 3


def test_alternatives_sorted_by_weighted_cost():
  segs = _sample_graph()
  _, alts = find_alternative_routes(
      segs, "A", "D", penalty=1.5, max_alternatives=2
  )
  costs = [r.get("weighted_cost", r.get("distance_km", 0)) for r in alts]
  assert costs == sorted(costs)


def test_blocked_corridors_return_none_and_empty_alternatives():
  segs = _sample_graph()
  for s in segs:
    s["verified_status"] = "Red"
  primary, alts = find_alternative_routes(
      segs, "A", "D", penalty=1.5, max_alternatives=2
  )
  assert primary is None
  assert alts == []


def test_recompute_under_3_seconds_when_edge_blocked():
  segs = _sample_graph()
  segs[0]["verified_status"] = "Red"
  t0 = time.perf_counter()
  primary, alts = find_alternative_routes(
      segs, "A", "D", penalty=1.5, max_alternatives=2
  )
  elapsed = time.perf_counter() - t0
  assert primary is not None
  assert elapsed < 3.0