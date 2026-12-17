'use client';

import { useEffect } from 'react';
import StringTune, {
  StringProgress,
  StringParallax,
  StringMagnetic,
  StringImpulse,
  StringSpotlight,
  StringSplit,
  StringResponsive,
  StringLazy,
  StringVideoAutoplay,
} from '@fiddle-digital/string-tune';

export function MotionRuntime() {
  useEffect(() => {
    const tune = StringTune.getInstance();

    tune.use(StringProgress);
    tune.use(StringParallax);
    tune.use(StringMagnetic);
    tune.use(StringImpulse);
    tune.use(StringSpotlight);
    tune.use(StringSplit);
    tune.use(StringResponsive);
    tune.use(StringLazy);
    tune.use(StringVideoAutoplay);

    const raf = requestAnimationFrame(() => {
      tune.start(60);
    });

    return () => {
      cancelAnimationFrame(raf);
      tune.destroy();
    };
  }, []);

  return null;
}

