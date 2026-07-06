"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

/**
 * The shared universe behind the hero and the payment journey.
 *
 * One continuous starfield (three parallax layers) plus faint nebulae
 * spans both sections, so there is no visual seam where the Earth
 * scene ends and the How-It-Works constellation begins — the
 * background never changes, only the content travelling through it.
 */

interface Star {
  left: number;
  top: number;
  size: number;
  opacity: number;
  twinkle: boolean;
}

function makeStars(count: number, seed: number, sizeBase: number): Star[] {
  return Array.from({ length: count }, (_, i) => {
    const a = (i * 137 + seed * 61) % 100;
    const b = (i * 89 + seed * 23) % 100;
    return {
      left: a,
      top: (b + i * 0.13) % 100,
      size: sizeBase + ((i * 7 + seed) % 3) * 0.5,
      opacity: 0.12 + ((i * 11 + seed * 5) % 45) / 100,
      twinkle: (i * 13 + seed) % 6 === 0,
    };
  });
}

const LAYERS = [
  { stars: makeStars(70, 1, 1), drift: -3 },   // far — barely moves
  { stars: makeStars(34, 2, 1.5), drift: -9 }, // mid
  { stars: makeStars(14, 3, 2), drift: -18 },  // near — most parallax
];

export default function SpaceBackdrop() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReduced || !rootRef.current) return;

    const context = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-star-layer]").forEach((layer, i) => {
        gsap.to(layer, {
          yPercent: LAYERS[i].drift,
          ease: "none",
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 1,
          },
        });
      });
    }, rootRef);

    return () => context.revert();
  }, []);

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Faint nebulae */}
      <div className="absolute left-[8%] top-[22%] h-[420px] w-[520px] rounded-full bg-flux-violet/[0.05] blur-[110px]" />
      <div className="absolute right-[4%] top-[58%] h-[460px] w-[560px] rounded-full bg-flux-blue/[0.06] blur-[120px]" />
      <div className="absolute left-[30%] top-[78%] h-[360px] w-[420px] rounded-full bg-flux-cyan/[0.04] blur-[100px]" />

      {/* Parallax star layers */}
      {LAYERS.map((layer, layerIndex) => (
        <div key={layerIndex} data-star-layer className="absolute inset-0">
          {layer.stars.map((star, starIndex) => (
            <span
              key={starIndex}
              className={star.twinkle ? "absolute rounded-full bg-white animate-pulse-glow" : "absolute rounded-full bg-white"}
              style={{
                left: `${star.left}%`,
                top: `${star.top}%`,
                width: star.size,
                height: star.size,
                opacity: star.opacity,
              }}
            />
          ))}
        </div>
      ))}
    </div>
  );
}
