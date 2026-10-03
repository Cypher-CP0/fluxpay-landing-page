"use client";

import { useEffect, useRef } from "react";

/** Fixed night-sky backdrop: a static star layer over a navy wash. */
export default function Starfield() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const draw = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      const c = canvas.getContext("2d");
      if (!c) return;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      let seed = 7;
      const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
      const n = Math.round((w * h) / 9000);
      for (let i = 0; i < n; i++) {
        const r = rnd() < 0.92 ? 0.6 : 1.1;
        c.fillStyle = `rgba(210,220,255,${0.15 + rnd() * 0.45})`;
        c.beginPath();
        c.arc(rnd() * w, rnd() * h, r, 0, Math.PI * 2);
        c.fill();
      }
    };
    draw();
    window.addEventListener("resize", draw);
    return () => window.removeEventListener("resize", draw);
  }, []);

  return (
    <>
      <canvas ref={ref} className="sky" aria-hidden="true" />
      <div className="sky-wash" aria-hidden="true" />
    </>
  );
}
