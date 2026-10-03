"use client";

import { useMemo } from "react";
import * as THREE from "three";
import { Environment, Lightformer } from "@react-three/drei";
import { clamp, smooth } from "@/lib/math";

/** Navy dome with a few softboxes, baked once into an env map. No HDR download needed. */
export default function SkyEnvironment() {
  const dome = useMemo(() => {
    const geo = new THREE.SphereGeometry(10, 32, 16);
    const pos = geo.attributes.position;
    const lo = new THREE.Color(0x03040c);
    const hi = new THREE.Color(0x1d2c86);
    const c = new THREE.Color();
    const colors: number[] = [];
    for (let i = 0; i < pos.count; i++) {
      const y = pos.getY(i) / 10;
      c.copy(lo).lerp(hi, smooth(clamp((y + 0.5) / 1.4)));
      colors.push(c.r, c.g, c.b);
    }
    geo.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
    return geo;
  }, []);

  return (
    <Environment resolution={256} frames={1}>
      <mesh geometry={dome}>
        <meshBasicMaterial vertexColors side={THREE.BackSide} toneMapped={false} />
      </mesh>
      <Lightformer form="rect" intensity={2.6} color="#ffffff" position={[1, 7, 3]} scale={[9, 2.5, 1]} target={[0, 0, 0]} />
      <Lightformer form="rect" intensity={2.2} color="#8ea6ff" position={[-7.5, 1.5, 2]} scale={[1.6, 7, 1]} target={[0, 0, 0]} />
      <Lightformer form="rect" intensity={1.4} color="#cfd8ff" position={[7, -1, 4]} scale={[2.5, 4, 1]} target={[0, 0, 0]} />
      <Lightformer form="rect" intensity={1.2} color="#3e63ff" position={[0, -6, -5]} scale={[6, 2, 1]} target={[0, 0, 0]} />
    </Environment>
  );
}
