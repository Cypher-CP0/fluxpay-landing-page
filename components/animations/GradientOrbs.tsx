import { cn } from "@/lib/utils";

/**
 * Ambient blurred gradient orbs used as section backgrounds.
 * Pure CSS — cheap to render and safe for reduced motion.
 */
export default function GradientOrbs({
  className,
  variant = "hero",
}: {
  className?: string;
  variant?: "hero" | "subtle";
}) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden",
        className,
      )}
    >
      <div
        className={cn(
          "absolute rounded-full blur-[120px]",
          variant === "hero"
            ? "-top-32 left-1/4 h-[480px] w-[480px] bg-flux-blue/25"
            : "-top-24 left-1/3 h-[360px] w-[360px] bg-flux-blue/[0.12]",
        )}
      />
      <div
        className={cn(
          "absolute rounded-full blur-[130px]",
          variant === "hero"
            ? "right-[8%] top-1/4 h-[420px] w-[420px] bg-flux-violet/20"
            : "right-[12%] top-1/3 h-[320px] w-[320px] bg-flux-violet/10",
        )}
      />
      <div
        className={cn(
          "absolute rounded-full blur-[110px]",
          variant === "hero"
            ? "bottom-[-10%] left-[12%] h-[380px] w-[380px] bg-flux-cyan/[0.14]"
            : "bottom-[-15%] left-[18%] h-[280px] w-[280px] bg-flux-cyan/[0.08]",
        )}
      />
    </div>
  );
}
