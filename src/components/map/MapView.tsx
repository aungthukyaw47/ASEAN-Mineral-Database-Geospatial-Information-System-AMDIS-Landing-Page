"use client";

import { ASEAN_COUNTRIES } from "@/data/countries";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { useEffect, useRef } from "react";

interface MapViewProps {
  portalUrl: string;
}

export default function MapView({ portalUrl }: MapViewProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstance = useRef<L.Map | null>(null);

  useEffect(() => {
    if (!mapRef.current || mapInstance.current) return;

    const map = L.map(mapRef.current, {
      center: [8, 115],
      zoom: 4,
      minZoom: 3,
      maxZoom: 8,
      zoomControl: true,
      scrollWheelZoom: true,
    });

    // Dark green themed basemap (CartoDB Dark Matter with green tint feel)
    L.tileLayer(
      "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png",
      {
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a> &copy; CARTO',
        subdomains: "abcd",
        maxZoom: 19,
      }
    ).addTo(map);

    // Green overlay tint
    const greenOverlay = L.rectangle(
      [
        [-15, 90],
        [30, 145],
      ],
      {
        color: "transparent",
        fillColor: "#0B5D3B",
        fillOpacity: 0.15,
        interactive: false,
      }
    );
    greenOverlay.addTo(map);

    ASEAN_COUNTRIES.forEach((country) => {
      const marker = L.circleMarker(country.center, {
        radius: 10,
        fillColor: "#22C55E",
        color: "#D4A017",
        weight: 2,
        opacity: 1,
        fillOpacity: 0.85,
      });

      marker.on("mouseover", () => {
        marker.setRadius(14);
        marker.setStyle({ fillColor: "#D4A017" });
      });

      marker.on("mouseout", () => {
        marker.setRadius(10);
        marker.setStyle({ fillColor: "#22C55E" });
      });

      const popupContent = `
        <div class="amdis-popup">
          <div style="display:flex;align-items:center;gap:12px;margin-bottom:12px;">
            <img src="${country.flagUrl}" alt="${country.name} flag" width="48" height="32" style="border-radius:4px;object-fit:cover;" />
            <h3 style="margin:0;font-size:1.1rem;font-weight:700;color:#0B5D3B;">${country.name}</h3>
          </div>
          <p style="margin:0 0 12px;font-size:0.875rem;color:#475569;line-height:1.5;">${country.mineralResources}</p>
          <a href="${portalUrl}" target="_blank" rel="noopener noreferrer"
             style="display:inline-block;padding:8px 16px;background:#0B5D3B;color:white;text-decoration:none;border-radius:8px;font-size:0.875rem;font-weight:600;">
            View GIS Data →
          </a>
        </div>
      `;

      marker.bindPopup(popupContent, {
        maxWidth: 300,
        className: "amdis-country-popup",
      });

      marker.addTo(map);
    });

    map.fitBounds(
      L.latLngBounds(
        ASEAN_COUNTRIES.map((c) => c.center as L.LatLngExpression)
      ),
      { padding: [40, 40] }
    );

    mapInstance.current = map;

    return () => {
      map.remove();
      mapInstance.current = null;
    };
  }, [portalUrl]);

  return (
    <div
      ref={mapRef}
      className="w-full h-[500px] md:h-[600px] z-0"
      role="application"
      aria-label="Interactive map of ASEAN member countries"
    />
  );
}
