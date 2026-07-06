import { cn } from "@/lib/utils";

export default function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-flux-gradient">
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M13.5 2 5 13h5.5L10 22l8.5-11H13l.5-9Z"
            fill="#05060B"
          />
        </svg>
        <span className="absolute inset-0 rounded-lg bg-flux-gradient opacity-40 blur-md" />
      </span>
      <span className="font-display text-lg font-semibold tracking-tight text-bright">
        Flux<span className="text-gradient">Pay</span>
      </span>
    </span>
  );
}
