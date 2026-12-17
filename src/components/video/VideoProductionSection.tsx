'use client';

import React, { useState } from 'react';
import { SectionStage } from '@/components/layout/SectionStage';
import { GlassSectionCard } from '@/components/layout/GlassSectionCard';
import EdgeBlurMarqueeHero from '@/components/21st/edge-blur-marquee-hero';
import { VIDEO_ROW_IMAGES } from '@/data/video-marquee';
import { VideoTimeline } from './VideoTimeline';
import { AccessibleModal } from '@/components/ui/AccessibleModal';
import { BlurText } from '@/components/ui/BlurText';
import { Play } from 'lucide-react';

export function VideoProductionSection() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <SectionStage id="section-video" stringId="stage-video">
      <GlassSectionCard tone="amber" spotlightId="video-card-spotlight">
        <div className="flex h-full flex-col justify-between p-6 sm:p-10 lg:p-12">
          {/* Header */}
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#EBCB63]">
                03 — VIDEO PRODUCTION &amp; EDITING
              </span>
              <h2 className="font-display mt-2 text-[clamp(2rem,4vw,3.4rem)] font-extrabold leading-[1.04] tracking-tight text-[#F7F3F5]">
                <BlurText text="VIDEO PRODUCTION &" delay={60} stepDelay={70} />{' '}
                <BlurText
                  text="EDITING"
                  delay={240}
                  stepDelay={45}
                  animateBy="letters"
                  className="font-editorial italic font-semibold text-[#EBCB63]"
                />
              </h2>
              <p
                className="reveal-item mt-2 max-w-xl text-sm text-[#B7AEB4] sm:text-base"
                style={{ '--reveal-delay': '220ms' } as React.CSSProperties}
              >
                From concept to final cut — we craft visuals that tell your story.
              </p>
            </div>

            <div
              className="reveal-item"
              style={{ '--reveal-delay': '280ms' } as React.CSSProperties}
            >
              <button
                type="button"
                string="magnetic"
                string-id="video-watch-cta"
                string-strength="0.2"
                string-radius="120"
                onClick={() => setModalOpen(true)}
                className="magnetic-button inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-[#EBCB63] px-6 py-3 text-xs font-bold uppercase tracking-[0.18em] text-[#15110A] shadow-lg transition hover:bg-[#f6dc84] focus:outline-none focus:ring-2 focus:ring-white md:self-auto"
              >
                <Play className="h-3.5 w-3.5 fill-current" />
                <span>WATCH OUR WORK</span>
              </button>
            </div>
          </div>

          {/* Edge Blur Marquee */}
          <div
            className="reveal-item video-marquee-frame mt-5 h-[360px] w-full sm:h-[420px]"
            style={{ '--reveal-delay': '320ms' } as React.CSSProperties}
          >
            <EdgeBlurMarqueeHero
              rowImages={VIDEO_ROW_IMAGES}
              headline="STORIES IN MOTION."
              subheadline="From concept to final cut — we create visuals that tell powerful stories."
              buttonText="Watch our work"
              onButtonClick={() => setModalOpen(true)}
            />
          </div>

          {/* Timeline */}
          <VideoTimeline onPlay={() => setModalOpen(true)} />
        </div>
      </GlassSectionCard>

      <AccessibleModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Video Production — Concept Gallery"
        subtitle="Concept preview — replace with real showreel (/media/video/showreel.mp4)"
        accent="amber"
      >
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {VIDEO_ROW_IMAGES[0].map((item) => (
            <div
              key={item.id}
              className={`flex h-28 flex-col justify-between rounded-xl border border-[#EBCB63]/25 bg-gradient-to-br ${item.tone} p-3`}
            >
              <span className="text-[10px] font-bold tracking-widest text-[#EBCB63]">
                {item.label}
              </span>
              <span className="text-xs text-[#F7F3F5]/80">{item.alt}</span>
            </div>
          ))}
        </div>
        <p className="mt-4 text-xs text-[#B7AEB4]">
          Drop a real showreel video at <code className="text-[#EBCB63]">/media/video/showreel.mp4</code>{' '}
          to enable native video playback here.
        </p>
      </AccessibleModal>
    </SectionStage>
  );
}

