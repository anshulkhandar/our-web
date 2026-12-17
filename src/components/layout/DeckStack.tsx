'use client';

import React, { useEffect, useRef } from 'react';

const SECTION_IDS = [
  'section-founders', // index 0 (top of page, scrollY = 0)
  'section-web',      // index 1
  'section-video',    // index 2
  'section-3d',       // index 3
  'section-hero',     // index 4 (bottom of page, initial view)
];

export function DeckStack({ children }: { children: React.ReactNode }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const updateDeck = () => {
      const isMobile = window.matchMedia('(max-width: 760px)').matches;
      const stages = SECTION_IDS.map((id) => document.getElementById(id));

      if (isMobile) {
        stages.forEach((el) => {
          if (!el) return;
          el.style.removeProperty('--deck-y');
          el.style.removeProperty('--deck-scale');
          el.style.removeProperty('--deck-opacity');
          el.style.removeProperty('--deck-bright');
          el.style.pointerEvents = 'auto';
        });
        return;
      }

      const vh = window.innerHeight || 900;
      const pos = Math.max(0, Math.min(4, window.scrollY / vh));

      stages.forEach((el, idx) => {
        if (!el) return;
        const delta = pos - idx;
        // delta == 0: this card is active
        // delta > 0 (0..1): user is below this card; card is above viewport waiting to come down
        // delta < 0 (-1..0): user scrolled up past this card; next card (idx - 1) is covering it

        let y = 0;
        let scale = 1;
        let opacity = 1;
        let bright = 1;
        let interactive = false;

        if (delta >= 0) {
          // Card is above or arriving from the top to cover the card below
          const enter = Math.min(1, delta);
          y = -enter * 108; // vh
          scale = 1 - enter * 0.04;
          opacity = enter >= 0.99 ? 0 : 1;
          bright = 1;
          interactive = delta < 0.25;
        } else {
          // Card is being covered by the incoming upper card (idx - 1)
          const cover = Math.min(1, -delta);
          y = 0; // stays pinned in place!
          scale = 1 - cover * 0.12;
          opacity = Math.max(0, 1 - cover * 1.15);
          bright = Math.max(0.25, 1 - cover * 0.75);
          interactive = cover < 0.25;
        }

        el.style.setProperty('--deck-y', `${y.toFixed(2)}vh`);
        el.style.setProperty('--deck-scale', scale.toFixed(4));
        el.style.setProperty('--deck-opacity', opacity.toFixed(4));
        el.style.setProperty('--deck-bright', bright.toFixed(4));
        el.style.pointerEvents = interactive ? 'auto' : 'none';
        el.setAttribute('data-active', interactive ? 'true' : 'false');
      });
    };

    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(updateDeck);
    };

    updateDeck();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <div ref={containerRef} className="deck-viewport">
      {children}
    </div>
  );
}

