'use client';

import React, { useState } from 'react';
import { SectionStage } from '@/components/layout/SectionStage';
import { GlassSectionCard } from '@/components/layout/GlassSectionCard';
import { OrbitHero } from '@/components/21st/orbit-cards-hero';
import { ShowcaseModelSlot } from '@/components/media/ShowcaseModelSlot';
import { AccessibleModal } from '@/components/ui/AccessibleModal';
import { BlurText } from '@/components/ui/BlurText';
import { ArrowUpRight } from 'lucide-react';

export function ThreeDAnimationSection() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedConcept, setSelectedConcept] = useState<string>('3D Showcase Slot');

  const openViewer = (title: string) => {
    setSelectedConcept(title);
    setModalOpen(true);
  };

  return (
    <SectionStage id="section-3d" stringId="stage-3d">
      <GlassSectionCard tone="pink" spotlightId="3d-card-spotlight">
        <div className="grid h-full grid-cols-1 items-center gap-8 p-7 sm:p-12 lg:grid-cols-12 lg:p-16">
          {/* Left copy */}
          <div className="relative z-10 flex flex-col items-start lg:col-span-5">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#F2B7CA]">
              02 — 3D ANIMATION
            </span>
            <h2 className="font-display mt-3 text-[clamp(2.4rem,4.5vw,4rem)] font-extrabold leading-[1.0] tracking-tight text-[#FFFCFA]">
              <BlurText text="3D" delay={60} stepDelay={80} />{' '}
              <BlurText
                text="ANIMATION"
                delay={180}
                stepDelay={45}
                animateBy="letters"
                className="font-editorial italic font-semibold text-[#F2B7CA]"
              />
            </h2>
            <p
              className="reveal-item mt-4 max-w-md text-base leading-relaxed text-[#A99DA4]"
              style={{ '--reveal-delay': '220ms' } as React.CSSProperties}
            >
              Bringing imagination to life in three dimensions.
            </p>

            <div
              className="reveal-item mt-6 flex flex-wrap gap-2"
              style={{ '--reveal-delay': '320ms' } as React.CSSProperties}
            >
              {['3D MODELLING', 'PRODUCT VISUALISATION', 'MOTION GRAPHICS'].map((chip) => (
                <span
                  key={chip}
                  className="rounded-full border border-[#F2B7CA]/25 bg-white/5 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FFFCFA]/90"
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
                string-id="3d-explore-cta"
                string-strength="0.18"
                string-radius="120"
                onClick={() => openViewer('3D Showcase Slot')}
                className="magnetic-button mt-8 inline-flex items-center gap-2 rounded-full bg-[#F2B7CA] px-6 py-3 text-xs font-bold uppercase tracking-[0.18em] text-[#241923] shadow-lg transition hover:bg-[#f8d4e0] focus:outline-none focus:ring-2 focus:ring-white"
              >
                <span>EXPLORE 3D</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Right Orbit Hero */}
          <div
            className="reveal-item lg:col-span-7"
            style={{ '--reveal-delay': '240ms' } as React.CSSProperties}
          >
            <OrbitHero
              brand="STUDIO / 3D & MOTION"
              titleLine1="3D ANIMATION"
              ringSeconds={56}
              centerMedia={<ShowcaseModelSlot />}
              onSelectTile={(label) => openViewer(label)}
            />
          </div>
        </div>
      </GlassSectionCard>

      <AccessibleModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={selectedConcept}
        subtitle="Reserved 3D Asset Slot (/public/media/models/3d-showcase.glb)"
        accent="pink"
      >
        <div className="flex h-64 w-full items-center justify-center rounded-2xl border border-white/10 bg-[#171318] p-6">
          <div className="h-52 w-52">
            <ShowcaseModelSlot />
          </div>
        </div>
        <p className="mt-4 text-sm text-[#A99DA4]">
          Drop a production GLB/GLTF model at{' '}
          <code className="text-[#F2B7CA]">/public/media/models/3d-showcase.glb</code> to replace
          this slot.
        </p>
      </AccessibleModal>
    </SectionStage>
  );
}
