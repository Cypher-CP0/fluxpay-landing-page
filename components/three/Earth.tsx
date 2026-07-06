"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

export const GLOBE_RADIUS = 2;

/* ------------------------------------------------------------------ */
/* Procedural texture generation                                       */
/*                                                                     */
/* The Earth's color map, night-lights map, and cloud map are painted  */
/* onto offscreen canvases at runtime using 3D value noise sampled on  */
/* the sphere (seamless by construction). No texture downloads, no     */
/* loading states, no CDN failures — the planet always renders.        */
/* ------------------------------------------------------------------ */

const fract = (v: number) => v - Math.floor(v);

function hash3(x: number, y: number, z: number): number {
  return fract(Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453);
}

function noise3(x: number, y: number, z: number): number {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const zi = Math.floor(z);
  const xf = x - xi;
  const yf = y - yi;
  const zf = z - zi;
  const u = xf * xf * (3 - 2 * xf);
  const v = yf * yf * (3 - 2 * yf);
  const w = zf * zf * (3 - 2 * zf);

  const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

  const c000 = hash3(xi, yi, zi);
  const c100 = hash3(xi + 1, yi, zi);
  const c010 = hash3(xi, yi + 1, zi);
  const c110 = hash3(xi + 1, yi + 1, zi);
  const c001 = hash3(xi, yi, zi + 1);
  const c101 = hash3(xi + 1, yi, zi + 1);
  const c011 = hash3(xi, yi + 1, zi + 1);
  const c111 = hash3(xi + 1, yi + 1, zi + 1);

  return lerp(
    lerp(lerp(c000, c100, u), lerp(c010, c110, u), v),
    lerp(lerp(c001, c101, u), lerp(c011, c111, u), v),
    w,
  );
}

function fbm(x: number, y: number, z: number): number {
  let amplitude = 0.55;
  let frequency = 1;
  let sum = 0;
  for (let octave = 0; octave < 4; octave++) {
    sum += amplitude * noise3(x * frequency, y * frequency, z * frequency);
    frequency *= 2.05;
    amplitude *= 0.5;
  }
  return sum; // ~[0, 1.05]
}

const smoothstep = (a: number, b: number, t: number) => {
  const x = Math.min(1, Math.max(0, (t - a) / (b - a)));
  return x * x * (3 - 2 * x);
};

interface EarthTextures {
  color: THREE.Texture;
  lights: THREE.Texture;
  clouds: THREE.Texture;
}

function generateEarthTextures(): EarthTextures | null {
  if (typeof document === "undefined") return null;

  const W = 512;
  const H = 256;

  const makeCanvas = () => {
    const canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = H;
    return canvas;
  };

  const colorCanvas = makeCanvas();
  const lightsCanvas = makeCanvas();
  const cloudsCanvas = makeCanvas();
  const colorCtx = colorCanvas.getContext("2d")!;
  const lightsCtx = lightsCanvas.getContext("2d")!;
  const cloudsCtx = cloudsCanvas.getContext("2d")!;

  const colorImg = colorCtx.createImageData(W, H);
  const lightsImg = lightsCtx.createImageData(W, H);
  const cloudsImg = cloudsCtx.createImageData(W, H);

  for (let y = 0; y < H; y++) {
    const lat = Math.PI * (0.5 - y / H);
    const cosLat = Math.cos(lat);
    const sinLat = Math.sin(lat);

    for (let x = 0; x < W; x++) {
      const lon = 2 * Math.PI * (x / W);
      const dx = cosLat * Math.cos(lon);
      const dy = sinLat;
      const dz = cosLat * Math.sin(lon);

      // Elevation: broad continents + fine coastline detail.
      const continents = fbm(dx * 2.2 + 5.2, dy * 2.2 + 1.1, dz * 2.2 + 9.4);
      const detail = fbm(dx * 5.6 + 3.1, dy * 5.6 + 8.7, dz * 5.6 + 2.9);
      const elevation = continents * 0.78 + detail * 0.3;

      let r: number;
      let g: number;
      let b: number;

      if (elevation <= 0.5) {
        // Ocean: deep blue rising to a brighter shelf near coasts.
        const depth = smoothstep(0.15, 0.5, elevation);
        r = 9 + depth * 16;
        g = 33 + depth * 52;
        b = 88 + depth * 84;
        // Shallow coastal band
        const shelf = smoothstep(0.465, 0.5, elevation);
        r += shelf * 14;
        g += shelf * 34;
        b += shelf * 30;
      } else {
        // Land: teal lowlands -> lighter highlands -> rocky peaks.
        const height = smoothstep(0.5, 0.86, elevation);
        r = 42 + height * 106;
        g = 148 + height * 62;
        b = 108 + height * 58;
        if (elevation > 0.78) {
          const rock = smoothstep(0.78, 0.92, elevation);
          r = r * (1 - rock) + 205 * rock;
          g = g * (1 - rock) + 208 * rock;
          b = b * (1 - rock) + 214 * rock;
        }
      }

      // Polar ice caps.
      const ice = smoothstep(1.18, 1.44, Math.abs(lat));
      r = r * (1 - ice) + 218 * ice;
      g = g * (1 - ice) + 231 * ice;
      b = b * (1 - ice) + 246 * ice;

      const index = (y * W + x) * 4;
      colorImg.data[index] = r;
      colorImg.data[index + 1] = g;
      colorImg.data[index + 2] = b;
      colorImg.data[index + 3] = 255;

      // Night-side city lights: warm clusters on lowland coasts.
      let light = 0;
      if (elevation > 0.5 && elevation < 0.72 && Math.abs(lat) < 1.05) {
        const cities = fbm(dx * 9.5 + 11.3, dy * 9.5 + 4.2, dz * 9.5 + 6.8);
        const sparkle = hash3(x * 1.7, y * 2.3, 5.0);
        if (cities > 0.58 && sparkle > 0.45) {
          light = smoothstep(0.58, 0.78, cities) * (0.45 + sparkle * 0.55);
        }
      }
      lightsImg.data[index] = 255 * light;
      lightsImg.data[index + 1] = 186 * light;
      lightsImg.data[index + 2] = 120 * light;
      lightsImg.data[index + 3] = 255;

      // Clouds: alphaMap reads the green channel, so paint grayscale.
      const cloud = fbm(dx * 3.3 + 17.7, dy * 3.7 + 2.2, dz * 3.3 + 13.1);
      const swirl = fbm(dx * 7.1 + 1.4, dy * 7.1 + 9.9, dz * 7.1 + 3.3);
      let density = smoothstep(0.5, 0.8, cloud * 0.75 + swirl * 0.35);
      density *= 1 - smoothstep(1.15, 1.5, Math.abs(lat)) * 0.6;
      const cloudValue = 255 * density;
      cloudsImg.data[index] = cloudValue;
      cloudsImg.data[index + 1] = cloudValue;
      cloudsImg.data[index + 2] = cloudValue;
      cloudsImg.data[index + 3] = 255;
    }
  }

  colorCtx.putImageData(colorImg, 0, 0);
  lightsCtx.putImageData(lightsImg, 0, 0);
  cloudsCtx.putImageData(cloudsImg, 0, 0);

  const color = new THREE.CanvasTexture(colorCanvas);
  color.colorSpace = THREE.SRGBColorSpace;
  const lights = new THREE.CanvasTexture(lightsCanvas);
  lights.colorSpace = THREE.SRGBColorSpace;
  const clouds = new THREE.CanvasTexture(cloudsCanvas);

  return { color, lights, clouds };
}

/* ------------------------------------------------------------------ */
/* Texture loading                                                     */
/*                                                                     */
/* If real satellite maps exist in /public/textures they are used for  */
/* a photorealistic Earth; otherwise the procedural generator above    */
/* kicks in so the planet always renders. See README for where to      */
/* download free NASA-derived maps.                                    */
/* ------------------------------------------------------------------ */

const TEXTURE_PATHS = {
  day: "/textures/earth-day.jpg",
  night: "/textures/earth-night.jpg",
  clouds: "/textures/earth-clouds.jpg",
};

function useEarthTextures(): EarthTextures | null {
  const gl = useThree((state) => state.gl);
  const [textures, setTextures] = useState<EarthTextures | null>(null);

  useEffect(() => {
    let cancelled = false;
    const loader = new THREE.TextureLoader();

    Promise.allSettled([
      loader.loadAsync(TEXTURE_PATHS.day),
      loader.loadAsync(TEXTURE_PATHS.night),
      loader.loadAsync(TEXTURE_PATHS.clouds),
    ]).then(([day, night, clouds]) => {
      if (cancelled) {
        [day, night, clouds].forEach((result) => {
          if (result.status === "fulfilled") result.value.dispose();
        });
        return;
      }

      // Day + night maps are required for the realistic Earth; without
      // them, fall back to the fully procedural planet.
      if (day.status !== "fulfilled" || night.status !== "fulfilled") {
        setTextures(generateEarthTextures());
        return;
      }

      const anisotropy = Math.min(8, gl.capabilities.getMaxAnisotropy?.() ?? 1);
      day.value.colorSpace = THREE.SRGBColorSpace;
      night.value.colorSpace = THREE.SRGBColorSpace;
      day.value.anisotropy = anisotropy;
      night.value.anisotropy = anisotropy;

      // Clouds are a nice-to-have — synthesize them if the map is missing.
      const cloudTexture =
        clouds.status === "fulfilled"
          ? clouds.value
          : generateEarthTextures()!.clouds;
      cloudTexture.anisotropy = anisotropy;

      setTextures({ color: day.value, lights: night.value, clouds: cloudTexture });
    });

    return () => {
      cancelled = true;
    };
  }, [gl]);

  return textures;
}

/* ------------------------------------------------------------------ */
/* Atmosphere shaders                                                  */
/* ------------------------------------------------------------------ */

const atmosphereVertex = /* glsl */ `
  varying vec3 vNormal;
  void main() {
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

// Halo billowing outward past the limb.
const haloFragment = /* glsl */ `
  varying vec3 vNormal;
  void main() {
    float intensity = pow(0.66 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 2.0);
    gl_FragColor = vec4(0.34, 0.52, 1.0, 1.0) * intensity * 1.35;
  }
`;

// Thin bright fresnel rim hugging the surface.
const rimFragment = /* glsl */ `
  varying vec3 vNormal;
  void main() {
    float intensity = pow(0.74 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 3.2);
    gl_FragColor = vec4(0.55, 0.82, 1.0, 1.0) * intensity;
  }
`;

/**
 * A stylized-but-recognizable Earth: procedural continents over deep
 * blue oceans, drifting cloud layer, warm night-side city lights,
 * fresnel rim, and an additive atmosphere halo. Rotates slowly.
 */
export default function Earth() {
  const spinGroup = useRef<THREE.Group>(null);
  const cloudMesh = useRef<THREE.Mesh>(null);

  const textures = useEarthTextures();

  const haloMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: atmosphereVertex,
        fragmentShader: haloFragment,
        blending: THREE.AdditiveBlending,
        side: THREE.BackSide,
        transparent: true,
        depthWrite: false,
      }),
    [],
  );

  const rimMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: atmosphereVertex,
        fragmentShader: rimFragment,
        blending: THREE.AdditiveBlending,
        transparent: true,
        depthWrite: false,
      }),
    [],
  );

  useFrame((_, delta) => {
    if (spinGroup.current) spinGroup.current.rotation.y += delta * 0.035;
    if (cloudMesh.current) cloudMesh.current.rotation.y += delta * 0.012;
  });

  if (!textures) return null;

  return (
    <group rotation={[0, 0, -0.16]}>
      {/* Atmosphere halo */}
      <mesh scale={1.24}>
        <sphereGeometry args={[GLOBE_RADIUS, 48, 48]} />
        <primitive object={haloMaterial} attach="material" />
      </mesh>

      <group ref={spinGroup}>
        {/* Surface */}
        <mesh>
          <sphereGeometry args={[GLOBE_RADIUS, 64, 64]} />
          <meshStandardMaterial
            map={textures.color}
            roughness={0.82}
            metalness={0.04}
            emissiveMap={textures.lights}
            emissive="#FFFFFF"
            emissiveIntensity={0.9}
          />
        </mesh>

        {/* Cloud layer */}
        <mesh ref={cloudMesh} scale={1.014}>
          <sphereGeometry args={[GLOBE_RADIUS, 48, 48]} />
          <meshStandardMaterial
            color="#FFFFFF"
            alphaMap={textures.clouds}
            transparent
            opacity={0.5}
            depthWrite={false}
            roughness={1}
          />
        </mesh>
      </group>

      {/* Fresnel rim (outside the spin group so it stays camera-aligned) */}
      <mesh scale={1.004}>
        <sphereGeometry args={[GLOBE_RADIUS, 48, 48]} />
        <primitive object={rimMaterial} attach="material" />
      </mesh>
    </group>
  );
}
