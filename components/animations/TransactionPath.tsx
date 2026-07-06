"use client";

import { motion, useReducedMotion } from "framer-motion";

const BLOCKS = ["#8FA2", "#8FA3", "#8FA4", "#8FA5", "#8FA6"];

/**
 * Animated blockchain transaction path: blocks linked by a dashed
 * line with a confirmation pulse travelling across them.
 */
export default function TransactionPath() {
  const reduced = useReducedMotion();

  return (
    <div aria-hidden="true" className="relative py-6">
      <div className="flex items-center justify-between gap-2">
        {BLOCKS.map((hash, index) => (
          <motion.div
            key={hash}
            initial={reduced ? false : { opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.12, duration: 0.5 }}
            className="glass relative z-10 flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-xl sm:h-16 sm:w-16"
          >
            <span className="font-mono text-[9px] text-flux-cyan/80 sm:text-[10px]">
              {hash}
            </span>
            <span className="mt-0.5 h-1 w-6 rounded-full bg-white/10" />
          </motion.div>
        ))}
      </div>

      {/* Connecting line + pulse */}
      <div className="absolute inset-x-8 top-1/2 -translate-y-1/2">
        <div className="h-px w-full border-t border-dashed border-flux-blue/30" />
        {!reduced && (
          <motion.span
            className="absolute top-0 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-flux-violet shadow-[0_0_12px_3px_rgba(168,85,247,0.6)]"
            animate={{ left: ["0%", "100%"] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: "linear" }}
          />
        )}
      </div>
    </div>
  );
}
