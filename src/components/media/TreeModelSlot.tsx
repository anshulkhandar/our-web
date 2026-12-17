import React from 'react';

/*
 * TreeModelSlot
 * Future replacement: drop a GLB/GLTF cherry tree model at /public/media/models/cherry-tree.glb
 * and pass a Three.js/R3F scene via `children` or `src`.
 */
type TreeModelSlotProps = {
  src?: string;
  children?: React.ReactNode;
};

export function TreeModelSlot({ children }: TreeModelSlotProps) {
  if (children) {
    return <div className="relative h-full w-full">{children}</div>;
  }

  return (
    <div className="relative flex aspect-square w-full max-w-[440px] items-center justify-center rounded-full border border-[#D7BF79]/55 bg-gradient-to-br from-white/65 via-[#F8E8EE]/55 to-[#F2B7CA]/25 p-8 shadow-[0_20px_60px_rgba(217,111,152,0.14),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-md">
      {/* Inner fine rose ring */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 rounded-full border border-[#D96F98]/20"
      />

      <div className="flex flex-col items-center text-center">
        {/* Delicate botanical sakura tree emblem */}
        <svg
          aria-hidden="true"
          viewBox="0 0 80 80"
          className="mb-4 h-16 w-16 text-[#D96F98]/75"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path d="M40 68V40M40 46c-8-4-14-10-16-18M40 42c9-5 15-11 17-19M40 34c-4-7-3-14 0-20" />
          <circle cx="23" cy="25" r="5" fill="#F2B7CA" fillOpacity="0.55" />
          <circle cx="57" cy="21" r="5" fill="#F2B7CA" fillOpacity="0.55" />
          <circle cx="40" cy="14" r="6" fill="#D96F98" fillOpacity="0.45" />
          <circle cx="31" cy="19" r="4" fill="#F8E8EE" fillOpacity="0.8" />
          <circle cx="49" cy="18" r="4" fill="#F8E8EE" fillOpacity="0.8" />
        </svg>

        <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#171318]/80">
          TREE ASSET SLOT
        </span>
        <span className="mt-1.5 text-[11px] font-medium tracking-[0.14em] text-[#171318]/55">
          ( ADD YOUR 3D MODEL )
        </span>
      </div>
    </div>
  );
}

