"use client";

import { MutableRefObject, useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";
import { pointer } from "@/lib/pointer";
import { clamp, smooth } from "@/lib/math";

const COUNT = 18;
const Z = new THREE.Vector3(0, 0, 1);

/** Path the coins sit on while coiled (top of page). */
const COILED = new THREE.CatmullRomCurve3([
  new THREE.Vector3(-1.2, 0.9, -0.4),
  new THREE.Vector3(-0.2, 1.35, 0.2),
  new THREE.Vector3(0.85, 1.15, 0.3),
  new THREE.Vector3(1.4, 0.4, -0.1),
]);

/** Long sweeping arc the coins spread onto as the hero scrolls away. */
const RELEASED = new THREE.CatmullRomCurve3([
  new THREE.Vector3(-1.4, 2.5, -1.6),
  new THREE.Vector3(0.4, 2.3, -0.6),
  new THREE.Vector3(1.8, 1.0, 0.2),
  new THREE.Vector3(1.5, -0.8, 0.9),
  new THREE.Vector3(0.2, -2.0, 1.4),
  new THREE.Vector3(-1.2, -2.4, 1.8),
]);

type Props = { progress: MutableRefObject<number>; reduced: boolean };

export default function CoinCoil({ progress, reduced }: Props) {
  const group = useRef<THREE.Group>(null);
  const coins = useRef<(THREE.Group | null)[]>([]);
  const eased = useRef(0);
  const look = useRef({ x: 0, y: 0 });
  const width = useThree((s) => s.size.width);
  const height = useThree((s) => s.size.height);
  const mobile = width < 760;

  const { body, ring, rimMat, faceMat, ringMat } = useMemo(() => {
    const body = new THREE.CylinderGeometry(1, 1, 0.07, 96, 1, false);
    body.rotateX(Math.PI / 2);
    return {
      body,
      ring: new THREE.TorusGeometry(0.965, 0.022, 12, 96),
      rimMat: new THREE.MeshStandardMaterial({ color: 0xe6ebff, metalness: 1, roughness: 0.16, envMapIntensity: 1.4 }),
      faceMat: new THREE.MeshPhysicalMaterial({
        color: "#5a70b4", metalness: 0.55, roughness: 0.22, clearcoat: 1, clearcoatRoughness: 0.08,
        envMapIntensity: 1.3, transparent: true, opacity: 0.9,
      }),
      ringMat: new THREE.MeshStandardMaterial({ color: 0xffffff, metalness: 1, roughness: 0.1, envMapIntensity: 1.8 }),
    };
  }, []);
  // Cylinder groups: 0 = side (rim), 1 = top face, 2 = bottom face
  const bodyMats = useMemo(() => [rimMat, faceMat, faceMat], [rimMat, faceMat]);

  const tmp = useMemo(
    () => ({ a: new THREE.Vector3(), b: new THREE.Vector3(), ta: new THREE.Vector3(), tb: new THREE.Vector3(), q: new THREE.Quaternion(), qt: new THREE.Quaternion() }),
    [],
  );

  useFrame((state, dt) => {
    const g = group.current;
    if (!g) return;
    eased.current = reduced ? progress.current : THREE.MathUtils.damp(eased.current, progress.current, 6, dt);
    look.current.x = THREE.MathUtils.damp(look.current.x, pointer.x, 3, dt);
    look.current.y = THREE.MathUtils.damp(look.current.y, pointer.y, 3, dt);
    const e = smooth(clamp(eased.current * 1.15));
    const { a, b, ta, tb, q, qt } = tmp;

    for (let i = 0; i < COUNT; i++) {
      const coin = coins.current[i];
      if (!coin) continue;
      const u = i / (COUNT - 1);
      COILED.getPoint(u, a);
      RELEASED.getPoint(u, b);
      COILED.getTangent(u, ta);
      RELEASED.getTangent(u, tb);
      a.lerp(b, e);
      ta.lerp(tb, e).normalize();
      coin.position.copy(a);
      q.setFromUnitVectors(Z, ta);
      qt.setFromAxisAngle(ta, u * 1.6 + e * 1.2);
      coin.quaternion.copy(qt.multiply(q));
    }

    const t = reduced ? 0 : state.clock.elapsedTime;
    g.scale.setScalar(mobile ? 0.66 : Math.min(0.95, height / 900));
    g.position.set(mobile ? 0 : 1.4, (mobile ? 1.3 : 0.2) - e * 0.2, 0);
    g.rotation.set(
      Math.cos(t * 0.2) * 0.08 + look.current.y * 0.1,
      Math.sin(t * 0.25) * 0.22 + look.current.x * 0.18 - e * 0.35,
      -0.15 + e * 0.2,
    );
  });

  return (
    <group ref={group}>
      {Array.from({ length: COUNT }, (_, i) => (
        <group key={i} ref={(el) => { coins.current[i] = el; }}>
          <mesh geometry={body} material={bodyMats} />
          <mesh geometry={ring} material={ringMat} position-z={0.036} />
          <mesh geometry={ring} material={ringMat} position-z={-0.036} />
        </group>
      ))}
    </group>
  );
}
