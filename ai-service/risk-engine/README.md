# Road Risk Engine (NORTH-306)
**Owner:** Shehroz Karim
**Status:** SIMULATED prototype-only. Sample data, no real-world accuracy claimed.
**Method:** Weighted multi-criteria score (rain, snow, slope, incidents, road status) scaled 0-1; missing/outdated data is ignored; result is Unknown if under 60% of weight is available.
**How to run:** `python risk_engine_baseline.py` or open `NORTH_306_baseline.ipynb` in Google Colab and click Runtime > Run all.
**Next step:** Justify weights and limits from research papers; replace sample values with real data (PMD, GB Disaster Management Authority, NHA).