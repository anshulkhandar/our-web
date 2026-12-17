'use client';

/*
 * Adapted from 21st.dev Orbit Hero by floo.design (MIT License)
 * https://docs.21st.dev/@floodesign/components/orbit-cards-hero
 * Refactored to fit inside GlassSectionCard with a central R3F media slot.
 */

import React from 'react';

export type OrbitHeroProps = {
  brand?: string;
  titleLine1?: string;
  titleLine2?: string;
  subtitle?: string;
  primaryCta?: string;
  secondaryCta?: string;
  ringSeconds?: number;
  centerMedia?: React.ReactNode;
  onSelectTile?: (label: string) => void;
};

const ORBIT_TILES = [
  { id: 'c1', label: 'Concept 01', angle: 0, gradient: 'from-[#e94f86]/40 to-[#21131f]/80' },
  { id: 'c2', label: 'Concept 02', angle: 60, gradient: 'from-[#f3a7c4]/35 to-[#181018]/85' },
  { id: 'c3', label: 'Concept 03', angle: 120, gradient: 'from-[#ebcb63]/30 to-[#21131f]/85' },
  { id: 'c4', label: 'Concept 04', angle: 180, gradient: 'from-[#e94f86]/35 to-[#141016]/85' },
  { id: 'c5', label: 'Concept 05', angle: 240, gradient: 'from-[#f3a7c4]/30 to-[#21131f]/80' },
  { id: 'c6', label: 'Concept 06', angle: 300, gradient: 'from-[#ebcb63]/25 to-[#18121a]/85' },
];

export function OrbitHero({
  ringSeconds = 52,
  centerMedia,
  onSelectTile,
}: OrbitHeroProps) {
  return (
    <div className="relative flex h-[360px] w-full items-center justify-center sm:h-[440px] lg:h-[500px]">
      {/* Rotating circular badge */}
      <div
        aria-hidden="true"
        className="animate-spin-slow pointer-events-none absolute right-2 top-2 z-20 flex h-24 w-24 items-center justify-center rounded-full border border-[#F3A7C4]/30 bg-black/30 backdrop-blur-md"
      >
        <svg viewBox="0 0 100 100" className="h-full w-full">
          <defs>
            <path
              id="orbitBadgeCircle"
              d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
            />
          </defs>
          <text className="fill-[#F7F3F5]/80 text-[8.5px] font-semibold uppercase tracking-[0.22em]">
            <textPath href="#orbitBadgeCircle">3D • MOTION • VISUALS •</textPath>
          </text>
        </svg>
        <span className="absolute text-xs text-[#EBCB63]">✦</span>
      </div>

      {/* SVG Connector Lines */}
      <svg
        aria-hidden="true"
        viewBox="0 0 400 400"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-45"
      >
        <circle
          cx="200"
          cy="200"
          r="150"
          fill="none"
          stroke="rgba(243, 167, 196, 0.25)"
          strokeWidth="1"
          strokeDasharray="6 6"
        />
        <circle
          cx="200"
          cy="200"
          r="112"
          fill="none"
          stroke="rgba(235, 203, 99, 0.22)"
          strokeWidth="1"
        />
      </svg>

      {/* Central 3D Sculpture Slot */}
      <div className="relative z-10 h-56 w-56 sm:h-64 sm:w-64 lg:h-72 lg:w-72">
        {centerMedia}
      </div>

      {/* Orbiting curved glass project tiles */}
      <div
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
        style={{
          animation: `spin-slow ${ringSeconds}s linear infinite`,
        }}
      >
        {ORBIT_TILES.map((tile, idx) => {
          const rad = (tile.angle * Math.PI) / 180;
          const radius = 155;
          const x = Math.cos(rad) * radius;
          const y = Math.sin(rad) * radius * 0.65;
          return (
            <button
              key={tile.id}
              type="button"
              onClick={() => onSelectTile?.(tile.label)}
              style={{
                transform: `translate3d(${x}px, ${y}px, 0)`,
              }}
              className={`pointer-events-auto absolute flex h-16 w-20 flex-col justify-between rounded-2xl border border-white/25 bg-gradient-to-br ${tile.gradient} p-2 text-left shadow-xl backdrop-blur-md transition hover:scale-110 hover:border-[#F3A7C4]/70 focus:outline-none focus:ring-2 focus:ring-[#F3A7C4] sm:h-20 sm:w-24 ${
                idx % 2 === 1 ? 'hidden sm:flex' : 'flex'
              }`}
            >
              <span className="text-[9px] font-semibold uppercase tracking-widest text-[#F3A7C4]">
                3D
              </span>
              <span className="text-[10px] font-medium text-[#F7F3F5]">{tile.label}</span>
            </button>
          );
        })}
      </div>

      {/* Floating note cards */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-2 top-6 z-20 hidden rounded-xl border border-white/20 bg-white/10 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#F7F3F5] backdrop-blur-md sm:block"
      >
        3D MODELLING &amp; SCULPTING
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-6 left-6 z-20 hidden rounded-xl border border-white/20 bg-white/10 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#EBCB63] backdrop-blur-md sm:block"
      >
        PRODUCT VISUALISATION
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-8 right-4 z-20 hidden rounded-xl border border-white/20 bg-white/10 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#F3A7C4] backdrop-blur-md sm:block"
      >
        MOTION GRAPHICS
      </div>
    </div>
  );
}

