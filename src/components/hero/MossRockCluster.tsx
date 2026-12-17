'use client';

import React from 'react';

const ROCKS: { pos: [number, number, number]; scale: [number, number, number] }[] = [
  { pos: [-0.82, -0.56, 0.48], scale: [0.32, 0.18, 0.26] },
  { pos: [-1.08, -0.62, 0.22], scale: [0.22, 0.14, 0.2] },
  { pos: [0.88, -0.58, 0.36], scale: [0.3, 0.16, 0.24] },
  { pos: [0.34, -0.58, 0.78], scale: [0.24, 0.12, 0.2] },
  { pos: [-0.28, -0.57, -0.55], scale: [0.35, 0.18, 0.28] },
];

export function MossRockCluster() {
  return (
    <group>
      {ROCKS.map((r, i) => (
        <mesh key={i} position={r.pos} scale={r.scale} castShadow receiveShadow>
          <dodecahedronGeometry args={[1, 1]} />
          <meshStandardMaterial
            color={i % 2 === 0 ? '#6e9453' : '#5b7d45'}
            roughness={0.85}
            metalness={0.04}
          />
        </mesh>
      ))}
    </group>
  );
}

