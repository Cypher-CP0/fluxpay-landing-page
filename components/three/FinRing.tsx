"use client";

import { MutableRefObject, ReactNode, useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import { smooth } from "@/lib/math";

const FINS = 72;

type Props = { progress: MutableRefObject<number>; reduced: boolean; children: ReactNode };

/** A crown of white blades around the dashboard phone. Turns as the finale scrolls. */
export default function FinRing({ progress, reduced, children }: Props) {
  const ring = useRef<THREE.Group>(null);
  const eased = useRef(0);
  const width = useThree((s) => s.size.width);
  const mobile = width < 820;

  const { geo, mat } = useMemo(
    () => ({
      geo: new THREE.BoxGeometry(0.03, 1.25, 1.1),
      mat: new THREE.MeshStandardMaterial({ color: 0xf2f4ff, roughness: 0.38, metalness: 0.05, envMapIntensity: 1.1 }),
    }),
    [],
  );

  useFrame((state, dt) => {
    const r = ring.current;
    if (!r) return;
    eased.current = reduced ? progress.current : THREE.MathUtils.damp(eased.current, progress.current, 6, dt);
    const e = smooth(eased.current);
    state.camera.position.set(0, 5.4 - e * 1.6, 8.2 - e * 0.5);
    state.camera.lookAt(0, mobile ? -1.05 : -0.2, 0);
    r.position.set(mobile ? 0 : 1.75, 0, 0);
    r.scale.setScalar(mobile ? 0.5 : 0.82);
    r.rotation.y = (reduced ? 0 : state.clock.elapsedTime * 0.05) + eased.current * 1.4;
  });

  return (
    <group ref={ring}>
      {Array.from({ length: FINS }, (_, i) => (
        <group key={i} rotation-y={(i / FINS) * Math.PI * 2}>
          <mesh geometry={geo} material={mat} position={[0, 0, 2.45]} rotation={[-0.18, 0, 0.42]} />
        </group>
      ))}
      {/* Html keeps the phone crisp DOM while pinning it to the ring's center */}
      <Html center position={[0, 0.3, 0]} zIndexRange={[2, 0]} style={{ pointerEvents: "none" }}>
        {children}
      </Html>
    </group>
  );
}
