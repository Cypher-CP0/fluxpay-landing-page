"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { GLOBE_RADIUS } from "@/components/three/Earth";

/** Deterministic PRNG so arcs are stable across renders. */
function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const ARC_COUNT = 8;

interface Arc {
  curve: THREE.QuadraticBezierCurve3;
  line: THREE.Line;
  speed: number;
  offset: number;
  color: THREE.Color;
}

/**
 * Transaction paths: bezier arcs hopping between points on the globe,
 * each with a bright pulse travelling along it — payments in flight.
 */
export default function TransactionArcs() {
  const pulseRefs = useRef<Array<THREE.Mesh | null>>([]);

  const arcs = useMemo<Arc[]>(() => {
    const random = mulberry32(1337);
    const cyan = new THREE.Color("#22D3EE");
    const violet = new THREE.Color("#A855F7");

    const randomPoint = () => {
      const u = random() * 2 - 1;
      const theta = random() * Math.PI * 2;
      const r = Math.sqrt(1 - u * u);
      return new THREE.Vector3(
        Math.cos(theta) * r,
        u,
        Math.sin(theta) * r,
      ).multiplyScalar(GLOBE_RADIUS);
    };

    return Array.from({ length: ARC_COUNT }, (_, i) => {
      const start = randomPoint();
      const end = randomPoint();
      const distance = start.distanceTo(end);
      const mid = start
        .clone()
        .add(end)
        .normalize()
        .multiplyScalar(GLOBE_RADIUS * (1.18 + distance * 0.14));

      const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
      const color = i % 2 === 0 ? cyan : violet;
      const geometry = new THREE.BufferGeometry().setFromPoints(
        curve.getPoints(56),
      );
      const material = new THREE.LineBasicMaterial({
        color,
        transparent: true,
        opacity: 0.32,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });

      return {
        curve,
        line: new THREE.Line(geometry, material),
        speed: 0.14 + random() * 0.2,
        offset: random(),
        color,
      };
    });
  }, []);

  useFrame(({ clock }) => {
    const time = clock.getElapsedTime();
    arcs.forEach((arc, i) => {
      const mesh = pulseRefs.current[i];
      if (!mesh) return;
      const t = (time * arc.speed + arc.offset) % 1;
      arc.curve.getPoint(t, mesh.position);
      // Pulses swell mid-flight and shrink near endpoints.
      const swell = Math.sin(t * Math.PI);
      mesh.scale.setScalar(0.65 + swell * 0.6);
    });
  });

  return (
    <group>
      {arcs.map((arc, i) => (
        <group key={i}>
          <primitive object={arc.line} />
          <mesh
            ref={(mesh) => {
              pulseRefs.current[i] = mesh;
            }}
          >
            <sphereGeometry args={[0.038, 10, 10]} />
            <meshBasicMaterial color={arc.color} transparent opacity={0.95} />
          </mesh>
        </group>
      ))}
    </group>
  );
}
