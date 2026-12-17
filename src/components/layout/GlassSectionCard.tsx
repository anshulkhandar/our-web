import React from 'react';

export type GlassTone = 'hero' | 'pink' | 'amber' | 'green' | 'founders';

type GlassSectionCardProps = {
  id?: string;
  tone: GlassTone;
  children: React.ReactNode;
  className?: string;
  spotlightId?: string;
};

export function GlassSectionCard({
  id,
  tone,
  children,
  className = '',
  spotlightId,
}: GlassSectionCardProps) {
  return (
    <article
      id={id}
      data-tone={tone}
      data-scroll-card
      className={`glass-card spotlight-card section-card ${className}`}
      string={spotlightId ? 'spotlight' : undefined}
      string-id={spotlightId}
      string-lerp={spotlightId ? '0.15' : undefined}
    >
      <div className="glass-card__content">{children}</div>
    </article>
  );
}

