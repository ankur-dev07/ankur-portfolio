"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { EffectComposer, Bloom, Vignette, DepthOfField } from "@react-three/postprocessing";
import ParticleCore from "./ParticleCore";
import FloatingRings from "./FloatingRings";
import Starfield from "./Starfield";

export default function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 7], fov: 45 }}
      dpr={[1, 1.8]}
      gl={{ antialias: true, powerPreference: "high-performance" }}
      className="!absolute inset-0"
    >
      <color attach="background" args={["#050505"]} />
      <fog attach="fog" args={["#050505", 8, 18]} />

      <ambientLight intensity={0.3} />
      <pointLight position={[5, 4, 5]} intensity={2} color="#f2d98a" />
      <pointLight position={[-5, -3, -5]} intensity={1} color="#d4af37" />
      <directionalLight position={[0, 5, 3]} intensity={0.4} color="#ffffff" />

      <Suspense fallback={null}>
        <Starfield />
        <ParticleCore />
        <FloatingRings />
      </Suspense>

      <EffectComposer multisampling={0}>
        <Bloom
          intensity={0.9}
          luminanceThreshold={0.15}
          luminanceSmoothing={0.9}
          mipmapBlur
        />
        <DepthOfField focusDistance={0.01} focalLength={0.05} bokehScale={2} />
        <Vignette eskil={false} offset={0.2} darkness={0.9} />
      </EffectComposer>
    </Canvas>
  );
}
