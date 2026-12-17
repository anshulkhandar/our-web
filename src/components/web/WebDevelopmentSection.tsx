'use client';

import React, { useState } from 'react';
import { SectionStage } from '@/components/layout/SectionStage';
import { GlassSectionCard } from '@/components/layout/GlassSectionCard';
import { AccessibleModal } from '@/components/ui/AccessibleModal';
import { BlurText } from '@/components/ui/BlurText';
import { ArrowUpRight, Code2, Layers, Globe } from 'lucide-react';

export function WebDevelopmentSection() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <SectionStage id="section-web" stringId="stage-web">
      <GlassSectionCard tone="green" spotlightId="web-card-spotlight">
        <div className="grid h-full grid-cols-1 items-center gap-8 p-7 sm:p-12 lg:grid-cols-12 lg:p-16">
          {/* Left Copy */}
          <div className="flex flex-col items-start lg:col-span-5">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#718265]">
              04 — WEBSITE DESIGN &amp; DEVELOPMENT
            </span>
            <h2 className="font-display mt-3 text-[clamp(2.2rem,4vw,3.6rem)] font-extrabold leading-[1.02] tracking-tight text-[#171318]">
              <BlurText text="WEBSITE DESIGN &" delay={60} stepDelay={70} />{' '}
              <BlurText
                text="DEVELOPMENT"
                delay={220}
                stepDelay={40}
                animateBy="letters"
                className="font-editorial italic font-semibold text-[#718265]"
              />
            </h2>
            <p
              className="reveal-item mt-4 max-w-md text-base leading-relaxed text-[#171318]/75"
              style={{ '--reveal-delay': '220ms' } as React.CSSProperties}
            >
              Beautiful, fast and purposeful web experiences that grow your brand.
            </p>

            <div
              className="reveal-item mt-6 flex flex-wrap gap-2"
              style={{ '--reveal-delay': '320ms' } as React.CSSProperties}
            >
              {['UI/UX', 'FRONTEND', 'BACKEND', 'PERFORMANCE'].map((chip) => (
                <span
                  key={chip}
                  className="rounded-full border border-[#718265]/30 bg-white/60 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#171318]"
                >
                  {chip}
                </span>
              ))}
            </div>

            <div
              className="reveal-item"
              style={{ '--reveal-delay': '420ms' } as React.CSSProperties}
            >
              <button
                type="button"
                string="magnetic"
                string-id="web-process-cta"
                string-strength="0.18"
                string-radius="120"
                onClick={() => setModalOpen(true)}
                className="magnetic-button mt-8 inline-flex items-center gap-2 rounded-full bg-[#718265] px-6 py-3 text-xs font-bold uppercase tracking-[0.18em] text-[#FFFCFA] shadow-md transition hover:bg-[#5e6d53] focus:outline-none focus:ring-2 focus:ring-[#171318]"
              >
                <span>SEE OUR PROCESS</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Right: Overlapping Browser Windows + Code Panel + Green Orbit */}
          <div className="relative flex h-[380px] w-full items-center justify-center sm:h-[440px] lg:col-span-7 lg:h-[500px]">
            {/* Green orbital SVG ring */}
            <svg
              aria-hidden="true"
              viewBox="0 0 420 260"
              className="pointer-events-none absolute inset-0 h-full w-full opacity-55"
            >
              <ellipse
                cx="210"
                cy="140"
                rx="185"
                ry="85"
                transform="rotate(-12 210 140)"
                fill="none"
                stroke="#A7D17B"
                strokeWidth="1.5"
                strokeDasharray="8 6"
              />
            </svg>

            {/* Rear Browser Window */}
            <div
              className="reveal-item absolute right-4 top-4 hidden h-44 w-64 rounded-2xl border border-white/15 bg-[#111713]/90 p-3 shadow-xl backdrop-blur-md sm:block"
              style={{ '--reveal-delay': '180ms' } as React.CSSProperties}
            >
              <div className="flex items-center gap-1.5 border-b border-white/10 pb-2">
                <span className="h-2 w-2 rounded-full bg-[#E94F86]" />
                <span className="h-2 w-2 rounded-full bg-[#EBCB63]" />
                <span className="h-2 w-2 rounded-full bg-[#A7D17B]" />
                <span className="ml-2 text-[9px] text-[#B7AEB4]">concept-architecture.app</span>
              </div>
              <div className="mt-3 grid grid-cols-3 gap-2">
                <div className="col-span-2 h-20 rounded-lg bg-[#A7D17B]/15" />
                <div className="h-20 rounded-lg bg-white/5" />
              </div>
            </div>

            {/* Middle Code Editor Window */}
            <div
              className="absolute left-2 top-10 z-10 w-[85%] max-w-[310px] rounded-2xl border border-white/20 bg-[#0d120f]/95 p-3.5 shadow-2xl backdrop-blur-xl sm:left-6"
              string="parallax"
              string-parallax="0.12"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-2">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#E94F86]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#EBCB63]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#A7D17B]" />
                </div>
                <span className="font-mono text-[10px] text-[#A7D17B]">bloom.tsx</span>
              </div>
              <pre className="mt-2.5 overflow-hidden font-mono text-[11px] leading-relaxed text-[#D4E2D4]">
                <code>
                  <span className="text-[#E94F86]">export function</span>{' '}
                  <span className="text-[#EBCB63]">Studio</span>() {'{\n'}
                  {'  '}
                  <span className="text-[#A7D17B]">return</span> (
                  <span className="text-[#F3A7C4]">&lt;Bloom</span>{' '}
                  <span className="text-[#B7AEB4]">craft=</span>
                  <span className="text-[#A7D17B]">&quot;bespoke&quot;</span> /&gt;);
                  {'\n}'}
                </code>
              </pre>
            </div>

            {/* Front Featured Browser Window */}
            <div className="group relative z-20 mt-20 ml-auto mr-2 w-[90%] max-w-[360px] rounded-2xl border border-[#A7D17B]/40 bg-gradient-to-br from-[#1b261e]/95 to-[#121614]/95 p-4 shadow-2xl backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-[#A7D17B]/80 sm:mr-8">
              <div className="flex items-center justify-between border-b border-white/15 pb-2.5">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#E94F86]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#EBCB63]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#A7D17B]" />
                </div>
                <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[9px] text-[#F7F3F5]/80">
                  studio.concept
                </span>
              </div>

              <div className="mt-3 rounded-xl border border-white/10 bg-gradient-to-br from-[#F8E8EE]/15 via-[#E94F86]/15 to-[#A7D17B]/15 p-4">
                <span className="text-[9px] font-bold uppercase tracking-widest text-[#F3A7C4]">
                  CONCEPT PREVIEW
                </span>
                <h3 className="mt-1 text-base font-bold text-[#F7F3F5]">
                  Crafting Digital Experiences
                </h3>
                <p className="mt-1 text-xs text-[#B7AEB4]">
                  Responsive architecture, fluid motion, and crisp glass UI.
                </p>
                <div className="mt-3 inline-flex rounded-full bg-[#A7D17B] px-3 py-1 text-[10px] font-bold text-[#0E140E]">
                  Get Started
                </div>
              </div>

              {/* Decorative Cursor SVG (desktop only) */}
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="pointer-events-none absolute -bottom-3 -right-2 hidden h-8 w-8 drop-shadow-lg md:block"
              >
                <path
                  d="M4 3l14 9-6 2-3 6z"
                  fill="#F7F3F5"
                  stroke="#08090B"
                  strokeWidth="1.5"
                />
              </svg>
            </div>

            {/* Floating icon tiles */}
            <div
              aria-hidden="true"
              className="animate-float-gentle pointer-events-none absolute bottom-6 left-4 z-20 flex h-11 w-11 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-[#A7D17B] shadow-lg backdrop-blur-md"
            >
              <Code2 className="h-5 w-5" />
            </div>
            <div
              aria-hidden="true"
              className="animate-float-gentle pointer-events-none absolute right-6 bottom-4 z-20 hidden h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-[#F3A7C4] shadow-lg backdrop-blur-md sm:flex"
              style={{ animationDelay: '1.2s' }}
            >
              <Layers className="h-4 w-4" />
            </div>
            <div
              aria-hidden="true"
              className="animate-float-gentle pointer-events-none absolute left-1/2 top-2 z-20 hidden h-9 w-9 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-[#EBCB63] shadow-lg backdrop-blur-md sm:flex"
              style={{ animationDelay: '2.4s' }}
            >
              <Globe className="h-4 w-4" />
            </div>
          </div>
        </div>
      </GlassSectionCard>

      <AccessibleModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Web Design & Development Process"
        subtitle="From architecture to production launch"
        accent="green"
      >
        <div className="grid gap-3 sm:grid-cols-2">
          {[
            { step: '01', title: 'Discovery & UX', desc: 'Information architecture, wireframes, and interaction design.' },
            { step: '02', title: 'Visual & Glass UI', desc: 'Bespoke typography, colour systems, and responsive layouts.' },
            { step: '03', title: 'Engineering', desc: 'Next.js, TypeScript, WebGL/R3F, and accessible components.' },
            { step: '04', title: 'Performance QA', desc: 'Core Web Vitals, reduced-motion, and cross-device verification.' },
          ].map((item) => (
            <div key={item.step} className="rounded-2xl border border-[#A7D17B]/20 bg-white/5 p-4">
              <span className="font-mono text-xs text-[#A7D17B]">{item.step}</span>
              <h4 className="mt-1 font-semibold text-[#F7F3F5]">{item.title}</h4>
              <p className="mt-1 text-xs text-[#B7AEB4]">{item.desc}</p>
            </div>
          ))}
        </div>
      </AccessibleModal>
    </SectionStage>
  );
}

