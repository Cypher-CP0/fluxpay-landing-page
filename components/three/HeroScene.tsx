"use client";

import { MutableRefObject } from "react";
import { Canvas } from "@react-three/fiber";
import CoinCoil from "./CoinCoil";
import SkyEnvironment from "./SkyEnvironment";

type Props = { progress: MutableRefObject<number>; active: boolean; reduced: boolean };

export default function HeroScene({ progress, active, reduced }: Props) {
  return (
    <Canvas
      className="gl"
      dpr={[1, 2]}
      frameloop={active ? "always" : "never"}
      camera={{ fov: 28, position: [0, 0, 16], near: 0.1, far: 100 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      aria-hidden="true"
    >
      <ambientLight color="#4a5aa8" intensity={0.25} />
      <directionalLight color="#dfe6ff" intensity={1.1} position={[3, 6, 6]} />
      <SkyEnvironment />
      <CoinCoil progress={progress} reduced={reduced} />
    </Canvas>
  );
}
