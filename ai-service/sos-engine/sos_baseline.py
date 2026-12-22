# Story: NORTH-309 | Owner: Syeda Nazish Fatima
# SIMULATED DATA ONLY — Prototype SOS Prioritization Engine (no real-world accuracy claimed)

def calculate_priority(alert):
    """
    Baseline weighted rule-based SOS priority score (0 to 100 scale).
    Weights:
      - Severity (1-5): 45%
      - Vulnerability / People Affected (1-5): 25%
      - Wait Time in Minutes (capped at 60): 20%
      - Remote Risk / Low Signal (1-5): 10%
    """
    severity_score = (alert["severity"] / 5) * 45
    vulnerability_score = (alert["vulnerability"] / 5) * 25
    wait_score = (min(alert["wait_minutes"], 60) / 60) * 20
    remote_score = (alert["remote_risk"] / 5) * 10
    return round(severity_score + vulnerability_score + wait_score + remote_score, 2)


def main():
    print("=== The North Tourism: SOS Prioritization Baseline (NORTH-309) ===")
    print("NOTICE: SIMULATED DATA ONLY — no real-world accuracy claimed.\n")

    simulated_alerts = [
        {
            "id": "SOS-101",
            "location": "Babusar Top Pass",
            "incident": "Vehicle slip on wet curve, 2 minor injuries",
            "severity": 4,
            "vulnerability": 4,
            "wait_minutes": 35,
            "remote_risk": 5,
        },
        {
            "id": "SOS-102",
            "location": "Karimabad Market, Hunza",
            "incident": "Lost tourist passport & minor dehydration",
            "severity": 1,
            "vulnerability": 2,
            "wait_minutes": 15,
            "remote_risk": 1,
        },
        {
            "id": "SOS-103",
            "location": "Deosai Plains Track",
            "incident": "Altitude sickness & stranded jeep before dusk",
            "severity": 5,
            "vulnerability": 5,
            "wait_minutes": 48,
            "remote_risk": 5,
        },
        {
            "id": "SOS-104",
            "location": "Skardu–Gilgit Road (KKH)",
            "incident": "Flat tire blocking lane near rockfall zone",
            "severity": 3,
            "vulnerability": 3,
            "wait_minutes": 25,
            "remote_risk": 3,
        },
    ]

    for alert in simulated_alerts:
        alert["priority_score"] = calculate_priority(alert)

    ranked = sorted(simulated_alerts, key=lambda x: x["priority_score"], reverse=True)

    print("Ranked SOS Dispatch Queue (Highest Priority First):")
    print("-" * 65)
    for rank, item in enumerate(ranked, start=1):
        print(
            f"#{rank} | {item['id']} | Score: {item['priority_score']}/100 | "
            f"{item['location']} | {item['incident']}"
        )


if __name__ == "__main__":
    main()
