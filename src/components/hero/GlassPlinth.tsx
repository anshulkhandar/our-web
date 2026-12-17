'use client';

import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export function GlassPlinth() {
  const haloRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (haloRef.current) {
      haloRef.current.rotation.z += Math.min(delta, 0.05) * 0.12;
    }
  });

  return (
    <group>
      {/* Translucent glass podium */}
      <mesh position={[0, -0.7, 0]} receiveShadow>
        <cylinderGeometry args={[1.45, 1.55, 0.24, 48]} />
        <meshPhysicalMaterial
          color="#fce8f0"
          transmission={0.62}
          opacity={0.85}
          transparent
          roughness={0.14}
          ior={1.45}
          thickness={0.4}
        />
      </mesh>

      {/* Subtle rim ring */}
      <mesh position={[0, -0.58, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.45, 0.015, 12, 64]} />
        <meshStandardMaterial
          color="#ffffff"
          emissive="#f3a7c4"
          emissiveIntensity={0.4}
          roughness={0.2}
        />
      </mesh>

      {/* Golden halo behind tree */}
      <mesh ref={haloRef} position={[0, 0.72, -0.65]}>
        <torusGeometry args={[1.45, 0.025, 16, 80]} />
        <meshStandardMaterial
          color="#ebcb63"
          emissive="#ebcb63"
          emissiveIntensity={0.65}
          roughness={0.25}
          metalness={0.6}
        />
      </mesh>
    </group>
  );
}

