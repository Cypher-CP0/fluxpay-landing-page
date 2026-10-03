"use client";

import { RefObject, useRef } from "react";
import { ScrollTrigger, useGSAP } from "@/lib/gsap";

/**
 * Scroll progress (0..1) through a tall section whose stage is position: sticky.
 * Stored in a ref so useFrame can read it without re-rendering React.
 */
export function useSectionProgress(ref: RefObject<HTMLElement>, onUpdate?: (p: number) => void) {
  const progress = useRef(0);
  useGSAP(
    () => {
      if (!ref.current) return;
      ScrollTrigger.create({
        trigger: ref.current,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => {
          progress.current = self.progress;
          onUpdate?.(self.progress);
        },
      });
    },
    { scope: ref },
  );
  return progress;
}
