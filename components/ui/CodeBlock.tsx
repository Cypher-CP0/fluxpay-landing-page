"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Icon } from "@/components/ui/Icons";
import type { CodeSample } from "@/types";

interface CodeBlockProps {
  samples: CodeSample[];
  className?: string;
}

export default function CodeBlock({ samples, className }: CodeBlockProps) {
  const [active, setActive] = useState(0);
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(samples[active].code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard unavailable (e.g. insecure context) — fail silently.
    }
  };

  return (
    <div
      className={cn(
        "glass-strong overflow-hidden rounded-2xl shadow-[0_24px_60px_-24px_rgba(0,0,0,0.7)]",
        className,
      )}
    >
      {/* Window chrome */}
      <div className="flex items-center justify-between border-b border-white/[0.06] px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="flex gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
          </div>
          <div role="tablist" aria-label="Code language" className="flex gap-1">
            {samples.map((sample, index) => (
              <button
                key={sample.label}
                role="tab"
                aria-selected={active === index}
                onClick={() => setActive(index)}
                className={cn(
                  "rounded-md px-3 py-1 font-mono text-xs transition-colors",
                  active === index
                    ? "bg-white/[0.08] text-bright"
                    : "text-body hover:text-bright",
                )}
              >
                {sample.label}
              </button>
            ))}
          </div>
        </div>
        <button
          onClick={copy}
          className="flex items-center gap-1.5 rounded-md px-2 py-1 font-mono text-xs text-body transition-colors hover:text-flux-cyan"
          aria-label="Copy code to clipboard"
        >
          <Icon name={copied ? "check" : "copy"} width={14} height={14} />
          {copied ? "Copied" : "Copy"}
        </button>
      </div>

      {/* Code */}
      <AnimatePresence mode="wait">
        <motion.pre
          key={active}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2 }}
          className="overflow-x-auto p-5 font-mono text-[13px] leading-relaxed text-[#C8D3F5]"
        >
          <code>{samples[active].code}</code>
        </motion.pre>
      </AnimatePresence>
    </div>
  );
}
