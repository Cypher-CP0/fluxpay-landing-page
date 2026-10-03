"use client";

import { MutableRefObject, ReactNode } from "react";
import { Canvas } from "@react-three/fiber";
import FinRing from "./FinRing";
import SkyEnvironment from "./SkyEnvironment";

type Props = { progress: MutableRefObject<number>; active: boolean; reduced: boolean; children: ReactNode };

export default function FinaleScene({ progress, active, reduced, children }: Props) {
  return (
    <Canvas
      className="gl"
      dpr={[1, 2]}
      frameloop={active ? "always" : "never"}
      camera={{ fov: 32, position: [0, 5.4, 8.2], near: 0.1, far: 100 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
    >
      <hemisphereLight args={["#dfe6ff", "#101a48", 0.9]} />
      <directionalLight color="#ffffff" intensity={1.4} position={[-3, 8, 4]} />
      <pointLight color="#4f6dff" intensity={3.5} distance={12} decay={1} position={[0, 0.8, 0]} />
      <SkyEnvironment />
      <FinRing progress={progress} reduced={reduced}>{children}</FinRing>
    </Canvas>
  );
}
