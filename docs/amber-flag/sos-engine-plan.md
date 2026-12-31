# NORTH-309: SOS Prioritization Engine Plan

- **Owner:** Syeda Nazish Fatima
- **Status:** SIMULATED prototype-only (no real-world accuracy claimed)

## Formula / Logic

Weighted priority score (0–100 scale):

- Severity (1–5): 45%
- Vulnerability / People Affected (1–5): 25%
- Wait Time (minutes, capped at 60): 20%
- Remote Risk / Low Signal (1–5): 10%

## Baseline & Test Scenario

Tested with 4 simulated Gilgit-Baltistan SOS alerts (Babusar Top Pass, Karimabad Market, Deosai Plains Track, Skardu–Gilgit Road) to verify that high-severity remote emergencies (`SOS-103`) rank above low-severity urban requests (`SOS-102`).

## Next Steps

- Integrate with live MongoDB/Express SOS alert endpoint
- Validate weighting criteria with local emergency responders and volunteers
