const SECTION_INDEX: Record<string, number> = {
  '#section-founders': 0,
  '#section-web': 1,
  '#section-video': 2,
  '#section-3d': 3,
  '#section-hero': 4,
};

export function scrollToSection(selector: string) {
  if (typeof window === 'undefined') return;

  const isMobile = window.matchMedia('(max-width: 760px)').matches;
  const idx = SECTION_INDEX[selector];

  if (!isMobile && idx !== undefined) {
    const targetY = idx * window.innerHeight;
    window.scrollTo({ top: targetY, behavior: 'smooth' });
    return;
  }

  const target = document.querySelector(selector);
  if (target) {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
