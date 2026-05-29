"use client";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { AMDIS_PORTAL_URL } from "@/lib/constants";
import dynamic from "next/dynamic";

const MapView = dynamic(() => import("@/components/map/MapView"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[500px] md:h-[600px] rounded-2xl bg-primary/20 animate-pulse flex items-center justify-center">
      <span className="text-white/70 font-medium">Loading ASEAN map…</span>
    </div>
  ),
});

export function AseanMap() {
  return (
    <section
      id="map"
      className="py-20 md:py-28 bg-gradient-to-b from-primary-dark to-primary relative overflow-hidden"
    >
      <div className="absolute inset-0 gis-grid opacity-30" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <SectionHeading
          light
          eyebrow="Geospatial Dashboard"
          title="Interactive ASEAN Mineral Map"
          subtitle="Explore mineral resources across Southeast Asia. Click a country to view details and access GIS data."
        />

        <div className="rounded-2xl overflow-hidden shadow-2xl border border-light-green/20 ring-1 ring-white/10">
          <MapView portalUrl={AMDIS_PORTAL_URL} />
        </div>

        <p className="mt-6 text-center text-white/60 text-sm">
          Data contributed by ASEAN Member States · Powered by GSi geospatial
          infrastructure
        </p>
      </div>
    </section>
  );
}
