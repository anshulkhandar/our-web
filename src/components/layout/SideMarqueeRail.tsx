import React from 'react';

type SideMarqueeRailProps = {
  side: 'left' | 'right';
  text: string;
};

function RailChunk({ text, side }: { text: string; side: 'left' | 'right' }) {
  const items = Array.from({ length: 10 });
  return (
    <div className="flex shrink-0 flex-col items-center gap-8 pb-8">
      {items.map((_, idx) => (
        <div
          key={idx}
          className="flex items-center gap-5 whitespace-nowrap text-[10px] font-medium uppercase tracking-[0.28em] text-[#D5C8CE]/80"
          style={{
            writingMode: 'vertical-rl',
            transform: side === 'left' ? 'rotate(180deg)' : undefined,
          }}
        >
          <span>{text}</span>
          <span className="text-[#F2B7CA]">✦</span>
        </div>
      ))}
    </div>
  );
}

export function SideMarqueeRail({ side, text }: SideMarqueeRailProps) {
  const trackClass = side === 'left' ? 'side-rail-track-up' : 'side-rail-track-down';

  return (
    <aside
      aria-hidden="true"
      className={`animate-rail-in pointer-events-none fixed top-0 bottom-0 z-20 hidden w-8 overflow-hidden lg:flex items-start justify-center ${
        side === 'left' ? 'left-2' : 'right-2'
      }`}
    >
      <div className={`flex flex-col items-center ${trackClass}`}>
        <RailChunk text={text} side={side} />
        <RailChunk text={text} side={side} />
      </div>
    </aside>
  );
}
