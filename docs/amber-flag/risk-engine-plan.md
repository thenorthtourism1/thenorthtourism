# Risk Engine: 1-Page Plan (NORTH-306)
**Owner:** Shehroz Karim | **Status:** prototype-only | **Data:** SIMULATED, no real-world accuracy claimed

## 1. Problem
Road status in North today comes only from an admin. It can be old or wrong, so tourists may not see danger from snow, rain, steep slopes or incidents.

## 2. Formula / logic
Five factors are scaled to 0-1: rain (limit 100 mm), snow (50 cm), slope (45 deg), incidents (10), road status (open 0, caution 0.5, damaged 0.8, blocked 1.0).
Score = sum(weight x value) / sum(available weights).
Weights: rain 0.25, snow 0.20, slope 0.20, incidents 0.20, status 0.15 (initial assumptions).
Missing values are ignored. A status older than 24 hours counts as missing. If less than 60% of the weight is available, the result is Unknown.
Category: Low < 0.25, Moderate < 0.50, High < 0.75, else Critical.

## 3. Baseline
Current system: risk = admin road status only (open = Low, caution = Moderate, damaged = High, blocked = Critical).

## 4. Test scenario
10 simulated Gilgit-Baltistan segments (KKH, Babusar, Skardu Road, Shandur, Khunjerab). Result: the engine differs from the baseline on 5 of 10 segments (for example Chilas - Babusar Top: admin says caution, engine says High because of snow and slope). One segment with very little data returns Unknown. A rain update on one segment changes its risk from Low to Moderate.

## 5. Limits
Values are made up, weights are not yet justified, no accuracy is claimed. Temperature, elevation and conflicting reports are not handled.

## 6. Next steps
Justify weights from papers, get real data sources, have scenarios reviewed independently, then try Random Forest / XGBoost only if enough labelled data exists.

**Links:** GitHub PR: (paste link) | Jira: NORTH-306