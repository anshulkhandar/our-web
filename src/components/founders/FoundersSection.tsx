'use client';

import React, { useEffect, useState } from 'react';
import { SectionStage } from '@/components/layout/SectionStage';
import { GlassSectionCard } from '@/components/layout/GlassSectionCard';
import { FOUNDERS } from '@/data/founders';
import { BlurText } from '@/components/ui/BlurText';
import { X } from 'lucide-react';

function BotanicalMonogram({ active }: { active: boolean }) {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#382936]/80 to-[#171318]/95 p-4">
      <div
        className={`flex h-20 w-20 items-center justify-center rounded-full border transition duration-300 ${
          active
            ? 'border-[#F2B7CA]/70 bg-[#F2B7CA]/15 text-[#F2B7CA]'
            : 'border-white/15 bg-white/5 text-[#A99DA4]'
        }`}
      >
        <svg viewBox="0 0 40 40" className="h-9 w-9" fill="currentColor" aria-hidden="true">
          <path d="M20 8c-3 5-3 10 0 14 3-4 3-9 0-14zm-9 8c1 5 5 8 9 9-1-4-4-8-9-9zm18 0c-5 1-8 5-9 9 4-1 8-4 9-9z" />
        </svg>
      </div>
    </div>
  );
}

export function FoundersSection() {
  const [selectedIndex, setSelectedIndex] = useState(1);
  const [notificationVisible, setNotificationVisible] = useState(true);

  const activeFounder = FOUNDERS[selectedIndex];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setNotificationVisible(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const selectFounder = (idx: number) => {
    setSelectedIndex(idx);
    setNotificationVisible(true);
  };

  return (
    <SectionStage id="section-founders" stringId="stage-founders" variant="founders">
      <GlassSectionCard tone="founders" spotlightId="founders-card-spotlight">
        <div className="relative flex h-full flex-col justify-between p-7 sm:p-12 lg:p-16">
          {/* Header */}
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[#F2B7CA]">
              05 — THE FOUNDERS
            </span>
            <h2 className="font-display mt-2 text-[clamp(2rem,3.6vw,3.2rem)] font-extrabold leading-[1.05] tracking-tight text-[#FFFCFA]">
              <BlurText text="THE PEOPLE BEHIND" delay={60} stepDelay={70} />{' '}
              <BlurText
                text="THE BLOOM."
                delay={220}
                stepDelay={45}
                animateBy="letters"
                className="font-editorial italic font-semibold text-[#D96F98]"
              />
            </h2>
            <p
              className="reveal-item mt-2 max-w-md text-sm text-[#A99DA4]"
              style={{ '--reveal-delay': '220ms' } as React.CSSProperties}
            >
              The minds, creative spirits and problem solvers behind our work.
            </p>
          </div>

          {/* Monogram Portrait Cards + Attached Pink Profile Notification */}
          <div className="my-8 flex flex-col items-center justify-between gap-8 lg:flex-row">
            <div
              className="reveal-item flex items-center gap-4 sm:gap-6"
              style={{ '--reveal-delay': '280ms' } as React.CSSProperties}
            >
              {FOUNDERS.map((founder, idx) => {
                const isActive = idx === selectedIndex && notificationVisible;
                return (
                  <button
                    key={founder.id}
                    type="button"
                    onClick={() => selectFounder(idx)}
                    onMouseEnter={() => selectFounder(idx)}
                    aria-label={`Show ${founder.name}`}
                    aria-pressed={isActive}
                    string="impulse"
                    string-id={`founder-avatar-0${idx + 1}`}
                    string-position-strength="0.9"
                    string-max-offset="10"
                    string-rotation-strength="0.25"
                    string-rotation-max-angle="3"
                    className={`founder-avatar-physics group relative h-44 w-32 overflow-hidden rounded-3xl border transition duration-300 focus:outline-none focus:ring-2 focus:ring-[#F2B7CA] sm:h-52 sm:w-40 ${
                      isActive
                        ? '-translate-y-1.5 scale-[1.03] border-[#F2B7CA] shadow-[0_18px_45px_rgba(217,111,152,0.32)]'
                        : 'border-white/15 opacity-80 hover:border-[#F2B7CA]/50 hover:opacity-100'
                    }`}
                  >
                    <BotanicalMonogram active={isActive} />
                  </button>
                );
              })}
            </div>

            {/* Frosted Pink Profile Notification */}
            {notificationVisible && activeFounder && (
              <div
                role="region"
                aria-label={`${activeFounder.name} profile`}
                className="reveal-item relative w-full max-w-md rounded-3xl border border-[#F2B7CA]/60 bg-gradient-to-br from-[#F8E8EE]/95 to-[#F2B7CA]/85 p-6 text-[#171318] shadow-2xl backdrop-blur-xl transition-all duration-300"
                style={{ '--reveal-delay': '380ms' } as React.CSSProperties}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-extrabold tracking-tight">{activeFounder.name}</h3>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#6b3a50]">
                      {activeFounder.role}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setNotificationVisible(false)}
                    aria-label="Dismiss founder notification"
                    className="rounded-full bg-black/10 p-1.5 text-[#171318] transition hover:bg-black/20 focus:outline-none focus:ring-2 focus:ring-[#D96F98]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[#3a242f]">{activeFounder.bio}</p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {activeFounder.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-[#171318]/15 bg-white/60 px-3 py-1 text-[11px] font-semibold text-[#171318]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Selection Dots */}
          <div className="flex justify-center gap-2">
            {FOUNDERS.map((founder, idx) => (
              <button
                key={founder.id}
                type="button"
                aria-label={`Show ${founder.name}`}
                onClick={() => selectFounder(idx)}
                className={`h-2 rounded-full transition-all focus:outline-none focus:ring-2 focus:ring-[#F2B7CA] ${
                  idx === selectedIndex ? 'w-6 bg-[#F2B7CA]' : 'w-2 bg-white/25 hover:bg-white/50'
                }`}
              />
            ))}
          </div>
        </div>
      </GlassSectionCard>
    </SectionStage>
  );
}
