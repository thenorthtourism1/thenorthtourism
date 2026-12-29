"use client";

import { useState } from "react";

const ROUTES = [
  {
    id: "kkh-gilgit-hunza",
    name: "KKH: Gilgit – Hunza",
    status: "safe",
    label: "Safe",
    color: "#0f766e",
    dash: "none",
    note: "Static preview: clear corridor (simulated)",
    d: "M 190 250 L 225 185 L 285 95",
  },
  {
    id: "gilgit-skardu",
    name: "Jaglot – Skardu Road",
    status: "caution",
    label: "Caution",
    color: "#d97706",
    dash: "10 6",
    note: "Static preview: rockfall watch (simulated)",
    d: "M 190 250 L 290 275 L 430 325",
  },
  {
    id: "gilgit-ghizer",
    name: "Gilgit – Ghizer",
    status: "hazard",
    label: "Hazard",
    color: "#b91c1c",
    dash: "5 7",
    note: "Static preview: landslide advisory (simulated)",
    d: "M 190 250 L 120 215 L 55 195",
  },
  {
    id: "gilgit-astore",
    name: "Gilgit – Astore Valley",
    status: "unknown",
    label: "Unknown",
    color: "#64748b",
    dash: "2 6",
    note: "Static preview: no recent update (simulated)",
    d: "M 190 250 L 225 320 L 250 385",
  },
];

export default function StaticHazardMap() {
  const [selected, setSelected] = useState(ROUTES[0]);

  return (
    <section
      style={{
        padding: "16px",
        fontSize: "16px",
        maxWidth: "960px",
        margin: "0 auto",
      }}
    >
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: "12px",
          marginBottom: "12px",
        }}
      >
        <h1 style={{ margin: 0, fontSize: "24px" }}>
          Gilgit-Baltistan Safety Map
        </h1>
        <span
          style={{
            padding: "6px 12px",
            borderRadius: "999px",
            background: "#fef3c7",
            color: "#92400e",
            fontWeight: 600,
            fontSize: "14px",
          }}
        >
          Coming Soon — Static Preview (Simulated Data)
        </span>
      </div>

      <div
        style={{
          border: "1px solid #cbd5e1",
          borderRadius: "12px",
          background: "#f8fafc",
          padding: "12px",
        }}
      >
        <svg
          viewBox="0 0 500 420"
          role="img"
          aria-label="Static Gilgit-Baltistan route hazard map preview"
          style={{ width: "100%", height: "auto", display: "block" }}
        >
          <rect x="0" y="0" width="500" height="420" fill="#e2e8f0" rx="8" />
          <text x="18" y="32" fontSize="14" fill="#334155" fontWeight="600">
            GB Corridor Schematic (Static Preview)
          </text>

          {ROUTES.map((route) => {
            const isSelected = selected?.id === route.id;
            return (
              <g
                key={route.id}
                onClick={() => setSelected(route)}
                style={{ cursor: "pointer" }}
              >
                <path
                  d={route.d}
                  fill="none"
                  stroke={route.color}
                  strokeWidth={isSelected ? 10 : 7}
                  strokeDasharray={route.dash}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>
            );
          })}

          <circle cx="190" cy="250" r="8" fill="#0f172a" />
          <text x="202" y="255" fontSize="13" fill="#0f172a" fontWeight="700">
            Gilgit
          </text>
          <text x="295" y="95" fontSize="12" fill="#0f172a">
            Hunza
          </text>
          <text x="436" y="330" fontSize="12" fill="#0f172a">
            Skardu
          </text>
          <text x="14" y="185" fontSize="12" fill="#0f172a">
            Ghizer
          </text>
          <text x="258" y="392" fontSize="12" fill="#0f172a">
            Astore
          </text>
        </svg>
      </div>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "8px",
          marginTop: "12px",
        }}
      >
        {ROUTES.map((route) => (
          <button
            key={route.id}
            type="button"
            onClick={() => setSelected(route)}
            style={{
              minHeight: "48px",
              minWidth: "48px",
              padding: "0 14px",
              borderRadius: "8px",
              border: "1px solid #94a3b8",
              background: selected?.id === route.id ? "#0f172a" : "#ffffff",
              color: selected?.id === route.id ? "#ffffff" : "#0f172a",
              fontSize: "16px",
              cursor: "pointer",
            }}
          >
            {route.name} ({route.label})
          </button>
        ))}
      </div>

      {selected && (
        <div
          style={{
            marginTop: "12px",
            padding: "14px",
            borderRadius: "10px",
            border: "1px solid #cbd5e1",
            background: "#ffffff",
          }}
        >
          <strong>{selected.name}</strong> — Status: <b>{selected.label}</b>
          <p style={{ margin: "6px 0 0 0" }}>{selected.note}</p>
        </div>
      )}
    </section>
  );
}