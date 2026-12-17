'use client';

import { useEffect } from 'react';
import { SakuraRain } from 'sakura-rain';

export function SakuraEffects() {
  useEffect(() => {
    const isMobile = window.matchMedia('(max-width: 760px)').matches;
    const isTablet = window.matchMedia('(max-width: 1199px)').matches;

    const rain = new SakuraRain({
      count: isMobile ? 34 : isTablet ? 68 : 115,
      speed: 0.75,
      wind: 0.16,
      size: isMobile ? [14, 28] : isTablet ? [16, 34] : [18, 40],
      colors: ['#F7C4D3', '#F0A2BD', '#FFF0F4', '#D982A2'],
      opacity: [0.48, 0.88],
      zIndex: 15,
      interactive: true,
      respectReducedMotion: true,
      autoStart: true,
    });

    return () => rain.destroy();
  }, []);

  return null;
}
