import heapq

# SIMULATED DATA — Baseline Prototype for NORTH-308 (EP-16)
# Note: Distances (km) and risk scores (0.0 = safe, 1.0 = high hazard) are simulated for prototype testing only.
# No real-world accuracy is claimed.

GRAPH = {
    "Gilgit": [
        ("Jaglot", 45, 0.25),
        ("Hunza", 98, 0.30),
        ("Gahkuch", 73, 0.20),
    ],
    "Jaglot": [
        ("Gilgit", 45, 0.25),
        ("Chilas", 130, 0.75),  # High simulated landslide risk
        ("Skardu", 165, 0.45),
    ],
    "Chilas": [
        ("Jaglot", 130, 0.75),
        ("Babusar Top", 65, 0.85),  # High simulated weather/snow hazard
        ("Naran", 115, 0.40),
    ],
    "Babusar Top": [
        ("Chilas", 65, 0.85),
        ("Naran", 50, 0.60),
    ],
    "Hunza": [
        ("Gilgit", 98, 0.30),
        ("Skardu", 240, 0.55),
    ],
    "Gahkuch": [
        ("Gilgit", 73, 0.20),
        ("Naran", 260, 0.35),
    ],
    "Skardu": [
        ("Jaglot", 165, 0.45),
        ("Hunza", 240, 0.55),
    ],
    "Naran": [
        ("Chilas", 115, 0.40),
        ("Babusar Top", 50, 0.60),
        ("Gahkuch", 260, 0.35),
    ],
}


def dijkstra(graph, start, goal, risk_penalty=0.0):
    """
    Finds lowest-cost path using Dijkstra's algorithm.
    Edge cost = distance * (1 + risk_penalty * risk_score)
    - When risk_penalty = 0.0 -> Standard shortest-distance baseline
    - When risk_penalty > 0.0 -> Risk-aware routing
    """
    pq = [(0.0, start, [start], 0.0, 0.0)]
    visited = {}

    while pq:
        cost, node, path, total_dist, total_risk = heapq.heappop(pq)

        if node in visited and visited[node] <= cost:
            continue
        visited[node] = cost

        if node == goal:
            return path, total_dist, total_risk, cost

        for neighbor, dist, risk in graph.get(node, []):
            edge_cost = dist * (1.0 + risk_penalty * risk)
            new_cost = cost + edge_cost
            if neighbor not in visited or new_cost < visited[neighbor]:
                heapq.heappush(
                    pq,
                    (new_cost, neighbor, path + [neighbor], total_dist + dist, total_risk + risk),
                )

    return None, float("inf"), float("inf"), float("inf")


if __name__ == "__main__":
    START, GOAL = "Gilgit", "Naran"

    print("=" * 60)
    print("SIMULATED DATA — Baseline Prototype (NORTH-308 / EP-16)")
    print(f"Route Query: {START} -> {GOAL}")
    print("=" * 60)

    # 1. Baseline Dijkstra (shortest distance only)
    b_path, b_dist, b_risk, b_cost = dijkstra(GRAPH, START, GOAL, risk_penalty=0.0)
    print("\n[1] Baseline Dijkstra (Distance Only):")
    print(f"    Path       : {' -> '.join(b_path)}")
    print(f"    Distance   : {b_dist:.1f} km")
    print(f"    Total Risk : {b_risk:.2f} (sum of simulated segment risks)")

    # 2. Risk-Penalised Dijkstra
    r_path, r_dist, r_risk, r_cost = dijkstra(GRAPH, START, GOAL, risk_penalty=2.5)
    print("\n[2] Risk-Aware Dijkstra (risk_penalty = 2.5):")
    print(f"    Path       : {' -> '.join(r_path)}")
    print(f"    Distance   : {r_dist:.1f} km")
    print(f"    Total Risk : {r_risk:.2f} (sum of simulated segment risks)")
    print(f"    Weighted   : {r_cost:.1f} effective cost")