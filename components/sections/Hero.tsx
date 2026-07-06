"use client";

import { useRef } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Badge from "@/components/ui/Badge";
import TextReveal from "@/components/animations/TextReveal";
import GradientOrbs from "@/components/animations/GradientOrbs";
import Blob from "@/components/animations/Blob";
import OrbitingCoins from "@/components/animations/OrbitingCoins";
import FloatingUICards from "@/components/animations/FloatingUICards";
import { HERO_STATS } from "@/constants";

const GlobeScene = dynamic(() => import("@/components/three/GlobeScene"), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="h-64 w-64 rounded-full bg-flux-blue/15 blur-3xl" />
    </div>
  ),
});

export default function Hero() {
  const reduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  // Scroll-linked depth: copy recedes, globe drifts up and grows
  // slightly as the page begins to move.
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
  const copyOpacity = useTransform(progress, [0, 0.5], [1, 0]);
  const copyY = useTransform(progress, [0, 0.5], [0, -60]);
  const globeY = useTransform(progress, [0, 1], [0, -260]);
  const globeScale = useTransform(progress, [0, 1], [1, 0.82]);
  const globeOpacity = useTransform(progress, [0, 0.75, 1], [1, 1, 0.35]);

  return (
    <section ref={sectionRef} className="relative pt-32 sm:pt-36">
      {/* Background layers */}
      <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_80%_70%_at_50%_45%,black,transparent)]" />
      <GradientOrbs variant="hero" />

      {/* Copy */}
      <motion.div
        style={reduced ? undefined : { opacity: copyOpacity, y: copyY }}
        className="container-page relative z-20 text-center"
      >
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 180, damping: 22 }}
        >
          <Badge>The global settlement layer</Badge>
        </motion.div>

        <h1 className="mx-auto mt-7 max-w-4xl font-display text-4xl font-semibold leading-[1.06] tracking-tight text-bright sm:text-6xl lg:text-[4.2rem]">
          <TextReveal text="Accept crypto anywhere." per="char" delay={0.15} />
          <br />
          <TextReveal
            text="Settle in under a second."
            per="char"
            delay={0.7}
            className="text-gradient"
          />
        </h1>

        <motion.p
          initial={reduced ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.35, type: "spring", stiffness: 130, damping: 20 }}
          className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-body sm:text-lg"
        >
          FluxPay is the non-custodial gateway for SOL, USDC, and USDT — a
          unique on-chain address for every invoice, signed webhooks, and
          settlement straight to your own wallet.
        </motion.p>

        <motion.div
          initial={reduced ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.55, type: "spring", stiffness: 130, damping: 20 }}
          className="mt-9 flex flex-wrap items-center justify-center gap-4"
        >
          <Button asChild size="lg">
            <Link href="#cta">
              Start building
              <ArrowRight />
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/docs">View documentation</Link>
          </Button>
        </motion.div>

        <motion.dl
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.85, duration: 0.8 }}
          className="mx-auto mt-14 grid max-w-lg grid-cols-3 gap-6"
        >
          {HERO_STATS.map((stat) => (
            <div key={stat.label}>
              <dt className="sr-only">{stat.label}</dt>
              <dd className="font-display text-2xl font-semibold text-bright sm:text-3xl">
                {stat.value}
              </dd>
              <p className="mt-1.5 text-xs leading-snug text-body sm:text-sm">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.dl>
      </motion.div>

      {/* The living ecosystem: Earth + orbiting coins + UI fragments */}
      <motion.div
        style={reduced ? undefined : { y: globeY, scale: globeScale, opacity: globeOpacity }}
        className="relative mx-auto mt-6 h-[420px] w-full max-w-5xl sm:h-[540px] lg:h-[620px]"
      >
        {/* Environment fusion — these layers sit between the grid and the
            WebGL canvas so there is no visible boundary where the scene
            begins: the grid dims away behind the planet and the
            atmosphere's blue bloom continues into the page background. */}
        <div
          aria-hidden="true"
          className="absolute left-1/2 top-1/2 z-[5] h-[130%] w-[96%] -translate-x-1/2 -translate-y-1/2 rounded-[50%] bg-[radial-gradient(closest-side,rgba(5,6,11,0.94),rgba(5,6,11,0.55)_52%,transparent_78%)]"
        />
        <div
          aria-hidden="true"
          className="absolute left-1/2 top-1/2 z-[6] h-[480px] w-[480px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(77,124,255,0.34),rgba(34,211,238,0.13)_46%,transparent_72%)] blur-2xl sm:h-[620px] sm:w-[620px]"
        />
        <div
          aria-hidden="true"
          className="absolute left-1/2 top-[54%] z-[6] h-24 w-[85%] -translate-x-1/2 bg-[radial-gradient(ellipse_at_center,rgba(34,211,238,0.12),transparent_70%)] blur-xl"
        />
        <Blob hue="blue" className="left-1/2 top-1/2 h-[420px] w-[520px] -translate-x-1/2 -translate-y-1/2" />

        {/* WebGL globe sits at z-10; coins flip between z-[4] (behind)
            and z-30 (in front); UI cards float above at z-40. */}
        <div className="absolute inset-0 z-10">
          <GlobeScene />
        </div>
        <OrbitingCoins />
        <FloatingUICards />

      </motion.div>
    </section>
  );
}
