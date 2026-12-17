'use client';

import React from 'react';
import { Play } from 'lucide-react';

export function VideoTimeline({ onPlay }: { onPlay: () => void }) {
  const waveformBars = [
    22, 40, 65, 35, 80, 55, 92, 48, 70, 30, 85, 60, 42, 76, 52, 90, 38, 64, 45, 78, 32, 58, 84, 40,
  ];

  return (
    <div className="mt-4 flex flex-col gap-3 rounded-2xl border border-[#EBCB63]/25 bg-black/50 p-3.5 backdrop-blur-md sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onPlay}
          aria-label="Open concept showreel gallery"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#EBCB63] text-[#15110A] transition hover:scale-105 focus:outline-none focus:ring-2 focus:ring-white"
        >
          <Play className="h-4 w-4 fill-current" />
        </button>
        <span className="font-mono text-xs text-[#EBCB63]">00:24 / 01:12</span>
      </div>

      {/* Thumbnail tracks with playhead */}
      <div className="relative flex flex-1 items-center gap-1.5 overflow-hidden rounded-xl border border-white/10 bg-white/5 px-2 py-1.5">
        {['CAM A', 'GRADE', 'SFX'].map((track, idx) => (
          <div
            key={track}
            className={`flex h-7 flex-1 items-center rounded-md px-2 text-[9px] font-semibold tracking-wider ${
              idx === 0
                ? 'bg-[#E94F86]/25 text-[#F3A7C4]'
                : idx === 1
                ? 'bg-[#EBCB63]/25 text-[#EBCB63]'
                : 'bg-white/10 text-[#B7AEB4]'
            }`}
          >
            {track}
          </div>
        ))}
        {/* Playhead */}
        <div
          aria-hidden="true"
          className="animate-playhead-sweep absolute bottom-0 top-0 w-0.5 bg-[#EBCB63] shadow-[0_0_8px_#EBCB63]"
        />
      </div>

      {/* Audio waveform */}
      <div aria-hidden="true" className="hidden h-8 items-center gap-0.5 sm:flex">
        {waveformBars.map((h, i) => (
          <span
            key={i}
            className="w-1 rounded-full bg-[#EBCB63]/75"
            style={{ height: `${Math.max(20, h)}%` }}
          />
        ))}
      </div>
    </div>
  );
}

