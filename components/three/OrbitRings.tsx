"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { GLOBE_RADIUS } from "@/components/three/Earth";

/** Thin counter-rotating rings that frame the globe's orbital plane. */
export default function OrbitRings() {
  const ringA = useRef<THREE.Mesh>(null);
  const ringB = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (ringA.current) ringA.current.rotation.z += delta * 0.06;
    if (ringB.current) ringB.current.rotation.z -= delta * 0.045;
  });

  return (
    <group>
      <mesh ref={ringA} rotation={[Math.PI / 2.25, 0.15, 0]}>
        <torusGeometry args={[GLOBE_RADIUS * 1.55, 0.005, 8, 160]} />
        <meshBasicMaterial color="#22D3EE" transparent opacity={0.22} />
      </mesh>
      <mesh ref={ringB} rotation={[Math.PI / 2.05, -0.22, 0.4]}>
        <torusGeometry args={[GLOBE_RADIUS * 1.85, 0.004, 8, 160]} />
        <meshBasicMaterial color="#A855F7" transparent opacity={0.16} />
      </mesh>
    </group>
  );
}
