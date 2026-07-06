"use client";

import { Suspense, useEffect, useRef, type ReactNode } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import Earth from "@/components/three/Earth";
import TransactionArcs from "@/components/three/TransactionArcs";
import OrbitRings from "@/components/three/OrbitRings";
import Particles from "@/components/three/Particles";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

/** Tilts the scene toward the pointer with lerped easing. */
function ParallaxRig({ children }: { children: ReactNode }) {
  const group = useRef<THREE.Group>(null);
  const target = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (event: MouseEvent) => {
      target.current.x = (event.clientX / window.innerWidth - 0.5) * 2;
      target.current.y = (event.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  useFrame(() => {
    if (!group.current) return;
    group.current.rotation.y = THREE.MathUtils.lerp(
      group.current.rotation.y,
      target.current.x * 0.18,
      0.04,
    );
    group.current.rotation.x = THREE.MathUtils.lerp(
      group.current.rotation.x,
      0.16 + target.current.y * 0.1,
      0.04,
    );
  });

  return <group ref={group}>{children}</group>;
}

/**
 * The hero centerpiece: a data globe with transaction arcs, orbital
 * rings, and ambient particles. Import dynamically with ssr: false.
 */
export default function GlobeScene() {
  const reduced = usePrefersReducedMotion();

  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0.4, 7], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      frameloop={reduced ? "demand" : "always"}
      aria-hidden="true"
    >
      {/* Key "sun" from the upper left, cool fill, cyan back-rim —
          bright enough that the planet reads as Earth, not eclipse. */}
      <ambientLight intensity={0.55} color="#AFC3FF" />
      <directionalLight position={[5, 3, 5]} intensity={2.6} color="#FFF3E2" />
      <directionalLight position={[-4, -1, 2]} intensity={0.5} color="#5B7CFA" />
      <pointLight position={[-6, 2, -5]} intensity={30} color="#22D3EE" />

      <Suspense fallback={null}>
        <ParallaxRig>
          <Earth />
          <TransactionArcs />
          <OrbitRings />
        </ParallaxRig>
        <Particles count={320} />
      </Suspense>
    </Canvas>
  );
}
