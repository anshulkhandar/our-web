import React from 'react';

type SakuraBranchCornerProps = {
  position?: 'top-right' | 'top-left' | 'bottom-right';
  className?: string;
};

export function SakuraBranchCorner({
  position = 'top-right',
  className = '',
}: SakuraBranchCornerProps) {
  const posClass =
    position === 'top-left'
      ? 'left-0 top-0 -scale-x-100'
      : position === 'bottom-right'
      ? 'right-0 bottom-0 -scale-y-100'
      : 'right-0 top-0';

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 240 160"
      className={`pointer-events-none absolute z-10 h-32 w-48 opacity-85 sm:h-40 sm:w-60 ${posClass} ${className}`}
      fill="none"
    >
      {/* Branch */}
      <path
        d="M240 14C195 28 158 52 112 74C82 88 54 94 26 92"
        stroke="#4A323A"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M168 44C152 26 132 18 110 16"
        stroke="#4A323A"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M122 69C106 86 92 104 74 118"
        stroke="#4A323A"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* Blossoms */}
      {[
        { cx: 196, cy: 26, r: 9, fill: '#F2B7CA' },
        { cx: 175, cy: 38, r: 11, fill: '#F8E8EE' },
        { cx: 146, cy: 22, r: 8, fill: '#D96F98' },
        { cx: 112, cy: 17, r: 7, fill: '#F2B7CA' },
        { cx: 132, cy: 62, r: 10, fill: '#F2B7CA' },
        { cx: 98, cy: 82, r: 9, fill: '#F8E8EE' },
        { cx: 74, cy: 116, r: 8, fill: '#D96F98' },
        { cx: 46, cy: 92, r: 7, fill: '#F2B7CA' },
      ].map((b, i) => (
        <g key={i}>
          <circle cx={b.cx} cy={b.cy} r={b.r} fill={b.fill} fillOpacity="0.88" />
          <circle cx={b.cx} cy={b.cy} r={b.r * 0.28} fill="#D7BF79" />
        </g>
      ))}
    </svg>
  );
}

