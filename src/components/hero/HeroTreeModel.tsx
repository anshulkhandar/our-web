'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js';

const TARGET_HEIGHT = 2.95;

function CinematicTree({ onReady }: { onReady: () => void }) {
  const [loadedScene, setLoadedScene] = useState<THREE.Group | null>(null);
  const rigRef = useRef<THREE.Group>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const { camera } = useThree();

  useEffect(() => {
    camera.lookAt(-0.92, 0.12, 0);
  }, [camera]);

  useEffect(() => {
    let active = true;
    const dracoLoader = new DRACOLoader();
    dracoLoader.setDecoderPath('https://www.gstatic.com/draco/versioned/decoders/1.5.7/');

    const loader = new GLTFLoader();
    loader.setDRACOLoader(dracoLoader);

    loader.load('/models/tree.glb', (gltf) => {
      if (!active) return;
      setLoadedScene(gltf.scene);
      onReady();
    });

    return () => {
      active = false;
      dracoLoader.dispose();
    };
  }, [onReady]);

  const { normalizedScene, scale, offset } = useMemo(() => {
    if (!loadedScene) {
      return {
        normalizedScene: null,
        scale: 1,
        offset: [0, 0, 0] as [number, number, number],
      };
    }

    const cloned = loadedScene.clone(true);
    cloned.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        const mesh = obj as THREE.Mesh;
        const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
        const isLeaf = mats.some((m) => m && m.name === 'rsSprite1');
        // Prevent overlapping blossom cards from casting dark self-shadows onto each other
        mesh.castShadow = !isLeaf;
        mesh.receiveShadow = !isLeaf;

        mats.forEach((mat) => {
          if (mat && mat.name === 'rsSprite1') {
            mat.onBeforeCompile = (shader) => {
              shader.vertexShader = shader.vertexShader
                .replace(
                  '#include <common>',
                  '#include <common>\nvarying vec2 vSakuraUv;'
                )
                .replace(
                  '#include <uv_vertex>',
                  '#include <uv_vertex>\nvSakuraUv = uv;'
                );

              shader.fragmentShader = shader.fragmentShader
                .replace(
                  '#include <common>',
                  '#include <common>\nvarying vec2 vSakuraUv;'
                )
                .replace(
                  '#include <map_fragment>',
                  `#include <map_fragment>
                  float tipGrad = smoothstep(0.15, 0.92, vSakuraUv.y);
                  vec3 baseTint = vec3(1.45, 1.25, 1.35);
                  vec3 tipTint = vec3(1.25, 0.72, 0.96);
                  diffuseColor.rgb = diffuseColor.rgb * mix(baseTint, tipTint, tipGrad) + vec3(0.10, 0.02, 0.06);`
                );
            };
            mat.customProgramCacheKey = () => 'sakura-leaf-gradient-v3';
            mat.needsUpdate = true;
          }
        });
      }
    });

    const box = new THREE.Box3().setFromObject(cloned);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);

    const maxDim = Math.max(size.y, 0.001);
    const s = TARGET_HEIGHT / maxDim;

    const ox = -center.x * s + 0.16;
    const oy = -box.min.y * s - 1.72;
    const oz = -center.z * s;

    return {
      normalizedScene: cloned,
      scale: s,
      offset: [ox, oy, oz] as [number, number, number],
    };
  }, [loadedScene]);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  useFrame((_, delta) => {
    if (!rigRef.current) return;
    const dt = Math.min(delta, 0.05);
    const targetY = -0.22 + pointer.current.x * 0.14;
    const targetX = pointer.current.y * 0.04;
    rigRef.current.rotation.y = THREE.MathUtils.lerp(rigRef.current.rotation.y, targetY, dt * 3);
    rigRef.current.rotation.x = THREE.MathUtils.lerp(rigRef.current.rotation.x, targetX, dt * 3);
  });

  return (
    <group ref={rigRef}>
      {normalizedScene && (
        <primitive object={normalizedScene} scale={scale} position={offset} />
      )}
    </group>
  );
}

export function HeroTreeModel() {
  const containerRef = useRef<HTMLDivElement>(null);
  const revealMaskRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(true);
  const [modelReady, setModelReady] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const maskEl = revealMaskRef.current;
    if (!maskEl) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      maskEl.style.webkitMaskImage = 'none';
      maskEl.style.maskImage = 'none';
      maskEl.style.filter = 'none';
      return;
    }

    if (!modelReady) {
      maskEl.style.opacity = '0';
      return;
    }

    maskEl.style.opacity = '1';
    const duration = 2400;
    const t0 = performance.now();
    let raf = 0;

    const animate = (now: number) => {
      const t = Math.min(1, (now - t0) / duration);
      const eased = 1 - Math.pow(1 - t, 2.2);

      // Feathered 34% gradient band sweeps upward from bottom (-34%..0%) to top (100%..134%)
      const solidStop = -34 + eased * 134;
      const softStop = solidStop + 34;
      const blurPx = (1 - eased) * 5;

      const grad = `linear-gradient(to top, rgba(0,0,0,1) ${solidStop.toFixed(1)}%, rgba(0,0,0,0) ${softStop.toFixed(1)}%)`;
      maskEl.style.webkitMaskImage = grad;
      maskEl.style.maskImage = grad;
      maskEl.style.filter = blurPx > 0.15 ? `blur(${blurPx.toFixed(2)}px)` : 'none';

      if (t < 1) {
        raf = requestAnimationFrame(animate);
      } else {
        maskEl.style.webkitMaskImage = 'none';
        maskEl.style.maskImage = 'none';
        maskEl.style.filter = 'none';
      }
    };

    raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, [modelReady]);

  return (
    <div
      ref={containerRef}
      className="pointer-events-none absolute inset-0 z-[3] h-full w-full"
      style={{
        WebkitMaskImage:
          'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 70%, rgba(0,0,0,0) 96%)',
        maskImage:
          'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 70%, rgba(0,0,0,0) 96%)',
      }}
    >
      <div ref={revealMaskRef} className="h-full w-full" style={{ opacity: 0 }}>
        {isVisible && (
          <Canvas
            shadows
            dpr={[1, 1.5]}
            camera={{ position: [-0.52, 0.02, 3.65], fov: 35 }}
            gl={{
              antialias: true,
              alpha: true,
              toneMapping: THREE.ACESFilmicToneMapping,
            }}
          >
            <hemisphereLight args={['#ffe8f0', '#24101D', 0.95]} />
            <ambientLight intensity={0.75} color="#ffe8f0" />
            <directionalLight
              position={[3.5, 5.5, 4]}
              intensity={1.85}
              color="#fff6ec"
              castShadow
              shadow-mapSize-width={1024}
              shadow-mapSize-height={1024}
            />
            <pointLight position={[-2.5, 2.2, 2.2]} intensity={1.25} color="#F0A2BD" />
            <pointLight position={[2.2, 0.4, -1.8]} intensity={0.9} color="#E5C995" />

            <CinematicTree onReady={() => setModelReady(true)} />
          </Canvas>
        )}
      </div>

      {/* Soft atmospheric bottom blur veil */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 backdrop-blur-[7px]"
        style={{
          WebkitMaskImage: 'linear-gradient(to top, black 20%, transparent 100%)',
          maskImage: 'linear-gradient(to top, black 20%, transparent 100%)',
        }}
      />
    </div>
  );
}
