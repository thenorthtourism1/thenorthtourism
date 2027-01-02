import math
import os
import sys
import unittest

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "routing")))
from route_baseline import dijkstra


class TestDijkstraRouting(unittest.TestCase):
    def setUp(self):
        self.base_graph = {
            "A": [("B", 10.0, 0.8), ("C", 15.0, 0.1)],
            "B": [("D", 10.0, 0.8)],
            "C": [("D", 10.0, 0.1)],
            "D": [],
        }

    def test_01_direct_edge(self):
        g = {"A": [("B", 12.5, 0.2)], "B": []}
        path, dist, risk, cost = dijkstra(g, "A", "B")
        self.assertEqual(path, ["A", "B"])
        self.assertAlmostEqual(dist, 12.5)
        self.assertAlmostEqual(risk, 0.2)
        self.assertAlmostEqual(cost, 12.5)

    def test_02_shortest_path_baseline(self):
        path, dist, risk, cost = dijkstra(self.base_graph, "A", "D", risk_penalty=0.0)
        self.assertEqual(path, ["A", "B", "D"])
        self.assertAlmostEqual(dist, 20.0)
        self.assertAlmostEqual(cost, 20.0)

    def test_03_risk_aware_switches_route(self):
        path, dist, risk, cost = dijkstra(self.base_graph, "A", "D", risk_penalty=2.5)
        self.assertEqual(path, ["A", "C", "D"])
        self.assertAlmostEqual(dist, 25.0)
        self.assertAlmostEqual(risk, 0.2)

    def test_04_weighted_cost_formula(self):
        g = {"A": [("B", 10.0, 0.5)], "B": []}
        _, dist, risk, cost = dijkstra(g, "A", "B", risk_penalty=2.0)
        expected = 10.0 * (1.0 + 2.0 * 0.5)
        self.assertAlmostEqual(dist, 10.0)
        self.assertAlmostEqual(risk, 0.5)
        self.assertAlmostEqual(cost, expected)

    def test_05_unreachable_goal(self):
        g = {"A": [("B", 5.0, 0.1)], "B": [], "Z": []}
        path, dist, risk, cost = dijkstra(g, "A", "Z")
        self.assertIsNone(path)
        self.assertTrue(math.isinf(dist))
        self.assertTrue(math.isinf(risk))
        self.assertTrue(math.isinf(cost))

    def test_06_unknown_start_node(self):
        path, dist, _, cost = dijkstra(self.base_graph, "UNKNOWN", "D")
        self.assertIsNone(path)
        self.assertTrue(math.isinf(dist))
        self.assertTrue(math.isinf(cost))

    def test_07_same_start_and_goal(self):
        path, dist, risk, cost = dijkstra(self.base_graph, "A", "A")
        self.assertEqual(path, ["A"])
        self.assertAlmostEqual(dist, 0.0)
        self.assertAlmostEqual(risk, 0.0)
        self.assertAlmostEqual(cost, 0.0)

    def test_08_equal_cost_paths(self):
        g = {
            "A": [("B", 10.0, 0.0), ("C", 10.0, 0.0)],
            "B": [("D", 10.0, 0.0)],
            "C": [("D", 10.0, 0.0)],
            "D": [],
        }
        path, dist, risk, cost = dijkstra(g, "A", "D", risk_penalty=0.0)
        self.assertIn(path, [["A", "B", "D"], ["A", "C", "D"]])
        self.assertAlmostEqual(dist, 20.0)
        self.assertAlmostEqual(risk, 0.0)
        self.assertAlmostEqual(cost, 20.0)

    def test_09_handles_cycles(self):
        g = {
            "A": [("B", 5.0, 0.0)],
            "B": [("A", 5.0, 0.0), ("C", 5.0, 0.0)],
            "C": [("B", 5.0, 0.0)],
        }
        path, dist, _, cost = dijkstra(g, "A", "C")
        self.assertEqual(path, ["A", "B", "C"])
        self.assertAlmostEqual(dist, 10.0)
        self.assertAlmostEqual(cost, 10.0)

    def test_10_risk_ignored_when_penalty_zero(self):
        g = {
            "A": [("B", 8.0, 1.0), ("C", 10.0, 0.0)],
            "B": [],
            "C": [],
        }
        path, dist, risk, cost = dijkstra(g, "A", "B", risk_penalty=0.0)
        self.assertEqual(path, ["A", "B"])
        self.assertAlmostEqual(dist, 8.0)
        self.assertAlmostEqual(risk, 1.0)
        self.assertAlmostEqual(cost, 8.0)


if __name__ == "__main__":
    unittest.main()
