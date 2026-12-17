'use client';

import React, { useMemo, useRef, useEffect } from 'react';
import { ThreeEvent } from '@react-three/fiber';
import * as THREE from 'three';

type ProceduralCherryTreeProps = {
  onBranchHover: (position: [number, number, number]) => void;
};

type BranchSpec = {
  points: [number, number, number][];
  radius: number;
  hitZone?: [number, number, number];
};

const BRANCHES: BranchSpec[] = [
  // Main twisting trunk
  {
    points: [
      [0.05, -0.58, 0],
      [-0.14, -0.1, 0.06],
      [0.2, 0.42, -0.04],
      [0.04, 0.96, 0.02],
    ],
    radius: 0.135,
  },
  // Left spreading branch
  {
    points: [
      [-0.04, 0.28, 0.03],
      [-0.56, 0.58, 0.12],
      [-1.12, 0.88, -0.08],
      [-1.52, 1.08, 0.05],
    ],
    radius: 0.065,
    hitZone: [-1.05, 0.88, 0],
  },
  // Right spreading branch
  {
    points: [
      [0.14, 0.46, -0.02],
      [0.64, 0.72, -0.1],
      [1.18, 0.98, 0.08],
      [1.56, 1.15, -0.05],
    ],
    radius: 0.062,
    hitZone: [1.1, 0.95, 0],
  },
  // Upper crown left
  {
    points: [
      [0.06, 0.82, 0.02],
      [-0.38, 1.2, -0.12],
      [-0.78, 1.44, 0.06],
    ],
    radius: 0.048,
    hitZone: [-0.55, 1.28, 0],
  },
  // Upper crown right
  {
    points: [
      [0.08, 0.88, 0.02],
      [0.44, 1.24, 0.14],
      [0.84, 1.46, -0.06],
    ],
    radius: 0.046,
    hitZone: [0.6, 1.32, 0],
  },
  // Center-back depth branch
  {
    points: [
      [0.02, 0.65, -0.04],
      [-0.1, 1.08, -0.45],
      [0.15, 1.38, -0.65],
    ],
    radius: 0.045,
  },
];

const BLOSSOM_CENTERS: [number, number, number][] = [
  [-1.42, 1.08, 0.08],
  [-1.08, 0.94, -0.1],
  [-0.78, 1.42, 0.08],
  [-0.44, 1.24, -0.12],
  [0.05, 1.48, 0.05],
  [0.48, 1.34, 0.14],
  [0.84, 1.44, -0.06],
  [1.18, 1.02, 0.08],
  [1.48, 1.16, -0.05],
  [0.15, 1.34, -0.6],
  [-0.58, 0.82, 0.22],
  [0.68, 0.88, -0.18],
];

const TOTAL_BLOSSOMS = 340;

function createBlossomTexture(): THREE.CanvasTexture | null {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  ctx.clearRect(0, 0, 128, 128);
  ctx.translate(64, 64);

  // Draw 5 organic sakura petals
  for (let i = 0; i < 5; i++) {
    ctx.save();
    ctx.rotate((i * Math.PI * 2) / 5);
    const grad = ctx.createRadialGradient(0, -26, 4, 0, -26, 32);
    grad.addColorStop(0, '#fff5f8');
    grad.addColorStop(0.55, '#ffb7c9');
    grad.addColorStop(1, '#e94f86');
    ctx.fillStyle = grad;

    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(-18, -14, -22, -44, -4, -52);
    ctx.lineTo(0, -45);
    ctx.lineTo(4, -52);
    ctx.bezierCurveTo(22, -44, 18, -14, 0, 0);
    ctx.fill();
    ctx.restore();
  }

  // Warm pollen center
  ctx.fillStyle = '#ebcb63';
  ctx.beginPath();
  ctx.arc(0, 0, 7, 0, Math.PI * 2);
  ctx.fill();

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

export function ProceduralCherryTree({ onBranchHover }: ProceduralCherryTreeProps) {
  const blossomRef = useRef<THREE.InstancedMesh>(null);
  const lastHoverRef = useRef<number>(0);

  const blossomTexture = useMemo(() => createBlossomTexture(), []);

  const branchGeometries = useMemo(() => {
    return BRANCHES.map((b) => {
      const curve = new THREE.CatmullRomCurve3(b.points.map((p) => new THREE.Vector3(...p)));
      return new THREE.TubeGeometry(curve, 20, b.radius, 10, false);
    });
  }, []);

  useEffect(() => {
    const mesh = blossomRef.current;
    if (!mesh) return;

    const dummy = new THREE.Object3D();
    const color = new THREE.Color();
    const palette = ['#ffffff', '#ffe3ec', '#ffb7c9', '#ff9db8', '#f783ac'];

    for (let i = 0; i < TOTAL_BLOSSOMS; i++) {
      const center = BLOSSOM_CENTERS[i % BLOSSOM_CENTERS.length];
      const spread = 0.42;
      dummy.position.set(
        center[0] + (Math.random() - 0.5) * spread * 1.45,
        center[1] + (Math.random() - 0.5) * spread,
        center[2] + (Math.random() - 0.5) * spread * 1.25
      );
      dummy.rotation.set(
        (Math.random() - 0.5) * 1.4,
        Math.random() * Math.PI * 2,
        (Math.random() - 0.5) * 1.4
      );
      const scale = 0.14 + Math.random() * 0.11;
      dummy.scale.set(scale, scale, scale);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);

      color.set(palette[i % palette.length]);
      mesh.setColorAt(i, color);
    }

    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, []);

  const handlePointerOver = (e: ThreeEvent<PointerEvent>, pos: [number, number, number]) => {
    e.stopPropagation();
    const now = performance.now();
    if (now - lastHoverRef.current < 320) return;
    lastHoverRef.current = now;
    onBranchHover(pos);
  };

  return (
    <group position={[0, -0.05, 0]}>
      {/* Bark branches */}
      {branchGeometries.map((geo, idx) => (
        <mesh key={idx} geometry={geo} castShadow receiveShadow>
          <meshStandardMaterial color="#3c2620" roughness={0.88} metalness={0.05} />
        </mesh>
      ))}

      {/* Invisible branch hover hit zones */}
      {BRANCHES.map((b, idx) =>
        b.hitZone ? (
          <mesh
            key={`hit-${idx}`}
            position={b.hitZone}
            onPointerOver={(e) => handlePointerOver(e, b.hitZone!)}
          >
            <sphereGeometry args={[0.38, 8, 8]} />
            <meshBasicMaterial transparent opacity={0} depthWrite={false} />
          </mesh>
        ) : null
      )}

      {/* Instanced 5-petal sakura blossom cards */}
      <instancedMesh ref={blossomRef} args={[undefined, undefined, TOTAL_BLOSSOMS]}>
        <planeGeometry args={[1, 1]} />
        <meshBasicMaterial
          map={blossomTexture ?? undefined}
          transparent
          alphaTest={0.25}
          side={THREE.DoubleSide}
        />
      </instancedMesh>
    </group>
  );
}
