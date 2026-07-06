"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { gsap } from "@/lib/gsap";
import { cn } from "@/lib/utils";

interface ScrollCoinProps {
  children: ReactNode;
  className?: string;
  /** Vertical travel in px while the coin crosses the viewport. */
  drift?: number;
  rotate?: number;
}

/**
 * A crypto coin that rides the scroll: it fades in, drifts along a
 * scrubbed path, and rotates as the section moves through the
 * viewport. Position it with `className` and layer it with z-index
 * so it passes behind or in front of nearby content.
 */
export default function ScrollCoin({
  children,
  className,
  drift = -90,
  rotate = 28,
}: ScrollCoinProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReduced || !ref.current) return;

    const context = gsap.context(() => {
      gsap.fromTo(
        ref.current,
        { y: -drift * 0.5, rotate: -rotate * 0.4, opacity: 0 },
        {
          y: drift,
          rotate,
          opacity: 1,
          ease: "none",
          scrollTrigger: {
            trigger: ref.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.8,
          },
        },
      );
    }, ref);

    return () => context.revert();
  }, [drift, rotate]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={cn("pointer-events-none absolute select-none", className)}
    >
      {children}
    </div>
  );
}
