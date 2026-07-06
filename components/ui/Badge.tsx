import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

export default function Badge({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-flux-cyan/25 bg-flux-cyan/[0.06] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-flux-cyan",
        className,
      )}
    >
      <span className="h-1.5 w-1.5 animate-pulse-glow rounded-full bg-flux-cyan" />
      {children}
    </span>
  );
}
