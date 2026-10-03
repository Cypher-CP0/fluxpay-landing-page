"use client";

/**
 * Window-level pointer position in -1..1, shared by the 3D scenes.
 * Text and cards sit on top of the canvases, so R3F's own pointer
 * (which only sees events on the canvas) would miss most movement.
 */
export const pointer = { x: 0, y: 0 };

if (typeof window !== "undefined") {
  window.addEventListener(
    "pointermove",
    (e) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
    },
    { passive: true },
  );
}
