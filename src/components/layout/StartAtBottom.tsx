'use client';

import { useLayoutEffect } from 'react';

export function StartAtBottom() {
  useLayoutEffect(() => {
    if (window.location.hash) return;

    const root = document.documentElement;
    const previousBehavior = root.style.scrollBehavior;
    const previousRestoration = window.history.scrollRestoration;

    root.style.scrollBehavior = 'auto';
    window.history.scrollRestoration = 'manual';

    let frame1 = 0;
    let frame2 = 0;
    let userInteracted = false;
    const markInteraction = () => {
      userInteracted = true;
    };

    window.addEventListener('wheel', markInteraction, { once: true, passive: true });
    window.addEventListener('touchstart', markInteraction, { once: true, passive: true });
    window.addEventListener('keydown', markInteraction, { once: true });

    frame1 = requestAnimationFrame(() => {
      frame2 = requestAnimationFrame(() => {
        if (!userInteracted) {
          const maxY = Math.max(0, root.scrollHeight - window.innerHeight);
          window.scrollTo(0, maxY);
        }
      });
    });

    return () => {
      cancelAnimationFrame(frame1);
      cancelAnimationFrame(frame2);
      window.removeEventListener('wheel', markInteraction);
      window.removeEventListener('touchstart', markInteraction);
      window.removeEventListener('keydown', markInteraction);
      root.style.scrollBehavior = previousBehavior;
      window.history.scrollRestoration = previousRestoration;
    };
  }, []);

  return null;
}

