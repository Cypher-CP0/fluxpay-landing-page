"use client";

import { RefObject, useEffect, useState } from "react";

/** True while the element overlaps the viewport. Used to pause WebGL loops off-screen. */
export function useInView(ref: RefObject<Element>, rootMargin = "100px") {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { rootMargin });
    io.observe(el);
    return () => io.disconnect();
  }, [ref, rootMargin]);
  return inView;
}
