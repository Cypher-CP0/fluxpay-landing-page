"use client";

import { useEffect, useRef } from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import { Icon, type IconName } from "@/components/ui/Icons";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { STEPS } from "@/constants";

/* ------------------------------------------------------------------ */
/* The journey world                                                   */
/*                                                                     */
/* The constellation lives in a "world" 2.6x taller than the viewport. */
/* While the section is pinned, a camera pan follows the shooting star */
/* down through the world, so each stage is discovered as the star     */
/* approaches it — never all at once. One coordinate space (1000x1820) */
/* maps the SVG route and the DOM nodes so they stay aligned at any    */
/* viewport size.                                                      */
/* ------------------------------------------------------------------ */

const WORLD_W = 1000;
const WORLD_H = 1820;

const NODE_POINTS = [
  { x: 235, y: 360 },
  { x: 755, y: 770 },
  { x: 225, y: 1195 },
  { x: 760, y: 1620 },
];

// Enters from above — continuing the descent from the planet.
const ROUTE_D =
  "M500,-90 C465,80 340,230 235,360 " +
  "C400,510 630,620 755,770 " +
  "C880,930 400,1040 225,1195 " +
  "C50,1360 510,1480 760,1620";

const TRAIL_LENGTH = 190;

// How long the star lingers at each milestone (fraction of the scroll).
const DWELL = 0.055;

const NODE_DEPTH = [
  { scale: 1, z: 12, dimBlur: 1 },
  { scale: 0.88, z: 8, dimBlur: 2.2 },
  { scale: 0.96, z: 10, dimBlur: 1.5 },
  { scale: 1.06, z: 14, dimBlur: 0.6 },
];

const STEP_ICONS: IconName[] = ["contract", "stablecoin", "chains", "vault"];

const smoothstep = (t: number) => t * t * (3 - 2 * t);

export default function HowItWorks() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const worldRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const routeRef = useRef<SVGPathElement>(null);
  const trailRef = useRef<SVGPathElement>(null);
  const starRef = useRef<HTMLDivElement>(null);
  const flareRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef<Array<HTMLDivElement | null>>([]);
  const activated = useRef<boolean[]>([false, false, false, false]);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const route = routeRef.current;
    const trail = trailRef.current;
    const star = starRef.current;
    const world = worldRef.current;
    const stage = stageRef.current;
    if (prefersReduced || !route || !trail || !star || !world || !stage) {
      return; // CSS fallback: tall static constellation, fully lit.
    }

    const context = gsap.context(() => {
      const total = route.getTotalLength();

      // Path fraction of each node, found by sampling the route.
      const fractions = NODE_POINTS.map((point) => {
        let bestLength = 0;
        let bestDistance = Infinity;
        for (let sample = 0; sample <= 400; sample++) {
          const length = (sample / 400) * total;
          const p = route.getPointAtLength(length);
          const distance = (p.x - point.x) ** 2 + (p.y - point.y) ** 2;
          if (distance < bestDistance) {
            bestDistance = distance;
            bestLength = length;
          }
        }
        return bestLength / total;
      });

      /* Cinematic pacing: scroll progress -> path progress.
         Each leg eases (slow approach, acceleration mid-leg), and the
         star holds at every node for DWELL of the scroll while the
         milestone animations play. */
      const legs = fractions.map((f, i) => f - (i ? fractions[i - 1] : 0));
      const totalWeight =
        legs.reduce((sum, leg) => sum + leg, 0) + DWELL * (legs.length - 1);

      const scrollToPath = (scroll: number): number => {
        let remaining = scroll * totalWeight;
        for (let i = 0; i < legs.length; i++) {
          if (remaining < legs[i]) {
            const start = i ? fractions[i - 1] : 0;
            return start + smoothstep(remaining / legs[i]) * legs[i];
          }
          remaining -= legs[i];
          if (i < legs.length - 1) {
            if (remaining < DWELL) return fractions[i];
            remaining -= DWELL;
          }
        }
        return fractions[fractions.length - 1];
      };

      trail.style.strokeDasharray = `${TRAIL_LENGTH} ${total}`;
      trail.style.strokeDashoffset = `${TRAIL_LENGTH}`;

      // Camera measurements (kept fresh on resize).
      let worldHeight = world.clientHeight;
      let stageHeight = stage.clientHeight;
      const resizeObserver = new ResizeObserver(() => {
        worldHeight = world.clientHeight;
        stageHeight = stage.clientHeight;
      });
      resizeObserver.observe(world);
      resizeObserver.observe(stage);

      nodeRefs.current.forEach((node, index) => {
        if (!node) return;
        gsap.set(node, {
          opacity: 0.22,
          scale: NODE_DEPTH[index].scale * 0.9,
          filter: `blur(${NODE_DEPTH[index].dimBlur}px)`,
          y: 26,
        });
      });

      const activate = (index: number) => {
        const node = nodeRefs.current[index];
        if (!node) return;
        activated.current[index] = true;

        gsap.to(node, {
          opacity: 1,
          scale: NODE_DEPTH[index].scale,
          filter: "blur(0px)",
          y: 0,
          duration: 0.6,
          ease: "back.out(1.5)",
          overwrite: "auto",
        });
        const pulse = node.querySelector<HTMLElement>("[data-pulse]");
        if (pulse) {
          gsap.fromTo(
            pulse,
            { scale: 0.5, opacity: 0.9 },
            { scale: 2.6, opacity: 0, duration: 1.05, ease: "power2.out" },
          );
        }
        const icon = node.querySelector<HTMLElement>("[data-icon]");
        if (icon) {
          gsap.fromTo(
            icon,
            { scale: 0.4, rotate: -24 },
            { scale: 1, rotate: 0, duration: 0.65, ease: "back.out(2.2)" },
          );
        }
        const text = node.querySelector<HTMLElement>("[data-text]");
        if (text) {
          gsap.fromTo(
            text,
            { opacity: 0, y: 10 },
            { opacity: 1, y: 0, duration: 0.5, delay: 0.12, ease: "power3.out" },
          );
        }
        node.querySelectorAll<HTMLElement>("[data-spark]").forEach((spark, i) => {
          const angle = (i / 7) * Math.PI * 2 + index * 0.9;
          gsap.fromTo(
            spark,
            { x: 0, y: 0, opacity: 1, scale: 1 },
            {
              x: Math.cos(angle) * (44 + (i % 3) * 18),
              y: Math.sin(angle) * (38 + (i % 3) * 15),
              opacity: 0,
              scale: 0.25,
              duration: 0.85,
              delay: i * 0.02,
              ease: "power2.out",
            },
          );
        });
      };

      const deactivate = (index: number) => {
        const node = nodeRefs.current[index];
        if (!node) return;
        activated.current[index] = false;
        gsap.to(node, {
          opacity: 0.22,
          scale: NODE_DEPTH[index].scale * 0.9,
          filter: `blur(${NODE_DEPTH[index].dimBlur}px)`,
          y: 26,
          duration: 0.4,
          ease: "power2.inOut",
          overwrite: "auto",
        });
      };

      const journey = { s: 0 };
      gsap.to(journey, {
        s: 1,
        ease: "none",
        scrollTrigger: {
          trigger: stage,
          start: "top top",
          end: "+=4200",
          scrub: 0.7,
          pin: true,
          anticipatePin: 1,
        },
        onUpdate: () => {
          const scroll = journey.s;
          const p = scrollToPath(scroll);
          const length = p * total;
          const point = route.getPointAtLength(length);
          const behind = route.getPointAtLength(Math.max(0, length - 7));
          const angle =
            (Math.atan2(point.y - behind.y, point.x - behind.x) * 180) /
            Math.PI;

          // Camera: follow the star, keeping it ~42% down the viewport.
          const starPixelY = (point.y / WORLD_H) * worldHeight;
          const cameraOffset = Math.min(
            Math.max(starPixelY - stageHeight * 0.42, 0),
            Math.max(worldHeight - stageHeight, 0),
          );
          world.style.transform = `translate3d(0, ${-cameraOffset}px, 0)`;

          star.style.left = `${(point.x / WORLD_W) * 100}%`;
          star.style.top = `${(point.y / WORLD_H) * 100}%`;
          star.style.opacity = String(Math.min(1, p * 18));
          if (flareRef.current) {
            flareRef.current.style.transform = `rotate(${angle}deg)`;
          }
          trail.style.strokeDashoffset = String(TRAIL_LENGTH - length);

          // Heading recedes as the journey begins.
          if (headingRef.current) {
            headingRef.current.style.opacity = String(
              Math.max(0, 1 - scroll * 2.6),
            );
          }

          fractions.forEach((fraction, index) => {
            if (p >= fraction - 0.01 && !activated.current[index]) {
              activate(index);
            } else if (p < fraction - 0.05 && activated.current[index]) {
              deactivate(index);
            }
          });
        },
      });

      gsap.to("[data-star-core]", {
        scale: 1.25,
        duration: 0.9,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut",
      });

      return () => resizeObserver.disconnect();
    }, sectionRef);

    return () => context.revert();
  }, []);

  return (
    <section id="how-it-works" ref={sectionRef} className="relative">
      <div
        ref={stageRef}
        className="relative h-screen min-h-[620px] overflow-hidden motion-reduce:h-auto motion-reduce:overflow-visible"
      >
        {/* Heading floats over the journey, then recedes */}
        <div
          ref={headingRef}
          className="container-page pointer-events-none absolute inset-x-0 top-24 z-30 sm:top-28"
        >
          <SectionHeading
            eyebrow="How it works"
            title="Follow a payment across the network"
            gradientWords={["payment"]}
            description="One continuous journey — from your customer's wallet, through the chain, to yours. Scroll to ride along."
            className="mb-0"
          />
        </div>

        {/* The world the camera pans through */}
        <div
          ref={worldRef}
          className="absolute inset-x-0 top-0 h-[260%] will-change-transform motion-reduce:static motion-reduce:h-[230vh]"
        >
          <svg
            aria-hidden="true"
            className="absolute inset-0 h-full w-full"
            viewBox={`0 0 ${WORLD_W} ${WORLD_H}`}
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient
                id="trail-gradient"
                gradientUnits="userSpaceOnUse"
                x1="0"
                y1="0"
                x2={WORLD_W}
                y2={WORLD_H}
              >
                <stop offset="0%" stopColor="#22D3EE" />
                <stop offset="55%" stopColor="#5B7CFA" />
                <stop offset="100%" stopColor="#A855F7" />
              </linearGradient>
              <filter id="trail-glow" x="-40%" y="-40%" width="180%" height="180%">
                <feGaussianBlur stdDeviation="3.2" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            <path
              ref={routeRef}
              d={ROUTE_D}
              fill="none"
              stroke="#5B7CFA"
              strokeOpacity="0.13"
              strokeWidth="1.4"
              strokeDasharray="3 8"
              vectorEffect="non-scaling-stroke"
            />
            <path
              ref={trailRef}
              d={ROUTE_D}
              fill="none"
              stroke="url(#trail-gradient)"
              strokeWidth="2.6"
              strokeLinecap="round"
              filter="url(#trail-glow)"
            />
          </svg>

          {/* Shooting star */}
          <div
            ref={starRef}
            aria-hidden="true"
            className="absolute z-20 opacity-0"
            style={{ left: "50%", top: "-4%" }}
          >
            <div
              ref={flareRef}
              className="relative -translate-x-1/2 -translate-y-1/2"
            >
              <div className="absolute right-0 top-1/2 h-[3px] w-20 -translate-y-1/2 rounded-full bg-gradient-to-l from-white via-flux-cyan/70 to-transparent blur-[1px]" />
              <div
                data-star-core
                className="relative h-3 w-3 rounded-full bg-white shadow-[0_0_10px_3px_rgba(255,255,255,0.85),0_0_28px_10px_rgba(34,211,238,0.55),0_0_54px_22px_rgba(91,124,250,0.3)]"
              />
            </div>
          </div>

          {/* Milestone nodes */}
          {STEPS.map((step, index) => (
            <div
              key={step.title}
              ref={(el) => {
                nodeRefs.current[index] = el;
              }}
              className="absolute w-48 -translate-x-1/2 -translate-y-1/2 sm:w-60 lg:w-72"
              style={{
                left: `${(NODE_POINTS[index].x / WORLD_W) * 100}%`,
                top: `${(NODE_POINTS[index].y / WORLD_H) * 100}%`,
                zIndex: NODE_DEPTH[index].z,
              }}
            >
              <div className="relative">
                <span
                  data-pulse
                  aria-hidden="true"
                  className="absolute -left-2 -top-2 h-14 w-14 rounded-2xl border border-flux-cyan/60 opacity-0"
                />
                {Array.from({ length: 7 }).map((_, sparkIndex) => (
                  <span
                    key={sparkIndex}
                    data-spark
                    aria-hidden="true"
                    className="absolute left-5 top-5 h-1.5 w-1.5 rounded-full bg-flux-cyan opacity-0"
                  />
                ))}

                <div className="glass-strong rounded-2xl p-4 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.8)] sm:p-5">
                  <div className="flex items-center gap-3">
                    <span
                      data-icon
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-flux-cyan/25 bg-flux-cyan/[0.08] text-flux-cyan sm:h-10 sm:w-10"
                    >
                      <Icon name={STEP_ICONS[index]} width={18} height={18} />
                    </span>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-body">
                        {`Stage 0${index + 1}`}
                      </p>
                      <h3 className="font-display text-sm font-semibold text-bright sm:text-base">
                        {step.title}
                      </h3>
                    </div>
                  </div>
                  <div data-text>
                    <p className="mt-2.5 hidden text-xs leading-relaxed text-body sm:block">
                      {step.description}
                    </p>
                    <code className="mt-2.5 inline-block rounded-md bg-white/[0.05] px-2 py-1 font-mono text-[10px] text-flux-cyan/90 sm:mt-3">
                      {step.detail}
                    </code>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
