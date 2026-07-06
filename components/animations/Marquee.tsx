import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

/**
 * Infinite horizontal marquee. Content is duplicated once so the
 * CSS keyframe loop (translateX -50%) is seamless.
 */
export default function Marquee({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]",
        className,
      )}
    >
      <div className="flex w-max animate-marquee items-center gap-14 pr-14">
        {children}
        <span aria-hidden="true" className="flex items-center gap-14">
          {children}
        </span>
      </div>
    </div>
  );
}
