'use client';

/*
 * Adapted from 21st.dev Edge Blur Marquee Hero by Cycloto (MIT License)
 * https://docs.21st.dev/@cycloto/components/edge-blur-marquee-hero
 * Refactored to fit inside GlassSectionCard without nested 100vh sizing.
 */

import React, { useRef, useState } from 'react';
import { VideoFrameItem } from '@/data/video-marquee';

export type EdgeBlurMarqueeHeroProps = {
  rowImages: VideoFrameItem[][];
  headline?: string;
  subheadline?: string;
  buttonText?: string;
  onButtonClick?: () => void;
};

export default function EdgeBlurMarqueeHero({
  rowImages,
  headline = 'STORIES IN MOTION.',
  subheadline = 'From concept to final cut — we create visuals that tell powerful stories.',
  buttonText = 'Watch our work',
  onButtonClick,
}: EdgeBlurMarqueeHeroProps) {
  const [dragOffset, setDragOffset] = useState(0);
  const dragging = useRef(false);
  const startX = useRef(0);

  const handlePointerDown = (e: React.PointerEvent) => {
    dragging.current = true;
    startX.current = e.clientX - dragOffset;
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!dragging.current) return;
    setDragOffset((e.clientX - startX.current) * 0.45);
  };

  const handlePointerUp = () => {
    dragging.current = false;
    setDragOffset(0);
  };

  return (
    <div
      className="relative h-full w-full overflow-hidden rounded-2xl bg-[#111116] select-none"
      style={{ touchAction: 'pan-y' }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
    >
      {/* Three endless image rows */}
      <div
        className="flex h-full flex-col justify-center gap-3.5 py-4 transition-transform duration-300 ease-out"
        style={{ transform: `translate3d(${dragOffset}px, 0, 0)` }}
      >
        {rowImages.map((row, rowIdx) => {
          const reverse = rowIdx % 2 === 1;
          const duplicated = [...row, ...row];
          return (
            <div key={rowIdx} className="relative flex w-full overflow-hidden">
              <div
                className="flex gap-4 whitespace-nowrap"
                style={{
                  animation: `${
                    reverse ? 'marquee-row-right' : 'marquee-row-left'
                  } ${28 + rowIdx * 4}s linear infinite`,
                }}
              >
                {duplicated.map((item, idx) => (
                  <div
                    key={`${item.id}-${idx}`}
                    aria-label={item.alt}
                    className={`relative flex h-28 w-44 shrink-0 flex-col justify-between overflow-hidden rounded-2xl border border-[#EBCB63]/20 bg-gradient-to-br ${item.tone} p-3 shadow-lg sm:h-32 sm:w-52`}
                  >
                    <div className="flex items-center justify-between text-[9px] font-semibold uppercase tracking-widest text-[#EBCB63]/80">
                      <span>{item.label}</span>
                      <span>● REC</span>
                    </div>
                    <div className="text-[10px] text-[#F7F3F5]/65">{item.alt}</div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Edge blur & warm amber/pink vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(90deg, #111116 0%, transparent 18%, transparent 82%, #111116 100%)',
        }}
      />

      {/* Center backdrop + headline */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center p-4">
        <div className="pointer-events-auto flex max-w-md flex-col items-center rounded-3xl border border-[#EBCB63]/25 bg-[#111116]/85 px-6 py-5 text-center shadow-2xl backdrop-blur-md">
          <h3 className="text-xl font-extrabold tracking-tight text-[#FFF4F7] sm:text-2xl">
            {headline}
          </h3>
          <p className="mt-1.5 text-xs text-[#D4C8CE] sm:text-sm">{subheadline}</p>
          {onButtonClick && (
            <button
              type="button"
              onClick={onButtonClick}
              className="mt-4 rounded-full bg-[#EBCB63] px-5 py-2 text-xs font-bold uppercase tracking-[0.16em] text-[#15110A] transition hover:bg-[#f6dc84] focus:outline-none focus:ring-2 focus:ring-white"
            >
              {buttonText}
            </button>
          )}
        </div>
      </div>

      <style jsx>{`
        @keyframes marquee-row-left {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        @keyframes marquee-row-right {
          0% {
            transform: translateX(-50%);
          }
          100% {
            transform: translateX(0%);
          }
        }
        @media (prefers-reduced-motion: reduce) {
          div {
            animation: none !important;
          }
        }
      `}</style>
    </div>
  );
}

