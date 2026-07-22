"use client";

import { useRef, useMemo, useState, useEffect } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

const PARTICLE_COUNT = 3200;
const RADIUS = 2.4;

export default function ParticleCore() {
  const pointsRef = useRef<THREE.Points>(null);
  const groupRef = useRef<THREE.Group>(null);
  const { viewport } = useThree();
  const [exploded, setExploded] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setExploded(true), 300);
    return () => clearTimeout(t);
  }, []);

  const { positions, targetPositions, randoms } = useMemo(() => {
    const positions = new Float32Array(PARTICLE_COUNT * 3);
    const targetPositions = new Float32Array(PARTICLE_COUNT * 3);
    const randoms = new Float32Array(PARTICLE_COUNT);

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      // start: tiny cluster at center (pre-explosion)
      positions[i * 3] = (Math.random() - 0.5) * 0.1;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 0.1;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 0.1;

      // target: fibonacci sphere distribution for even spread
      const phi = Math.acos(1 - (2 * (i + 0.5)) / PARTICLE_COUNT);
      const theta = Math.PI * (1 + Math.sqrt(5)) * (i + 0.5);
      const r = RADIUS * (0.85 + Math.random() * 0.3);

      targetPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      targetPositions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      targetPositions[i * 3 + 2] = r * Math.cos(phi);

      randoms[i] = Math.random();
    }

    return { positions, targetPositions, randoms };
  }, []);

  const progressRef = useRef(0);
  const mouseTarget = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouseTarget.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseTarget.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  useFrame((state, delta) => {
    if (!pointsRef.current) return;
    const geo = pointsRef.current.geometry;
    const posAttr = geo.attributes.position as THREE.BufferAttribute;

    if (exploded && progressRef.current < 1) {
      progressRef.current = Math.min(1, progressRef.current + delta * 0.7);
      const ease = 1 - Math.pow(1 - progressRef.current, 3);

      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const idx = i * 3;
        const wobble = Math.sin(state.clock.elapsedTime * 1.5 + randoms[i] * 10) * 0.03;
        posAttr.array[idx] =
          positions[idx] + (targetPositions[idx] - positions[idx]) * ease + wobble;
        posAttr.array[idx + 1] =
          positions[idx + 1] + (targetPositions[idx + 1] - positions[idx + 1]) * ease + wobble;
        posAttr.array[idx + 2] =
          positions[idx + 2] + (targetPositions[idx + 2] - positions[idx + 2]) * ease;
      }
      posAttr.needsUpdate = true;
    } else if (progressRef.current >= 1) {
      // idle ambient wobble after settling
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const idx = i * 3;
        const wobble = Math.sin(state.clock.elapsedTime * 1.2 + randoms[i] * 10) * 0.025;
        posAttr.array[idx + 1] = targetPositions[idx + 1] + wobble;
      }
      posAttr.needsUpdate = true;
    }

    // Smooth rotation following mouse (group rotation, not per-particle)
    if (groupRef.current) {
      groupRef.current.rotation.y +=
        (mouseTarget.current.x * 0.6 - groupRef.current.rotation.y) * 0.02 +
        delta * 0.05;
      groupRef.current.rotation.x +=
        (mouseTarget.current.y * 0.3 - groupRef.current.rotation.x) * 0.02;
    }
  });

  return (
    <group ref={groupRef} scale={Math.min(viewport.width / 8, 1.1)}>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={PARTICLE_COUNT}
            array={positions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.02}
          color="#f2d98a"
          transparent
          opacity={0.9}
          sizeAttenuation
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>

      {/* inner glow sphere for depth */}
      <mesh>
        <sphereGeometry args={[0.55, 32, 32]} />
        <meshBasicMaterial color="#d4af37" transparent opacity={0.08} />
      </mesh>
    </group>
  );
}
