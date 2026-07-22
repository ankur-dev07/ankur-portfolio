"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function FloatingRings() {
  const ring1 = useRef<THREE.Mesh>(null);
  const ring2 = useRef<THREE.Mesh>(null);
  const ring3 = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (ring1.current) {
      ring1.current.rotation.x = t * 0.15;
      ring1.current.rotation.y = t * 0.08;
    }
    if (ring2.current) {
      ring2.current.rotation.x = -t * 0.1;
      ring2.current.rotation.z = t * 0.12;
    }
    if (ring3.current) {
      ring3.current.rotation.y = t * 0.06;
      ring3.current.rotation.z = -t * 0.09;
    }
  });

  return (
    <>
      <mesh ref={ring1} rotation={[Math.PI / 3, 0, 0]}>
        <torusGeometry args={[3.2, 0.008, 16, 100]} />
        <meshStandardMaterial
          color="#d4af37"
          metalness={0.9}
          roughness={0.15}
          transparent
          opacity={0.4}
        />
      </mesh>
      <mesh ref={ring2} rotation={[Math.PI / 4, Math.PI / 6, 0]}>
        <torusGeometry args={[3.7, 0.006, 16, 100]} />
        <meshStandardMaterial
          color="#f5f3ee"
          metalness={0.8}
          roughness={0.2}
          transparent
          opacity={0.25}
        />
      </mesh>
      <mesh ref={ring3} rotation={[0, Math.PI / 3, Math.PI / 5]}>
        <torusGeometry args={[4.2, 0.005, 16, 100]} />
        <meshStandardMaterial
          color="#8a7228"
          metalness={0.9}
          roughness={0.1}
          transparent
          opacity={0.3}
        />
      </mesh>
    </>
  );
}
