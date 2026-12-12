"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  Compass,
  Globe2,
  MapPin,
} from "lucide-react";
import { GlossyContactIcon } from "@/components/GlossyContactButton";
import {
  MAP_VIEWBOX,
  NATIONAL_ZONES,
  PAKISTAN_CITIES,
  PAKISTAN_PROVINCES,
  PESHAWAR_HUBS,
  PESHAWAR_METRO_OUTLINE,
  PESHAWAR_ROADS,
  type NationalZone,
  type ProvinceShape,
} from "@/data/locationMapData";

type MapMode = "pakistan" | "peshawar";

const CYCLE_INTERVAL_MS = 3800;

const GLOBAL_ARCS = [
  { label: "UK & EU", endX: 54, endY: 82, ctrlX: 215, ctrlY: 54 },
  { label: "MENA", endX: 46, endY: 312, ctrlX: 195, ctrlY: 224 },
  { label: "APAC", endX: 616, endY: 238, ctrlX: 525, ctrlY: 162 },
  { label: "N. AMERICA", endX: 140, endY: 36, ctrlX: 268, ctrlY: 64 },
] as const;

const PROVINCE_TO_ZONE: Record<ProvinceShape["iso"], NationalZone["id"]> = {
  "PK-KP": "peshawar-kpk",
  "PK-IS": "islamabad-rwp",
  "PK-PB": "lahore-punjab",
  "PK-SD": "karachi-sindh",
  "PK-BA": "global-remote",
  "PK-GB": "global-remote",
  "PK-JK": "global-remote",
};

function buildArcPath(x1: number, y1: number, x2: number, y2: number): string {
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const dx = x2 - x1;
  const dy = y2 - y1;
  const dist = Math.hypot(dx, dy) || 1;
  const lift = Math.min(54, dist * 0.22);
  const cx = mx - (dy / dist) * lift * 0.45;
  const cy = my - Math.abs(dx / dist) * lift - lift * 0.35;
  return `M ${x1} ${y1} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${x2} ${y2}`;
}

function ActiveReticleBadge({
  x,
  y,
  ringText,
}: {
  x: number;
  y: number;
  ringText: string;
}) {
  return (
    <g transform={`translate(${x}, ${y})`} className="pointer-events-none">
      {/* Expanding sonar pulse */}
      <circle
        cx={0}
        cy={0}
        r={18}
        fill="none"
        stroke="#3898FF"
        strokeWidth={1.6}
        className="animate-map-radar"
      />
      <circle cx={0} cy={0} r={30} fill="#0175ED" fillOpacity={0.18} />

      {/* Rotating circular label ring inspired by reference animation */}
      <g className="animate-map-orbit">
        <defs>
          <path
            id="orvix-badge-orbit-path"
            d="M 0,-23 A 23,23 0 1,1 -0.01,-23 Z"
          />
        </defs>
        <text
          fill="#60A5FA"
          fontSize="6.6"
          fontWeight="700"
          letterSpacing="2.2"
          className="font-mono uppercase select-none"
        >
          <textPath href="#orvix-badge-orbit-path" startOffset="0%">
            {ringText}
          </textPath>
        </text>
      </g>

      {/* Center crisp beacon with + crosshair */}
      <circle
        cx={0}
        cy={0}
        r={11}
        fill="#0175ED"
        stroke="#FFFFFF"
        strokeWidth={2}
        className="drop-shadow-[0_0_16px_rgba(1,117,237,0.75)]"
      />
      <path
        d="M -4 0 H 4 M 0 -4 V 4"
        stroke="#FFFFFF"
        strokeWidth={1.75}
        strokeLinecap="round"
      />
    </g>
  );
}

export default function LocationPresenceSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [mapMode, setMapMode] = useState<MapMode>("pakistan");
  const [nationalIndex, setNationalIndex] = useState(0);
  const [peshawarIndex, setPeshawarIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (isPaused || reducedMotion) return;

    let isVisible = false;
    let timer: number | null = null;

    const stopCycle = () => {
      if (timer !== null) {
        window.clearInterval(timer);
        timer = null;
      }
    };

    const startCycle = () => {
      if (timer !== null || !isVisible || document.hidden) return;
      timer = window.setInterval(() => {
        if (mapMode === "pakistan") {
          setNationalIndex((prev) => (prev + 1) % NATIONAL_ZONES.length);
        } else {
          setPeshawarIndex((prev) => (prev + 1) % PESHAWAR_HUBS.length);
        }
      }, CYCLE_INTERVAL_MS);
    };

    const visibilityObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry?.isIntersecting ?? false;
        if (isVisible) startCycle();
        else stopCycle();
      },
      { threshold: 0.05 }
    );
    if (sectionRef.current) visibilityObserver.observe(sectionRef.current);

    const handleVisibility = () => {
      if (document.hidden) stopCycle();
      else startCycle();
    };
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      stopCycle();
      visibilityObserver.disconnect();
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [isPaused, mapMode]);

  const activeNationalZone = NATIONAL_ZONES[nationalIndex];
  const activePeshawarHub = PESHAWAR_HUBS[peshawarIndex];

  const peshawarCity = useMemo(
    () => PAKISTAN_CITIES.find((c) => c.id === "peshawar")!,
    []
  );
  const activePrimaryCity = useMemo(
    () =>
      PAKISTAN_CITIES.find((c) => c.id === activeNationalZone.primaryCityId) ??
      peshawarCity,
    [activeNationalZone.primaryCityId, peshawarCity]
  );

  const activeClipPaths = useMemo(
    () =>
      PAKISTAN_PROVINCES.filter((p) =>
        activeNationalZone.highlightProvinces.includes(p.iso)
      ),
    [activeNationalZone.highlightProvinces]
  );

  const activeDms =
    mapMode === "pakistan"
      ? { lat: activeNationalZone.latDms, lon: activeNationalZone.lonDms }
      : { lat: activePeshawarHub.latDms, lon: activePeshawarHub.lonDms };

  const handleSelectNationalZone = (index: number) => {
    setMapMode("pakistan");
    setNationalIndex(index);
  };

  const handleSelectPeshawarHub = (index: number) => {
    setMapMode("peshawar");
    setPeshawarIndex(index);
  };

  return (
    <section
      ref={sectionRef}
      id="local-proof"
      aria-labelledby="local-proof-heading"
      className="relative overflow-hidden bg-(--surface-contrast) py-16 text-(--text-on-contrast) sm:py-20 lg:py-24 border-b border-white/10"
    >
      {/* Preserve secondary anchor for Areas We Serve */}
      <span id="areas-we-serve" className="sr-only" aria-hidden="true" />

      {/* Subtle Ambient #0175ED Radial Illumination matching Section 2 */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div
          className="absolute left-1/2 top-1/2 h-[720px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-25 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(1, 117, 237, 0.36) 0%, rgba(1, 117, 237, 0.05) 55%, transparent 75%)",
          }}
        />
      </div>

      <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-5 sm:px-6 lg:grid-cols-[0.86fr_1.14fr] lg:gap-12 lg:px-8">
        {/* ============================================================
            LEFT COLUMN: Combined Local Proof (04) + Areas We Serve (05)
           ============================================================ */}
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#0175ED]">
            04 / Local Proof &amp; Coverage
          </p>

          <h2
            id="local-proof-heading"
            className="mt-3 text-3xl font-bold leading-[1.1] tracking-[-0.025em] text-white sm:text-4xl xl:text-[44px]"
          >
            Your Peshawar-Based Digital Partner Across{" "}
            <span className="text-[#3898FF] italic">Pakistan</span>
          </h2>

          <p className="mt-5 text-sm leading-7 text-slate-300 sm:text-base">
            <strong className="font-semibold text-white">Orvix Studio</strong> is an SECP-registered
            software house serving businesses in Peshawar and across Pakistan—from local startups
            and service providers to retailers, schools, clinics, real-estate companies, and growing
            enterprises.
          </p>

          <p className="mt-3.5 text-sm leading-7 text-slate-400 sm:text-base">
            We meet clients on-site across Hayatabad, University Road, Saddar, Gulbahar, Warsak
            Road, Ring Road, and Industrial Estate, and partner remotely across Khyber Pakhtunkhwa,
            Islamabad, Rawalpindi, Lahore, Faisalabad, Karachi, and worldwide.
          </p>
        </div>

        {/* ============================================================
            RIGHT COLUMN: Interactive Animated Map Stage (Dark Contrast)
           ============================================================ */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={() => setIsPaused(false)}
          className="relative overflow-hidden rounded-3xl border border-white/12 bg-(--surface-contrast-elevated)/85 shadow-[0_24px_60px_rgba(0,0,0,0.45)] backdrop-blur-sm"
        >
          {/* Subtle Architectural Grid & #0175ED Ambient Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-50"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(148, 163, 184, 0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(148, 163, 184, 0.07) 1px, transparent 1px)",
              backgroundSize: "44px 44px",
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 42% 48%, rgba(1, 117, 237, 0.2) 0%, rgba(1, 117, 237, 0.05) 45%, transparent 72%)",
            }}
          />

          {/* Top Bar: Map View Toggle + Live DMS Coordinates */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-4 py-3.5 sm:px-6">
            <div
              role="tablist"
              aria-label="Map coverage view"
              className="inline-flex items-center rounded-full border border-white/12 bg-white/[0.04] p-1"
            >
              <button
                type="button"
                role="tab"
                aria-selected={mapMode === "pakistan"}
                onClick={() => setMapMode("pakistan")}
                className={`cursor-pointer rounded-full px-2.5 py-1.5 text-[10px] font-semibold transition-all duration-200 sm:px-3.5 sm:text-xs ${
                  mapMode === "pakistan"
                    ? "bg-[#0175ED] text-white shadow-[0_4px_14px_rgba(1,117,237,0.4)]"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                Pakistan &amp; Global
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mapMode === "peshawar"}
                onClick={() => setMapMode("peshawar")}
                className={`cursor-pointer rounded-full px-2.5 py-1.5 text-[10px] font-semibold transition-all duration-200 sm:px-3.5 sm:text-xs ${
                  mapMode === "peshawar"
                    ? "bg-[#0175ED] text-white shadow-[0_4px_14px_rgba(1,117,237,0.4)]"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                Peshawar Zones
              </button>
            </div>

            {/* Live GPS DMS Readout */}
            <div className="flex min-w-0 flex-1 items-center justify-end gap-2.5 text-right sm:min-w-[152px] sm:flex-none">
              <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#3898FF] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#0175ED]" />
              </span>
              <div className="font-mono text-[10px] leading-tight tracking-[0.12em] text-slate-400 tabular-nums sm:text-[11px]">
                <p>{activeDms.lat}</p>
                <p>{activeDms.lon}</p>
              </div>
            </div>
          </div>

          {/* Main Stage: Vector Map + Vertical Tick-Ruler Zone Selector */}
          <div className="relative z-10 grid grid-cols-1 items-center gap-2 px-3 py-4 sm:px-5 sm:py-5 md:grid-cols-[1fr_188px]">
            {/* Map SVG Canvas */}
            <div className="relative mx-auto w-full max-w-[460px] md:max-w-none">
              <svg
                viewBox={MAP_VIEWBOX}
                className="h-auto w-full overflow-visible"
                role="img"
                aria-label={
                  mapMode === "pakistan"
                    ? "Interactive map of Pakistan highlighting Orvix Studio service locations"
                    : "Interactive map of Peshawar commercial and academic zones served by Orvix Studio"
                }
              >
                <defs>
                  {/* Active Region Clipped Gradient */}
                  <linearGradient id="orvix-region-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#0175ED" stopOpacity="0.62" />
                    <stop offset="52%" stopColor="#0B4DB8" stopOpacity="0.38" />
                    <stop offset="100%" stopColor="#3898FF" stopOpacity="0.54" />
                  </linearGradient>

                  <radialGradient id="orvix-region-spot" cx="50%" cy="45%" r="65%">
                    <stop offset="0%" stopColor="#60A5FA" stopOpacity="0.55" />
                    <stop offset="65%" stopColor="#0175ED" stopOpacity="0.26" />
                    <stop offset="100%" stopColor="#0175ED" stopOpacity="0.08" />
                  </radialGradient>

                  {/* Architectural Topographic Dot Pattern */}
                  <pattern
                    id="orvix-map-dots"
                    width="12"
                    height="12"
                    patternUnits="userSpaceOnUse"
                  >
                    <circle cx="2" cy="2" r="1.05" fill="#60A5FA" fillOpacity="0.45" />
                  </pattern>

                  {/* Diagonal Blueprint Hatch Pattern */}
                  <pattern
                    id="orvix-map-hatch"
                    width="10"
                    height="10"
                    patternTransform="rotate(35)"
                    patternUnits="userSpaceOnUse"
                  >
                    <line
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="10"
                      stroke="#3898FF"
                      strokeWidth="1"
                      strokeOpacity="0.22"
                    />
                  </pattern>

                  {/* ClipPath for active Pakistan province(s) */}
                  <clipPath id="orvix-pak-active-clip">
                    {activeClipPaths.map((prov) => (
                      <path key={prov.iso} d={prov.d} />
                    ))}
                  </clipPath>

                  {/* ClipPath for active Peshawar sector */}
                  <clipPath id="orvix-pesh-active-clip">
                    <path d={activePeshawarHub.sectorPath} />
                  </clipPath>
                </defs>

                {mapMode === "pakistan" ? (
                  <g key="pakistan-layer" className="animate-map-reveal">
                    {/* Base Administrative Polygons */}
                    {PAKISTAN_PROVINCES.map((prov) => {
                      const isActive = activeNationalZone.highlightProvinces.includes(prov.iso);
                      return (
                        <path
                          key={prov.iso}
                          d={prov.d}
                          onClick={() => {
                            const zoneId = PROVINCE_TO_ZONE[prov.iso];
                            const idx = NATIONAL_ZONES.findIndex((z) => z.id === zoneId);
                            if (idx >= 0) handleSelectNationalZone(idx);
                          }}
                          className="cursor-pointer transition-all duration-300"
                          fill={
                            isActive
                              ? "rgba(1, 117, 237, 0.14)"
                              : "rgba(255, 255, 255, 0.03)"
                          }
                          stroke={isActive ? "#3898FF" : "rgba(148, 163, 184, 0.28)"}
                          strokeWidth={isActive ? 1.85 : 1}
                          strokeLinejoin="round"
                        />
                      );
                    })}

                    {/* Clipped Visual Fill inside Active Province(s) */}
                    <g
                      key={activeNationalZone.id}
                      clipPath="url(#orvix-pak-active-clip)"
                      className="pointer-events-none animate-map-reveal"
                    >
                      <rect x="0" y="0" width="660" height="600" fill="url(#orvix-region-grad)" />
                      <rect x="0" y="0" width="660" height="600" fill="url(#orvix-map-dots)" />
                      <rect x="0" y="0" width="660" height="600" fill="url(#orvix-map-hatch)" />
                      <circle
                        cx={activePrimaryCity.x}
                        cy={activePrimaryCity.y}
                        r={55}
                        fill="url(#orvix-region-spot)"
                      />
                      <circle
                        cx={activePrimaryCity.x}
                        cy={activePrimaryCity.y}
                        r={95}
                        fill="none"
                        stroke="#FFFFFF"
                        strokeOpacity={0.3}
                        strokeWidth={1}
                        strokeDasharray="4 4"
                      />
                      <circle
                        cx={activePrimaryCity.x}
                        cy={activePrimaryCity.y}
                        r={145}
                        fill="none"
                        stroke="#60A5FA"
                        strokeOpacity={0.45}
                        strokeWidth={1}
                      />
                    </g>

                    {/* Active Province Crisp Outline Stroke */}
                    {activeClipPaths.map((prov) => (
                      <path
                        key={`stroke-${prov.iso}`}
                        d={prov.d}
                        fill="none"
                        stroke="#3898FF"
                        strokeWidth={1.9}
                        strokeLinejoin="round"
                        className="pointer-events-none"
                      />
                    ))}

                    {/* Connection Arcs from Peshawar HQ to Active Target(s) */}
                    {!activeNationalZone.isGlobal &&
                      activeNationalZone.primaryCityId !== "peshawar" && (
                        <path
                          d={buildArcPath(
                            peshawarCity.x,
                            peshawarCity.y,
                            activePrimaryCity.x,
                            activePrimaryCity.y
                          )}
                          fill="none"
                          stroke="#3898FF"
                          strokeWidth={2}
                          strokeDasharray="6 6"
                          strokeLinecap="round"
                          className="pointer-events-none animate-map-dash"
                        />
                      )}

                    {activeNationalZone.secondaryCityIds?.map((cityId) => {
                      const sec = PAKISTAN_CITIES.find((c) => c.id === cityId);
                      if (!sec) return null;
                      return (
                        <path
                          key={`sec-arc-${cityId}`}
                          d={buildArcPath(peshawarCity.x, peshawarCity.y, sec.x, sec.y)}
                          fill="none"
                          stroke="#3898FF"
                          strokeWidth={1.4}
                          strokeOpacity={0.7}
                          strokeDasharray="4 5"
                          className="pointer-events-none animate-map-dash"
                        />
                      );
                    })}

                    {/* Outbound International Arcs when Global Remote is active */}
                    {activeNationalZone.isGlobal &&
                      GLOBAL_ARCS.map((arc) => (
                        <g key={arc.label} className="pointer-events-none">
                          <path
                            d={`M ${peshawarCity.x} ${peshawarCity.y} Q ${arc.ctrlX} ${arc.ctrlY} ${arc.endX} ${arc.endY}`}
                            fill="none"
                            stroke="#3898FF"
                            strokeWidth={1.75}
                            strokeDasharray="5 5"
                            className="animate-map-dash"
                          />
                          <circle cx={arc.endX} cy={arc.endY} r={4} fill="#3898FF" />
                          <text
                            x={arc.endX}
                            y={arc.endY - 10}
                            textAnchor="middle"
                            fontSize="9.5"
                            fontWeight="600"
                            fill="#60A5FA"
                            className="font-mono uppercase tracking-wider"
                          >
                            {arc.label}
                          </text>
                        </g>
                      ))}

                    {/* City Location Pins */}
                    {PAKISTAN_CITIES.map((city) => {
                      const isPrimary = activeNationalZone.primaryCityId === city.id;
                      const isSecondary =
                        activeNationalZone.secondaryCityIds?.includes(city.id) ?? false;
                      const isHQ = city.id === "peshawar";
                      const targetZoneIdx = NATIONAL_ZONES.findIndex(
                        (z) =>
                          z.primaryCityId === city.id ||
                          z.secondaryCityIds?.includes(city.id)
                      );

                      const labelOffsetY =
                        city.id === "rawalpindi"
                          ? 18
                          : city.id === "islamabad"
                            ? -14
                            : city.id === "peshawar"
                              ? -15
                              : 16;
                      const labelOffsetX =
                        city.id === "rawalpindi"
                          ? 12
                          : city.id === "islamabad"
                            ? 14
                            : city.id === "faisalabad" && !isPrimary
                              ? -8
                              : city.id === "lahore" && !isPrimary
                                ? 8
                                : 0;
                      const labelAnchor =
                        city.id === "faisalabad" && !isPrimary
                          ? "end"
                          : labelOffsetX > 0
                            ? "start"
                            : "middle";

                      return (
                        <g
                          key={city.id}
                          onClick={() => {
                            if (targetZoneIdx >= 0) handleSelectNationalZone(targetZoneIdx);
                          }}
                          className="cursor-pointer"
                        >
                          {!isPrimary && (
                            <>
                              <circle
                                cx={city.x}
                                cy={city.y}
                                r={isSecondary ? 11 : 8}
                                fill="#3898FF"
                                fillOpacity={isSecondary ? 0.24 : 0.16}
                              />
                              <circle
                                cx={city.x}
                                cy={city.y}
                                r={isSecondary || isHQ ? 4.8 : 3.8}
                                fill={isSecondary || isHQ ? "#3898FF" : "#94A3B8"}
                                stroke="#0B121F"
                                strokeWidth={1.5}
                              />
                            </>
                          )}

                          {isPrimary && (
                            <ActiveReticleBadge
                              x={city.x}
                              y={city.y}
                              ringText={
                                isHQ
                                  ? "ORVIX HQ • PESHAWAR • "
                                  : "ORVIX STUDIO • SERVING • "
                              }
                            />
                          )}

                          <text
                            x={city.x + labelOffsetX}
                            y={city.y + (isPrimary ? -32 : labelOffsetY)}
                            textAnchor={labelAnchor}
                            fontSize={isPrimary ? "11.5" : "9.5"}
                            fontWeight={isPrimary || isSecondary ? "700" : "500"}
                            fill={
                              isPrimary
                                ? "#FFFFFF"
                                : isSecondary
                                  ? "#60A5FA"
                                  : "#94A3B8"
                            }
                            className="pointer-events-none select-none font-sans"
                          >
                            {city.name}
                          </text>
                        </g>
                      );
                    })}
                  </g>
                ) : (
                  <g key="peshawar-layer" className="animate-map-reveal">
                    {/* Peshawar Metro Outer Boundary */}
                    <path
                      d={PESHAWAR_METRO_OUTLINE}
                      fill="rgba(255, 255, 255, 0.03)"
                      stroke="rgba(148, 163, 184, 0.28)"
                      strokeWidth={1.25}
                      strokeLinejoin="round"
                    />

                    {/* Voronoi Commercial & Academic Sectors */}
                    {PESHAWAR_HUBS.map((hub, idx) => {
                      const isActive = idx === peshawarIndex;
                      return (
                        <path
                          key={`sector-${hub.id}`}
                          d={hub.sectorPath}
                          onClick={() => handleSelectPeshawarHub(idx)}
                          className="cursor-pointer transition-all duration-300"
                          fill={isActive ? "rgba(1, 117, 237, 0.14)" : "transparent"}
                          stroke={isActive ? "#3898FF" : "rgba(148, 163, 184, 0.16)"}
                          strokeWidth={isActive ? 1.75 : 1}
                        />
                      );
                    })}

                    {/* Clipped Visual Fill Inside Active Peshawar Zone */}
                    <g
                      key={activePeshawarHub.id}
                      clipPath="url(#orvix-pesh-active-clip)"
                      className="pointer-events-none animate-map-reveal"
                    >
                      <rect x="0" y="0" width="660" height="600" fill="url(#orvix-region-grad)" />
                      <rect x="0" y="0" width="660" height="600" fill="url(#orvix-map-dots)" />
                      <circle
                        cx={activePeshawarHub.x}
                        cy={activePeshawarHub.y}
                        r={72}
                        fill="url(#orvix-region-spot)"
                      />
                      <circle
                        cx={activePeshawarHub.x}
                        cy={activePeshawarHub.y}
                        r={105}
                        fill="none"
                        stroke="#FFFFFF"
                        strokeOpacity={0.3}
                        strokeWidth={1}
                        strokeDasharray="4 4"
                      />
                    </g>

                    {/* Active Sector Highlight Stroke */}
                    <path
                      d={activePeshawarHub.sectorPath}
                      fill="none"
                      stroke="#3898FF"
                      strokeWidth={1.85}
                      className="pointer-events-none"
                    />

                    {/* Real GPS-Projected Peshawar Arterial Corridors */}
                    <g className="pointer-events-none" fill="none" strokeLinecap="round">
                      <path
                        d={PESHAWAR_ROADS.eastWestSpine}
                        stroke="rgba(148, 163, 184, 0.35)"
                        strokeWidth={2.5}
                      />
                      <path
                        d={PESHAWAR_ROADS.ringRoadArc}
                        stroke="rgba(148, 163, 184, 0.3)"
                        strokeWidth={2}
                        strokeDasharray="5 4"
                      />
                      <path
                        d={PESHAWAR_ROADS.warsakSpur}
                        stroke="rgba(148, 163, 184, 0.3)"
                        strokeWidth={2}
                      />
                      <path
                        d={PESHAWAR_ROADS.hayatabadLoop}
                        stroke="rgba(148, 163, 184, 0.3)"
                        strokeWidth={2}
                      />
                    </g>

                    {/* Subtle Peshawar Corridor Watermark */}
                    <text
                      x="330"
                      y="76"
                      textAnchor="middle"
                      fontSize="10"
                      fontWeight="600"
                      letterSpacing="2.4"
                      fill="#94A3B8"
                      className="pointer-events-none font-mono uppercase"
                    >
                      PESHAWAR METROPOLITAN CORRIDORS
                    </text>

                    {/* Peshawar 7 Hub Markers */}
                    {PESHAWAR_HUBS.map((hub, idx) => {
                      const isActive = idx === peshawarIndex;
                      return (
                        <g
                          key={hub.id}
                          onClick={() => handleSelectPeshawarHub(idx)}
                          className="cursor-pointer"
                        >
                          {!isActive && (
                            <>
                              <circle
                                cx={hub.x}
                                cy={hub.y}
                                r={9}
                                fill="#3898FF"
                                fillOpacity={0.18}
                              />
                              <circle
                                cx={hub.x}
                                cy={hub.y}
                                r={4.5}
                                fill="#3898FF"
                                stroke="#0B121F"
                                strokeWidth={1.5}
                              />
                            </>
                          )}

                          {isActive && (
                            <ActiveReticleBadge
                              x={hub.x}
                              y={hub.y}
                              ringText="PESHAWAR • ON-SITE HUB • "
                            />
                          )}

                          <text
                            x={hub.x}
                            y={hub.y + (isActive ? -32 : 17)}
                            textAnchor="middle"
                            fontSize={isActive ? "11.5" : "9.5"}
                            fontWeight={isActive ? "700" : "500"}
                            fill={isActive ? "#FFFFFF" : "#CBD5E1"}
                            className="pointer-events-none select-none font-sans"
                          >
                            {hub.name}
                          </text>
                        </g>
                      );
                    })}
                  </g>
                )}
              </svg>
            </div>

            {/* ========================================================
                RIGHT RAIL: Vertical Tick-Scale "CHOOSE ZONE" Selector
               ======================================================== */}
            <div className="border-t border-white/10 pt-4 md:border-t-0 md:border-l md:pl-4 md:pt-0">
              <p className="mb-3 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-400">
                {mapMode === "pakistan" ? "Choose Zone" : "Peshawar Hubs"}
              </p>

              <div className="grid min-h-[156px] grid-cols-2 content-start gap-1.5 md:min-h-0 md:grid-cols-1 md:gap-1">
                {mapMode === "pakistan"
                  ? NATIONAL_ZONES.map((zone, idx) => {
                      const isActive = idx === nationalIndex;
                      return (
                        <button
                          key={zone.id}
                          type="button"
                          onClick={() => handleSelectNationalZone(idx)}
                          onMouseEnter={() => handleSelectNationalZone(idx)}
                          aria-pressed={isActive}
                          className="group relative flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-2 py-2 text-left transition-colors duration-200 hover:bg-white/[0.06]"
                        >
                          <span
                            className="hidden md:flex flex-col items-start gap-[3px]"
                            aria-hidden="true"
                          >
                            <span className="h-px w-1.5 bg-white/20" />
                            <span
                              className={`h-[2px] rounded-full transition-all duration-300 ${
                                isActive
                                  ? "w-4 bg-[#3898FF]"
                                  : "w-2 bg-white/25 group-hover:w-3 group-hover:bg-[#3898FF]/70"
                              }`}
                            />
                            <span className="h-px w-1.5 bg-white/20" />
                          </span>

                          <span
                            className={`text-xs transition-all duration-200 sm:text-[13px] ${
                              isActive
                                ? "font-bold text-white"
                                : "font-medium text-slate-400 group-hover:text-white"
                            }`}
                          >
                            {zone.label}
                          </span>
                        </button>
                      );
                    })
                  : PESHAWAR_HUBS.map((hub, idx) => {
                      const isActive = idx === peshawarIndex;
                      return (
                        <button
                          key={hub.id}
                          type="button"
                          onClick={() => handleSelectPeshawarHub(idx)}
                          onMouseEnter={() => handleSelectPeshawarHub(idx)}
                          aria-pressed={isActive}
                          className="group relative flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-2 py-1.5 text-left transition-colors duration-200 hover:bg-white/[0.06]"
                        >
                          <span
                            className="hidden md:flex flex-col items-start gap-[2.5px]"
                            aria-hidden="true"
                          >
                            <span className="h-px w-1.5 bg-white/20" />
                            <span
                              className={`h-[2px] rounded-full transition-all duration-300 ${
                                isActive
                                  ? "w-4 bg-[#3898FF]"
                                  : "w-2 bg-white/25 group-hover:w-3 group-hover:bg-[#3898FF]/70"
                              }`}
                            />
                            <span className="h-px w-1.5 bg-white/20" />
                          </span>

                          <span
                            className={`text-xs transition-all duration-200 ${
                              isActive
                                ? "font-bold text-white"
                                : "font-medium text-slate-400 group-hover:text-white"
                            }`}
                          >
                            {hub.name}
                          </span>
                        </button>
                      );
                    })}
              </div>
            </div>
          </div>

          {/* Bottom Active Location Details Drawer (Fixed height prevents layout shift across zones) */}
          <div className="relative z-10 min-h-[268px] border-t border-white/10 bg-white/[0.03] px-4 py-4 sm:h-[208px] sm:min-h-[208px] sm:px-6">
            {mapMode === "pakistan" ? (
              <div className="flex flex-col gap-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <GlossyContactIcon
                      icon={activeNationalZone.isGlobal ? "globe" : "location"}
                      size="sm"
                    />
                    <div>
                      <h3 className="text-sm font-bold text-white">
                        {activeNationalZone.label}
                      </h3>
                    </div>
                    <span className="rounded-full border border-[#0175ED]/40 bg-[#0175ED]/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-sky-300">
                      {activeNationalZone.badge}
                    </span>
                  </div>

                  {activeNationalZone.id === "peshawar-kpk" ? (
                    <button
                      type="button"
                      onClick={() => setMapMode("peshawar")}
                      className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-[#3898FF] transition hover:text-white"
                    >
                      <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Explore 7 Peshawar Zones</span>
                      <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    </button>
                  ) : (
                    <span className="font-mono text-[11px] text-slate-400">
                      {activeNationalZone.deliveryMode}
                    </span>
                  )}
                </div>

                <p className="text-xs leading-5 text-slate-300">
                  {activeNationalZone.summary}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {activeNationalZone.areas.map((area) => {
                    const peshIdx = PESHAWAR_HUBS.findIndex((h) => h.name === area);
                    if (peshIdx >= 0) {
                      return (
                        <button
                          key={area}
                          type="button"
                          onClick={() => handleSelectPeshawarHub(peshIdx)}
                          className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-white/12 bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium text-slate-200 transition hover:border-[#3898FF]/70 hover:text-white"
                        >
                          <MapPin className="h-2.5 w-2.5 text-[#3898FF]" aria-hidden="true" />
                          {area}
                        </button>
                      );
                    }
                    return (
                      <span
                        key={area}
                        className="inline-flex items-center gap-1 rounded-lg border border-white/12 bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium text-slate-300"
                      >
                        <Globe2 className="h-2.5 w-2.5 text-[#3898FF]" aria-hidden="true" />
                        {area}
                      </span>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="flex flex-col gap-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <GlossyContactIcon icon="location" size="sm" />
                    <h3 className="text-sm font-bold text-white">
                      {activePeshawarHub.name}, Peshawar
                    </h3>
                    <span className="rounded-full border border-[#0175ED]/40 bg-[#0175ED]/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-sky-300">
                      {activePeshawarHub.tag}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setMapMode("pakistan")}
                    className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-[#3898FF] transition hover:text-white"
                  >
                    <span>View National Map</span>
                    <ArrowRight className="h-3 w-3" aria-hidden="true" />
                  </button>
                </div>

                <p className="text-xs leading-5 text-slate-300">
                  {activePeshawarHub.description}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
