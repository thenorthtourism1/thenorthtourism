import sys
import unittest
from datetime import datetime, timedelta, timezone
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from main import run_dijkstra


NOW = datetime(2027, 1, 1, 12, 0, 0, tzinfo=timezone.utc)
FRESH_TS = (NOW - timedelta(hours=1)).isoformat()
STALE_TS = (NOW - timedelta(hours=7)).isoformat()


def make_seg(seg_id, u, v, dist, status="Green", risk=20, last_updated=FRESH_TS):
    return {
        "segment_id": seg_id,
        "from": u,
        "to": v,
        "name": seg_id,
        "distance_km": dist,
        "verified_status": status,
        "estimated_risk": risk,
        "risk_band": "Low",
        "coords": [[35.0, 74.0], [35.1, 74.1]],
        "last_updated": last_updated,
    }


class TestPB144Rules(unittest.TestCase):
    def test_1_blocked_red_never_used(self):
        segs = [
            make_seg("DIRECT_RED", "A", "B", 50, status="Red", risk=10),
            make_seg("ALT_1", "A", "C", 60, status="Green", risk=20),
            make_seg("ALT_2", "C", "B", 60, status="Green", risk=20),
        ]
        res = run_dijkstra(segs, "A", "B", risk_aware=True, now_utc=NOW)
        self.assertIsNotNone(res)
        self.assertEqual(res["path"], ["A", "C", "B"])
        self.assertTrue(all(s["verified_status"] != "Red" for s in res["segments"]))

    def test_2_all_paths_blocked_returns_none(self):
        segs = [make_seg("ONLY_RED", "A", "B", 50, status="Red", risk=90)]
        res = run_dijkstra(segs, "A", "B", risk_aware=True, now_utc=NOW)
        self.assertIsNone(res)

    def test_3_uncertain_yellow_penalised(self):
        segs = [
            make_seg("YELLOW_SHORT", "A", "B", 100, status="Yellow", risk=20),
            make_seg("GREEN_SLIGHTLY_LONGER", "A", "C", 55, status="Green", risk=20),
            make_seg("GREEN_2", "C", "B", 55, status="Green", risk=20),
        ]
        res = run_dijkstra(segs, "A", "B", risk_aware=True, now_utc=NOW)
        self.assertIsNotNone(res)
        self.assertEqual(res["path"], ["A", "C", "B"])

    def test_4_grey_status_penalised(self):
        segs = [
            make_seg("GREY_SHORT", "A", "B", 100, status="Grey", risk=20),
            make_seg("GREEN_1", "A", "C", 55, status="Green", risk=20),
            make_seg("GREEN_2", "C", "B", 55, status="Green", risk=20),
        ]
        res = run_dijkstra(segs, "A", "B", risk_aware=True, now_utc=NOW)
        self.assertIsNotNone(res)
        self.assertEqual(res["path"], ["A", "C", "B"])

    def test_5_outdated_over_6h_penalised_and_marked_grey(self):
        segs = [
            make_seg("STALE_SHORT", "A", "B", 100, status="Green", risk=20, last_updated=STALE_TS),
            make_seg("FRESH_1", "A", "C", 55, status="Green", risk=20, last_updated=FRESH_TS),
            make_seg("FRESH_2", "C", "B", 55, status="Green", risk=20, last_updated=FRESH_TS),
        ]
        res = run_dijkstra(segs, "A", "B", risk_aware=True, now_utc=NOW)
        self.assertIsNotNone(res)
        self.assertEqual(res["path"], ["A", "C", "B"])
        self.assertTrue(all(s["is_outdated"] is False for s in res["segments"]))


if __name__ == "__main__":
    unittest.main()
