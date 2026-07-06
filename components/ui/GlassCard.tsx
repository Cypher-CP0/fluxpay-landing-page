"use client";

import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
}

/**
 * Glassmorphism card with a mouse-following spotlight highlight.
 */
export default function GlassCard({ children, className }: GlassCardProps) {
  return (
    <div
      onMouseMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        event.currentTarget.style.setProperty(
          "--spot-x",
          `${event.clientX - rect.left}px`,
        );
        event.currentTarget.style.setProperty(
          "--spot-y",
          `${event.clientY - rect.top}px`,
        );
      }}
      className={cn(
        "spotlight glass rounded-2xl transition-colors duration-300 hover:border-white/20",
        className,
      )}
    >
      {children}
    </div>
  );
}
