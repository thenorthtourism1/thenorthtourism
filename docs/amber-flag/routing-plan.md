# Route Engine 1-Page Plan (`NORTH-308` / `EP-16`)

- **Owner:** Faizan Haider (`fzn6667`)
- **Status:** `prototype-only` (SIMULATED data only; not yet integrated with live app)
- **PR:** `#28` (`feature/NORTH-308-route-baseline` -> `dev`)

## 1. Cost Formula
`edge_cost = distance * (1 + risk_penalty * risk_score)`
- `risk_penalty = 0.0` -> Standard shortest-distance Dijkstra (baseline)
- `risk_penalty = 2.5` -> Risk-aware Dijkstra (avoids high-risk segments)

## 2. Baseline vs Risk-Aware Test (SIMULATED)
- **Query:** `Gilgit -> Naran`
- **Baseline Dijkstra:** `Gilgit -> Jaglot -> Chilas -> Babusar Top -> Naran` (`290.0 km`, Risk sum: `2.45`)
- **Risk-Aware Dijkstra:** `Gilgit -> Gahkuch -> Naran` (`333.0 km`, Risk sum: `0.55`, Weighted cost: `597.0`)
- **Proof:** `docs/amber-flag/north-308-colab-output.png`

## 3. Next Steps (After 22 Dec Scope Lock)
1. Replace simulated risk scores with Risk Engine (`EP-14` / Shehroz) outputs.
2. Add A* algorithm comparison (`PB-145`).
3. Handle blocked/closed roads as excluded edges (`PB-144`).