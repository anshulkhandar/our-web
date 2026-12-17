'use client';

import React, { useRef } from 'react';
import dynamic from 'next/dynamic';
import { SectionStage } from '@/components/layout/SectionStage';
import { BlurText } from '@/components/ui/BlurText';
import { scrollToSection } from '@/lib/scroll';

const HeroTreeModel = dynamic(
  () => import('./HeroTreeModel').then((m) => m.HeroTreeModel),
  { ssr: false }
);

export function HeroSection() {
  const cardRef = useRef<HTMLElement>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const card = cardRef.current;
    if (!card || e.pointerType === 'touch') return;
    const rect = card.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;

    // Subtle, barely noticeable 3D depth shift
    card.style.setProperty('--hero-mx', `${(-nx * 14).toFixed(2)}px`);
    card.style.setProperty('--hero-my', `${(-ny * 10).toFixed(2)}px`);
    card.style.setProperty('--hero-rx', `${(ny * 1.4).toFixed(2)}deg`);
    card.style.setProperty('--hero-ry', `${(-nx * 1.8).toFixed(2)}deg`);
  };

  const handlePointerLeave = () => {
    const card = cardRef.current;
    if (!card) return;
    card.style.setProperty('--hero-mx', '0px');
    card.style.setProperty('--hero-my', '0px');
    card.style.setProperty('--hero-rx', '0deg');
    card.style.setProperty('--hero-ry', '0deg');
  };

  return (
    <SectionStage id="section-hero" stringId="stage-hero" variant="hero">
      <article
        ref={cardRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="hero-card section-card"
        data-scroll-card
      >
        {/* Layer 1: Subtle mouse-reactive 3D background + gentle ambient drift */}
        <div className="hero-bg-layer" aria-hidden="true">
          <div className="hero-bg-image animate-hero-ambient" />
        </div>
        {/* Darkened inner border vignette for 3D depth */}
        <div className="hero-vignette" aria-hidden="true" />

        {/* Layer 2: Large neon-glowing champagne-gold & rose self-drawing SVG halo */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-[1] hidden w-[56%] items-center justify-center lg:flex"
        >
          <div className="animate-halo-breathe relative flex h-[560px] w-[560px] items-center justify-center xl:h-[660px] xl:w-[660px]">
            <div
              className="absolute inset-0 rounded-full"
              style={{
                background:
                  'radial-gradient(circle, rgba(240, 162, 189, 0.42) 0%, rgba(229, 201, 149, 0.22) 45%, transparent 72%)',
              }}
            />
            <svg viewBox="0 0 500 500" className="h-full w-full -rotate-90 overflow-visible">
              <defs>
                <filter id="haloGlow" x="-40%" y="-40%" width="180%" height="180%">
                  <feGaussianBlur stdDeviation="10" result="blur1" />
                  <feGaussianBlur stdDeviation="4" result="blur2" />
                  <feMerge>
                    <feMergeNode in="blur1" />
                    <feMergeNode in="blur2" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>
              {/* Outer neon champagne-gold self-drawing ring */}
              <circle
                cx="250"
                cy="250"
                r="232"
                fill="none"
                stroke="#FFE3A8"
                strokeWidth="2.4"
                filter="url(#haloGlow)"
                className="animate-circle-draw"
                style={{ '--circumference': 1458, '--draw-delay': '0.6s' } as React.CSSProperties}
              />
              {/* Inner neon rose-pink self-drawing ring */}
              <circle
                cx="250"
                cy="250"
                r="194"
                fill="none"
                stroke="#FFB7D5"
                strokeWidth="1.8"
                filter="url(#haloGlow)"
                className="animate-circle-draw"
                style={{ '--circumference': 1219, '--draw-delay': '0.82s' } as React.CSSProperties}
              />
            </svg>
          </div>
        </div>

        {/* Layer 3: Full-bleed 3D Cherry Tree Canvas (no box clipping) */}
        <HeroTreeModel />

        {/* Layer 4 & 5: Foreground layout */}
        <div className="relative z-[4] flex h-full min-h-[inherit] flex-col justify-between px-7 py-8 sm:px-12 sm:py-10 lg:px-[6.5%] lg:py-12">
          <div className="flex flex-1 flex-col items-start justify-center gap-8 lg:flex-row lg:items-center lg:justify-between">
            {/* Left content column (~43% width) */}
            <div className="flex w-full flex-col items-start lg:w-[43%]">
              <span
                className="hero-reveal text-[11px] font-semibold uppercase tracking-[0.24em]"
                style={{ color: 'rgba(255, 241, 241, 0.62)', animationDelay: '0ms' }}
              >
                01 — HERO
              </span>

              <div
                className="hero-reveal mt-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em]"
                style={{ color: 'rgba(255, 241, 241, 0.68)', animationDelay: '80ms' }}
              >
                <span className="text-[#E5C995]">✦</span>
                <span>A CREATIVE DIGITAL STUDIO</span>
              </div>

              <h1
                className="font-display mt-5 text-[clamp(3.2rem,6vw,7rem)] font-extrabold leading-[0.9] tracking-[-0.03em]"
                style={{ color: '#FFF1F1' }}
              >
                <BlurText text="WE MAKE" delay={520} stepDelay={90} className="block" />
                <BlurText text="IDEAS" delay={680} stepDelay={90} className="block" />
                <BlurText
                  text="BLOOM."
                  delay={820}
                  stepDelay={55}
                  animateBy="letters"
                  className="font-editorial block italic font-semibold"
                  style={{ color: '#F0A2BD' }}
                />
              </h1>

              <p
                className="reveal-item mt-5 text-sm font-medium tracking-[0.06em] sm:text-base"
                style={{ color: 'rgba(255, 241, 241, 0.78)', '--reveal-delay': '860ms' } as React.CSSProperties}
              >
                Design • Animate • Edit • Develop
              </p>

              {/* Service pills */}
              <div
                className="reveal-item mt-7 flex flex-wrap gap-2.5"
                style={{ '--reveal-delay': '960ms' } as React.CSSProperties}
              >
                <button
                  type="button"
                  onClick={() => scrollToSection('#section-3d')}
                  className="rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] backdrop-blur-md transition duration-200 hover:-translate-y-0.5 hover:border-[#F0C3CF]/60 focus:outline-none focus:ring-2 focus:ring-[#F0A2BD]"
                  style={{
                    color: '#FFF1F1',
                    borderColor: 'rgba(255, 232, 240, 0.28)',
                    backgroundColor: 'rgba(53, 22, 39, 0.28)',
                  }}
                >
                  3D &amp; MOTION
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('#section-video')}
                  className="rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] backdrop-blur-md transition duration-200 hover:-translate-y-0.5 hover:border-[#F0C3CF]/60 focus:outline-none focus:ring-2 focus:ring-[#F0A2BD]"
                  style={{
                    color: '#FFF1F1',
                    borderColor: 'rgba(255, 232, 240, 0.28)',
                    backgroundColor: 'rgba(53, 22, 39, 0.28)',
                  }}
                >
                  VIDEO
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('#section-web')}
                  className="rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] backdrop-blur-md transition duration-200 hover:-translate-y-0.5 hover:border-[#F0C3CF]/60 focus:outline-none focus:ring-2 focus:ring-[#F0A2BD]"
                  style={{
                    color: '#FFF1F1',
                    borderColor: 'rgba(255, 232, 240, 0.28)',
                    backgroundColor: 'rgba(53, 22, 39, 0.28)',
                  }}
                >
                  WEB
                </button>
              </div>
            </div>

            {/* Right visual column (~48% width): spacer keeping left copy clear of full-bleed 3D tree */}
            <div className="hero-model-slot pointer-events-none min-h-[220px] w-full lg:min-h-[420px] lg:w-[48%]" />
          </div>

          {/* Bottom-center Scroll CTA */}
          <div
            className="reveal-item relative z-10 mt-6 flex justify-center"
            style={{ '--reveal-delay': '1060ms' } as React.CSSProperties}
          >
            <button
              type="button"
              string="magnetic"
              string-id="hero-scroll-cta"
              string-strength="0.18"
              string-radius="120"
              onClick={() => scrollToSection('#section-3d')}
              className="magnetic-button inline-flex items-center gap-2.5 rounded-full px-6 py-3 text-xs font-bold uppercase tracking-[0.2em] shadow-lg backdrop-blur-md transition duration-200 hover:-translate-y-0.5 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-[#F0A2BD]"
              style={{
                backgroundColor: 'rgba(255, 235, 241, 0.90)',
                color: '#321323',
              }}
            >
              <span>SCROLL UP TO EXPLORE</span>
              <span aria-hidden="true" className="text-sm text-[#B85F80]">
                ↑
              </span>
            </button>
          </div>
        </div>
      </article>
    </SectionStage>
  );
}
