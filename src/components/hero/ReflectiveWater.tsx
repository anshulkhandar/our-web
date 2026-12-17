'use client';

import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export function ReflectiveWater() {
  const matRef = useRef<THREE.ShaderMaterial>(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uColorA: { value: new THREE.Color('#f6d7e4') },
      uColorB: { value: new THREE.Color('#e998b8') },
    }),
    []
  );

  useFrame((_, delta) => {
    if (matRef.current) {
      matRef.current.uniforms.uTime.value += Math.min(delta, 0.05);
    }
  });

  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.86, 0]} receiveShadow>
      <circleGeometry args={[3.4, 48]} />
      <shaderMaterial
        ref={matRef}
        transparent
        uniforms={uniforms}
        vertexShader={`
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `}
        fragmentShader={`
          uniform float uTime;
          uniform vec3 uColorA;
          uniform vec3 uColorB;
          varying vec2 vUv;

          void main() {
            vec2 centered = vUv - 0.5;
            float dist = length(centered);
            float ripple = sin(dist * 26.0 - uTime * 2.2) * 0.5 + 0.5;
            float fresnel = smoothstep(0.12, 0.5, dist);
            vec3 col = mix(uColorA, uColorB, ripple * 0.35 + fresnel * 0.45);
            float alpha = smoothstep(0.5, 0.32, dist) * 0.72;
            gl_FragColor = vec4(col, alpha);
          }
        `}
      />
    </mesh>
  );
}

