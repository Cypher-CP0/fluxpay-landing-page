import { cn } from "@/lib/utils";

/**
 * Organic morphing gradient blob. Border-radius keyframes give a
 * liquid feel while staying pure CSS (cheap, reduced-motion safe).
 */
export default function Blob({
  className,
  hue = "blue",
}: {
  className?: string;
  hue?: "blue" | "violet" | "cyan";
}) {
  const gradients = {
    blue: "bg-gradient-to-br from-flux-blue/25 via-flux-violet/15 to-transparent",
    violet: "bg-gradient-to-br from-flux-violet/22 via-flux-blue/12 to-transparent",
    cyan: "bg-gradient-to-br from-flux-cyan/20 via-flux-blue/14 to-transparent",
  };

  return (
    <div
      aria-hidden="true"
      className={cn(
        "animate-blob pointer-events-none absolute blur-3xl",
        gradients[hue],
        className,
      )}
    />
  );
}
