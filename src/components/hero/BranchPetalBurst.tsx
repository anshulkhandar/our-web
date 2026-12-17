'use client';

import React, { useMemo, useRef, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export type BurstEvent = {
  id: number;
  position: [number, number, number];
};

type Particle = {
  active: boolean;
  pos: THREE.Vector3;
  vel: THREE.Vector3;
  rot: THREE.Euler;
  rotVel: THREE.Vector3;
  life: number;
  maxLife: number;
  scale: number;
};

const POOL_SIZE = 36;

export function BranchPetalBurst({ burst }: { burst: BurstEvent | null }) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const reducedMotion = useRef(false);

  useEffect(() => {
    reducedMotion.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }, []);

  const particles = useMemo<Particle[]>(() => {
    return Array.from({ length: POOL_SIZE }, () => ({
      active: false,
      pos: new THREE.Vector3(),
      vel: new THREE.Vector3(),
      rot: new THREE.Euler(),
      rotVel: new THREE.Vector3(),
      life: 0,
      maxLife: 1.5,
      scale: 1,
    }));
  }, []);

  useEffect(() => {
    if (!burst || reducedMotion.current) return;
    let spawned = 0;
    for (let i = 0; i < POOL_SIZE && spawned < 18; i++) {
      const p = particles[i];
      if (!p.active) {
        p.active = true;
        p.pos.set(
          burst.position[0] + (Math.random() - 0.5) * 0.25,
          burst.position[1] + (Math.random() - 0.5) * 0.2,
          burst.position[2] + (Math.random() - 0.5) * 0.25
        );
        p.vel.set(
          (Math.random() - 0.5) * 1.4,
          Math.random() * 0.9 + 0.2,
          (Math.random() - 0.5) * 1.4
        );
        p.rot.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI);
        p.rotVel.set(
          (Math.random() - 0.5) * 4,
          (Math.random() - 0.5) * 4,
          (Math.random() - 0.5) * 4
        );
        p.life = 0;
        p.maxLife = 1.2 + Math.random() * 0.8;
        p.scale = 0.04 + Math.random() * 0.035;
        spawned++;
      }
    }
  }, [burst, particles]);

  useFrame((_, delta) => {
    const mesh = meshRef.current;
    if (!mesh) return;
    const dt = Math.min(delta, 0.05);

    for (let i = 0; i < POOL_SIZE; i++) {
      const p = particles[i];
      if (!p.active) {
        dummy.scale.set(0, 0, 0);
        dummy.updateMatrix();
        mesh.setMatrixAt(i, dummy.matrix);
        continue;
      }

      p.life += dt;
      if (p.life >= p.maxLife) {
        p.active = false;
        dummy.scale.set(0, 0, 0);
        dummy.updateMatrix();
        mesh.setMatrixAt(i, dummy.matrix);
        continue;
      }

      p.vel.y -= 0.85 * dt; // gentle gravity
      p.vel.x += Math.sin(p.life * 4 + i) * 0.15 * dt; // wind sway
      p.pos.addScaledVector(p.vel, dt);
      p.rot.x += p.rotVel.x * dt;
      p.rot.y += p.rotVel.y * dt;
      p.rot.z += p.rotVel.z * dt;

      const fade = 1 - p.life / p.maxLife;
      const s = p.scale * fade;
      dummy.position.copy(p.pos);
      dummy.rotation.copy(p.rot);
      dummy.scale.set(s, s * 0.7, s);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }

    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, POOL_SIZE]}>
      <circleGeometry args={[1, 5]} />
      <meshStandardMaterial
        color="#ffb7c9"
        emissive="#e94f86"
        emissiveIntensity={0.25}
        roughness={0.4}
        side={THREE.DoubleSide}
      />
    </instancedMesh>
  );
}

