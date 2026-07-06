"use client";

import { useEffect, useRef } from "react";
import {
  BitcoinCoin,
  EthereumCoin,
  SolanaCoin,
  UsdcCoin,
  UsdtCoin,
} from "@/components/ui/CryptoIcons";

interface OrbitConfig {
  id: string;
  /** Ellipse radii as a fraction of the container's half-size. */
  rx: number;
  ry: number;
  /** Radians per second. */
  speed: number;
  offset: number;
  size: number;
  render: (size: number) => JSX.Element;
}

const ORBITS: OrbitConfig[] = [
  { id: "sol", rx: 0.86, ry: 0.3, speed: 0.3, offset: 0.4, size: 46, render: (s) => <SolanaCoin size={s} /> },
  { id: "usdc", rx: 0.7, ry: 0.24, speed: 0.42, offset: 2.4, size: 42, render: (s) => <UsdcCoin size={s} /> },
  { id: "eth", rx: 0.98, ry: 0.36, speed: 0.22, offset: 4.2, size: 38, render: (s) => <EthereumCoin size={s} /> },
  { id: "btc", rx: 1.08, ry: 0.42, speed: 0.17, offset: 1.5, size: 40, render: (s) => <BitcoinCoin size={s} /> },
  { id: "usdt", rx: 0.78, ry: 0.28, speed: 0.36, offset: 5.4, size: 34, render: (s) => <UsdtCoin size={s} /> },
];

/**
 * Crypto coins orbiting the globe on tilted elliptical paths.
 *
 * Rendered as DOM elements outside the WebGL canvas so they can flip
 * z-index as they pass the back of the orbit — in front of the Earth
 * on the near side (z-30), behind it on the far side (z-[4], under
 * the canvas at z-10). Depth is reinforced with scale, opacity, and
 * a touch of blur. Scroll position feeds into the orbit angle so the
 * ring visibly reacts as you move down the page.
 */
export default function OrbitingCoins() {
  const containerRef = useRef<HTMLDivElement>(null);
  const coinRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let half = { x: container.clientWidth / 2, y: container.clientHeight / 2 };
    const resizeObserver = new ResizeObserver(() => {
      half = { x: container.clientWidth / 2, y: container.clientHeight / 2 };
    });
    resizeObserver.observe(container);

    let frame = 0;
    let start = performance.now();

    const paint = (now: number) => {
      const elapsed = (now - start) / 1000;
      const scrollFeed = window.scrollY * 0.0016;

      ORBITS.forEach((orbit, index) => {
        const el = coinRefs.current[index];
        if (!el) return;

        const angle = prefersReduced
          ? orbit.offset
          : orbit.offset + elapsed * orbit.speed + scrollFeed;

        const x = Math.cos(angle) * orbit.rx * half.x;
        const depth = Math.sin(angle); // -1 (far) .. 1 (near)
        const y = depth * orbit.ry * half.y;

        const scale = 0.7 + 0.3 * ((depth + 1) / 2);
        const opacity = 0.45 + 0.55 * ((depth + 1) / 2);

        el.style.transform = `translate(-50%, -50%) translate(${x}px, ${y}px) scale(${scale})`;
        el.style.opacity = String(opacity);
        el.style.filter = depth < -0.15 ? "blur(2px)" : depth < 0.25 ? "blur(0.5px)" : "none";
        el.style.zIndex = depth > 0 ? "30" : "4";
      });

      if (!prefersReduced) frame = requestAnimationFrame(paint);
    };

    frame = requestAnimationFrame(paint);
    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0"
    >
      {ORBITS.map((orbit, index) => (
        <div
          key={orbit.id}
          ref={(el) => {
            coinRefs.current[index] = el;
          }}
          className="absolute left-1/2 top-1/2 will-change-transform"
        >
          {orbit.render(orbit.size)}
        </div>
      ))}
    </div>
  );
}
