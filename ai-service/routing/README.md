# Risk-Aware Route Recommendation (`NORTH-308` / `EP-16`)
- **Owner:** Faizan Haider
- **Status:** Baseline prototype (simulated data only; no real-world accuracy claimed)
- **Method:** Compares standard Dijkstra (distance-only) against risk-penalised Dijkstra using `cost = distance * (1 + risk_penalty * risk_score)`.
- **How to run:** `python ai-service/routing/route_baseline.py`
- **Next step:** Replace simulated weights with Risk Engine (`EP-14`) outputs and add A* comparison (`PB-145`).
- 
  ## Limitations (SIMULATED Toy Graph)
- **Toy graph:** Uses simulated cities and distances, not a real road network (e.g., `Gahkuch -> Naran` 260 km is simulated).
- **Baseline tie note:** Two routes tie at `290.0 km` (risk sum `2.45` via Babusar Top vs `1.40` direct via Chilas); baseline picked the first tied route (`2.45`).
- **Pending fields:** `travel_time`, `verified_status`, `freshness`.
- **Planned (not yet implemented):** `A*` comparison (`PB-145`), multi-objective cost (`PB-143`).
