# Risk-Aware Route Recommendation (`NORTH-308` / `EP-16`)
- **Owner:** Faizan Haider
- **Status:** Baseline prototype (simulated data only; no real-world accuracy claimed)
- **Method:** Compares standard Dijkstra (distance-only) against risk-penalised Dijkstra using `cost = distance * (1 + risk_penalty * risk_score)`.
- **How to run:** `python ai-service/routing/route_baseline.py`
- **Next step:** Replace simulated weights with Risk Engine (`EP-14`) outputs and add A* comparison (`PB-145`).