# Asset Replacement Guide

This project ships with procedural 3D fallbacks, SVG/CSS concept visuals, and editable data files so every section works out of the box without broken assets or infinite loaders.

| Asset Path | Target Component | Recommended Format | Current Fallback |
| --- | --- | --- | --- |
| `/models/cherry-tree.glb` | `src/components/hero/HeroTreeScene.tsx` | `.glb` (Draco optional, < 5MB) | `ProceduralCherryTree` (TubeGeometry trunk/branches + InstancedMesh blossoms) |
| `/models/sakura-sculpture.glb` | `src/components/three-d/SakuraSculpture.tsx` | `.glb` (< 3MB) | Procedural 5-petal glass sakura sculpture + gold torus ring |
| `/models/moss-rocks.glb` | `src/components/hero/MossRockCluster.tsx` | `.glb` (< 1MB) | Procedural `DodecahedronGeometry` mossy rock cluster |
| `/media/video/showreel.mp4` | `src/components/video/VideoProductionSection.tsx` | `.mp4` (H.264, 1080p) | Concept gallery modal |
| `/media/video/film-01.webp` .. `story-05.webp` | `src/data/video-marquee.ts` | `.webp` (640x400) | Styled concept cards in `EdgeBlurMarqueeHero` |
| `src/data/founders.ts` | `src/components/founders/FoundersSection.tsx` | TypeScript data | Neutral `Founder 01`–`Founder 03` placeholders + pixel-art SVG avatars |

