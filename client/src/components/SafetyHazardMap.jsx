"use client";

import { useEffect, useRef, useState } from "react";
import "leaflet/dist/leaflet.css";

const STATUS_COLORS = {
  Green: "#10b981",
  Yellow: "#f59e0b",
  Red: "#ef4444",
  Grey: "#64748b",
}; 

const RISK_COLORS = {
  Low: "#16a34a",
  Moderate: "#f59e0b",
  High: "#ea580c",
  Critical: "#b91c1c",
  Unknown: "#6b7280",
};

export default function SafetyHazardMap({
  segments = [],
  layerMode = "verified",
  routeData = null,
  approachLeg = null,
}) {
  const containerRef = useRef(null);
  const mapRef = useRef(null);
  const layerGroupRef = useRef(null);
  const userLayerRef = useRef(null);

  const [coords, setCoords] = useState({ lat: 35.78, lng: 74.65 });
  const [showAllRoads, setShowAllRoads] = useState(true);
  const [showSelectedRoute, setShowSelectedRoute] = useState(true);
  const [locating, setLocating] = useState(false);
  const [locMsg, setLocMsg] = useState("");

  // Initialize Leaflet map once
  useEffect(() => {
    let isMounted = true;

    async function initMap() {
      const L = (await import("leaflet")).default;
      if (!isMounted || !containerRef.current || mapRef.current) return;

      const map = L.map(containerRef.current, {
  center: [35.9208, 74.308],
  zoom: 8,
  minZoom: 6,
  maxZoom: 15,
  zoomSnap: 0.5,
  zoomDelta: 0.5,
  wheelPxPerZoomLevel: 160,
  scrollWheelZoom: false, // Default off so page scroll stays smooth
  dragging: true,
  tap: false,
});

// Enable zoom on click, disable when mouse leaves the map
map.on("click", () => map.scrollWheelZoom.enable());
map.on("mouseout", () => map.scrollWheelZoom.disable());
      // Clean bright English tiles
      L.tileLayer("https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}", {
        attribution:
          'Map tiles &copy; Google | Weather: <a href="https://open-meteo.com/">Open-Meteo</a> (CC BY 4.0)',
        maxZoom: 19,
      }).addTo(map);

      map.on("mousemove", (e) => {
        setCoords({
          lat: Number(e.latlng.lat.toFixed(4)),
          lng: Number(e.latlng.lng.toFixed(4)),
        });
      });

      mapRef.current = map;
      layerGroupRef.current = L.layerGroup().addTo(map);
      userLayerRef.current = L.layerGroup().addTo(map);
    }

    initMap();

    return () => {
      isMounted = false;
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
        layerGroupRef.current = null;
        userLayerRef.current = null;
      }
    };
  }, []);

  // Redraw road segments and routes whenever data or toggles change
  useEffect(() => {
    async function drawLayers() {
      if (!mapRef.current || !layerGroupRef.current) return;
      const L = (await import("leaflet")).default;
      const group = layerGroupRef.current;
      group.clearLayers();

      const routeIds = new Set();
      if (routeData?.risk_aware?.segments) {
        routeData.risk_aware.segments.forEach((s) => routeIds.add(s.segment_id));
      }
      if (routeData?.baseline_shortest?.segments) {
        routeData.baseline_shortest.segments.forEach((s) =>
          routeIds.add(s.segment_id)
        );
      }

      
      // 2. Draw road segments (all network OR only selected route)
      const segmentsToDraw = showAllRoads
        ? segments.filter((seg) => !(showSelectedRoute && routeIds.has(seg.segment_id)))
        : [];
      segmentsToDraw.forEach((seg) => {
        if (!seg.coords || seg.coords.length < 2) return;

        const color =
          layerMode === "verified"
            ? STATUS_COLORS[seg.verified_status] || "#64748b"
            : RISK_COLORS[seg.risk_band] || "#6b7280";

        const breakdownHtml = (seg.breakdown || [])
          .map(
            (b) =>
              `<div style="display:flex;justify-content:space-between;gap:12px;">
                <span style="text-transform:capitalize;">${b.factor} (${Math.round(b.weight * 100)}%)</span>
                <strong>${b.value} &rarr; +${b.contribution}</strong>
              </div>`
          )
          .join("");

        const weatherHtml = seg.weather
          ? `<div style="margin-top:6px;padding-top:6px;border-top:1px solid #e5e7eb;font-size:11px;">
               <strong>Live Weather (Open-Meteo):</strong> Rain ${seg.weather.precip_24h_mm}mm, Snow ${seg.weather.snow_24h_cm}cm, Wind ${seg.weather.max_wind_kmh}km/h
               ${seg.weather.freeze_thaw ? " &bull; <span style='color:#dc2626;'>Freeze-Thaw Risk</span>" : ""}
             </div>`
          : `<div style="margin-top:6px;font-size:11px;color:#6b7280;">Live weather unavailable (weights re-normalised)</div>`;

        const popupHtml = `
          <div style="font-family:sans-serif;font-size:12px;min-width:220px;">
            <div style="font-weight:700;font-size:13px;margin-bottom:4px;">${seg.name}</div>
            <div>Distance: <strong>${seg.distance_km} km</strong></div>
            <div>Verified Status: <strong style="color:${STATUS_COLORS[seg.verified_status] || "#333"};">${seg.verified_status}</strong> <em>(${seg.status_source})</em></div>
            <div>Estimated Risk: <strong>${seg.estimated_risk ?? "N/A"} / 100 (${seg.risk_band})</strong> <em>[Unvalidated]</em></div>
            <div style="margin-top:6px;padding-top:6px;border-top:1px solid #e5e7eb;">
              <strong>Factor Breakdown:</strong>
              ${breakdownHtml}
            </div>
            ${weatherHtml}
          </div>
        `;

       // Thin white casing so road status colors pop cleanly on the map
        L.polyline(seg.coords, {
          color: "#ffffff",
          weight: 5.5,
          opacity: 0.9,
          lineCap: "round",
          lineJoin: "round",
        }).addTo(group);

        // Crisp, clearly visible status color line (Green / Yellow / Red)
        L.polyline(seg.coords, {
          color,
          weight: 3.5,
          opacity: 0.9,
          lineCap: "round",
          lineJoin: "round",
        })
          .bindPopup(popupHtml)
          .addTo(group);
      });

// 1. Clean, slim Google Maps–style Risk-Aware Route
      if (showSelectedRoute && routeData?.risk_aware?.segments?.length) {
        routeData.risk_aware.segments.forEach((seg) => {
          // Thin dark navy casing
          L.polyline(seg.coords, {
            color: "#1e3a8a",
            weight: 6,
            opacity: 1,
            lineCap: "round",
            lineJoin: "round",
          }).addTo(group);

          // Slim bright blue inner line
          L.polyline(seg.coords, {
            color: "#2563eb",
            weight: 3.5,
            opacity: 1,
            lineCap: "round",
            lineJoin: "round",
          }).addTo(group);
        });
      }
// 3. Crisp dashed black Baseline Shortest line on top
      if (showSelectedRoute && routeData?.baseline_shortest?.segments?.length) {
        routeData.baseline_shortest.segments.forEach((seg) => {
          L.polyline(seg.coords, {
            color: "#0f172a",
            weight: 1.5,
            dashArray: "5, 6",
            opacity: 0.9,
            lineCap: "round",
          }).addTo(group);
        });
      }
      // 3b. Draw outside-GB approach leg (standard OSRM dashed grey/blue line)
      if (showSelectedRoute && approachLeg?.coords?.length >= 2) {
        L.polyline(approachLeg.coords, {
          color: "#475569",
          weight: 5,
          dashArray: "6, 8",
          opacity: 0.9,
        })
          .bindPopup(
            `<div style="font-family:sans-serif;font-size:12px;">
              <strong>Approach Route (Outside GB)</strong><br/>
              ${approachLeg.fromLabel} &rarr; ${approachLeg.gateway}<br/>
              Distance: <strong>${approachLeg.distance_km} km</strong><br/>
              <em style="color:#64748b;">Standard OSRM route — no GB hazard prediction on this leg.</em>
            </div>`
          )
          .addTo(group);

        L.circleMarker(approachLeg.coords[0], {
          radius: 7,
          color: "#ffffff",
          weight: 2,
          fillColor: "#334155",
          fillOpacity: 1,
        })
          .bindPopup(`<strong>Start:</strong> ${approachLeg.fromLabel}`)
          .addTo(group);
      }

      // 4. Auto-zoom map to fit the selected route
      if (showSelectedRoute) {
        const fitCoords = [];

        if (approachLeg?.coords?.length) {
          fitCoords.push(...approachLeg.coords);
        }

        if (routeData?.risk_aware?.segments?.length) {
          routeData.risk_aware.segments.forEach((seg) => {
            if (seg.coords?.length) fitCoords.push(...seg.coords);
          });
        } else if (routeData?.baseline_shortest?.segments?.length) {
          routeData.baseline_shortest.segments.forEach((seg) => {
            if (seg.coords?.length) fitCoords.push(...seg.coords);
          });
        }

        if (fitCoords.length >= 2) {
          mapRef.current.fitBounds(L.latLngBounds(fitCoords), {
            padding: [50, 50],
            maxZoom: 12,
          });
        }
      }
    }

    drawLayers();
  }, [segments, layerMode, routeData, showAllRoads, showSelectedRoute, approachLeg]);

  // Live GPS handler
  const handleLocateMe = async () => {
    if (!navigator.geolocation) {
      setLocMsg("Browser GPS support nahi karta.");
      return;
    }
    setLocating(true);
    setLocMsg("");

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude, longitude, accuracy } = pos.coords;
        setCoords({
          lat: Number(latitude.toFixed(4)),
          lng: Number(longitude.toFixed(4)),
        });

        if (mapRef.current && userLayerRef.current) {
          const L = (await import("leaflet")).default;
          const uGroup = userLayerRef.current;
          uGroup.clearLayers();

          L.circle([latitude, longitude], {
            radius: Math.min(accuracy, 2000),
            color: "#2563eb",
            fillColor: "#3b82f6",
            fillOpacity: 0.15,
            weight: 1,
          }).addTo(uGroup);

          L.circleMarker([latitude, longitude], {
            radius: 8,
            color: "#ffffff",
            weight: 3,
            fillColor: "#2563eb",
            fillOpacity: 1,
          })
            .bindPopup(
              `<strong>Your Location</strong><br/>Lat: ${latitude.toFixed(4)}, Lng: ${longitude.toFixed(4)}`
            )
            .addTo(uGroup)
            .openPopup();

          mapRef.current.setView([latitude, longitude], 12);
        }
        setLocating(false);
      },
      (err) => {
        if (err.code === 1) {
          setLocMsg("Permission denied — address bar mein Location Allow karo.");
        } else if (err.code === 2) {
          setLocMsg("Location unavailable (Linux/Desktop pe Wi-Fi location off hoti hai).");
        } else if (err.code === 3) {
          setLocMsg("Location timeout — dubara try karo.");
        } else {
          setLocMsg("Location nahi mili.");
        }
        setLocating(false);
      },
      { enableHighAccuracy: false, timeout: 15000, maximumAge: 60000 }
    );
  };

  return (
    <div style={{ position: "relative", width: "100%", height: "660px" }}>
      <div
        ref={containerRef}
        style={{ width: "100%", height: "100%", borderRadius: "12px", zIndex: 1 }}
      />

      {/* Top-right Controls: Layer Toggles + My Location */}
      <div
        style={{
          position: "absolute",
          top: "12px",
          right: "12px",
          zIndex: 500,
          display: "flex",
          flexDirection: "column",
          gap: "6px",
          alignItems: "flex-end",
        }}
      >
        <div
          style={{
            background: "rgba(255,255,255,0.95)",
            padding: "8px 10px",
            borderRadius: "8px",
            fontSize: "12px",
            color: "#1e293b",
            boxShadow: "0 2px 6px rgba(0,0,0,0.16)",
            display: "flex",
            flexDirection: "column",
            gap: "5px",
          }}
        >
          <label style={{ display: "flex", alignItems: "center", gap: "6px", cursor: "pointer" }}>
            <input
              type="checkbox"
              checked={showAllRoads}
              onChange={(e) => setShowAllRoads(e.target.checked)}
            />
            <span>All GB Roads</span>
          </label>
          <label style={{ display: "flex", alignItems: "center", gap: "6px", cursor: "pointer" }}>
            <input
              type="checkbox"
              checked={showSelectedRoute}
              onChange={(e) => setShowSelectedRoute(e.target.checked)}
            />
            <span>Selected Route</span>
          </label>
        </div>

        <button
          onClick={handleLocateMe}
          disabled={locating}
          style={{
            background: "#2563eb",
            color: "#ffffff",
            border: "none",
            borderRadius: "8px",
            padding: "7px 12px",
            fontSize: "12px",
            fontWeight: 600,
            cursor: "pointer",
            boxShadow: "0 2px 6px rgba(0,0,0,0.18)",
          }}
        >
          {locating ? "Locating..." : "My Location"}
        </button>

        {locMsg && (
          <div
            style={{
              background: "#fef2f2",
              color: "#b91c1c",
              padding: "4px 8px",
              borderRadius: "6px",
              fontSize: "11px",
              boxShadow: "0 1px 4px rgba(0,0,0,0.12)",
            }}
          >
            {locMsg}
          </div>
        )}
      </div>

      {/* Bottom-left live coordinates */}
      <div
        style={{
          position: "absolute",
          bottom: "36px",
          left: "10px",
          zIndex: 500,
          background: "rgba(255,255,255,0.92)",
          padding: "4px 8px",
          borderRadius: "6px",
          fontSize: "11px",
          fontFamily: "monospace",
          color: "#1e293b",
          boxShadow: "0 1px 4px rgba(0,0,0,0.18)",
        }}
      >
        Lat: {coords.lat} | Lng: {coords.lng}
      </div>
    </div>
  );
}