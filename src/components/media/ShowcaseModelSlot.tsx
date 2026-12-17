import React from 'react';
import { Box } from 'lucide-react';

/*
 * ShowcaseModelSlot
 * Future replacement: drop a GLB/GLTF 3D sculpture at /public/media/models/3d-showcase.glb
 * and pass a Three.js/R3F scene via `children` or `src`.
 */
type ShowcaseModelSlotProps = {
  src?: string;
  children?: React.ReactNode;
};

export function ShowcaseModelSlot({ children }: ShowcaseModelSlotProps) {
  if (children) {
    return <div className="relative h-full w-full">{children}</div>;
  }

  return (
    <div className="relative flex h-full w-full items-center justify-center rounded-full border border-[#F2B7CA]/35 bg-gradient-to-br from-[#382936]/75 via-[#241923]/85 to-[#171318]/90 p-6 shadow-[0_24px_70px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.16)] backdrop-blur-xl">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3 rounded-full border border-[#D7BF79]/25"
      />
      <div className="flex flex-col items-center text-center">
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl border border-[#F2B7CA]/30 bg-white/5 text-[#F2B7CA]">
          <Box className="h-6 w-6" />
        </div>
        <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#FFFCFA]/90">
          YOUR 3D ASSET HERE
        </span>
        <span className="mt-1 text-[10px] tracking-[0.14em] text-[#A99DA4]">
          ( .GLB / .GLTF )
        </span>
      </div>
    </div>
  );
}

