import { OuterAtmosphere } from '@/components/layout/OuterAtmosphere';
import { SideMarqueeRail } from '@/components/layout/SideMarqueeRail';
import { DeckStack } from '@/components/layout/DeckStack';
import { FoundersSection } from '@/components/founders/FoundersSection';
import { WebDevelopmentSection } from '@/components/web/WebDevelopmentSection';
import { VideoProductionSection } from '@/components/video/VideoProductionSection';
import { ThreeDAnimationSection } from '@/components/three-d/ThreeDAnimationSection';
import { HeroSection } from '@/components/hero/HeroSection';

export default function HomePage() {
  return (
    <>
      <OuterAtmosphere />
      <SideMarqueeRail side="left" text="DESIGN • MOTION • DIGITAL EXPERIENCES" />
      <SideMarqueeRail side="right" text="BRAND • VIDEO • 3D • WEB • INTERACTIVE EXPERIENCES" />

      <main className="studio-page">
        <DeckStack>
          <FoundersSection />
          <WebDevelopmentSection />
          <VideoProductionSection />
          <ThreeDAnimationSection />
          <HeroSection />
        </DeckStack>
      </main>
    </>
  );
}
