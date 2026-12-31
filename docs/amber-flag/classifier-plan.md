# NORTH-307 Classifier Baseline Plan (PB-120)

- **Status:** SIMULATED prototype-only (no real-world accuracy claimed)
- **Owner:** Monam Zahra (`ai-service/classifier/`)
- **Formula / Logic:** Deterministic keyword matching + safety-priority tie-breaking across 5 PB-120 categories (`MEDICAL_EMERGENCY`, `WEATHER_HAZARD`, `SECURITY_ACCESS`, `INFRASTRUCTURE_FAILURE`, `GENERAL_ADVISORY`).
- **Baseline & Test Scenario:** 5 simulated northern-tourism incident reports validated via `validate_pb120_samples()`.
- **Next Steps:** Replace simulated fixtures with reviewed datasets after Amber Flag scope lock and add evaluation metrics with human-in-the-loop QA.