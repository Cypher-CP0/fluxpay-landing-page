"use client";

import { motion, useReducedMotion } from "framer-motion";
import { SolanaCoin } from "@/components/ui/CryptoIcons";
import { Icon } from "@/components/ui/Icons";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

function FloatingCard({
  children,
  className,
  delay,
  driftDelay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay: number;
  driftDelay?: number;
}) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 28, scale: 0.9 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true }}
      transition={{ type: "spring", stiffness: 150, damping: 17, delay }}
      className={cn("absolute z-40", className)}
    >
      <motion.div
        animate={reduced ? undefined : { y: [0, -8, 0] }}
        transition={{
          duration: 5.5,
          delay: driftDelay,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="glass-strong rounded-2xl shadow-[0_24px_50px_-18px_rgba(0,0,0,0.75)]"
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

/**
 * Product UI fragments floating over the globe — a confirmed payment,
 * an incoming transfer, and a finalized block. They enter with spring
 * physics and drift on offset cycles so the cluster never moves in
 * lockstep.
 */
export default function FloatingUICards() {
  return (
    <>
      <FloatingCard
        delay={0.9}
        className="left-[2%] top-[14%] sm:left-[6%] lg:left-[12%]"
      >
        <div className="flex items-center gap-3 px-4 py-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-flux-cyan/15 text-flux-cyan">
            <Icon name="check" width={15} height={15} />
          </span>
          <div>
            <p className="text-xs font-medium text-bright">Payment confirmed</p>
            <p className="font-mono text-[11px] text-body">49.00 USDC · 412 ms</p>
          </div>
        </div>
      </FloatingCard>

      <FloatingCard
        delay={1.15}
        driftDelay={1.6}
        className="right-[2%] top-[38%] sm:right-[5%] lg:right-[10%]"
      >
        <div className="flex items-center gap-3 px-4 py-3">
          <SolanaCoin size={30} />
          <div>
            <p className="text-xs font-medium text-bright">+0.42 SOL</p>
            <p className="font-mono text-[11px] text-body">from 7xF3…9kQ2</p>
          </div>
        </div>
      </FloatingCard>

      <FloatingCard
        delay={1.4}
        driftDelay={3.1}
        className="bottom-[16%] left-[4%] hidden sm:block lg:left-[16%]"
      >
        <p className="px-4 py-2.5 font-mono text-[11px] text-body">
          <span className="text-flux-violet">block</span> #248,113,092 ·{" "}
          <span className="text-flux-cyan">finalized</span>
        </p>
      </FloatingCard>
    </>
  );
}
