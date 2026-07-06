"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { cn } from "@/lib/utils";

interface TextRevealProps {
  text: string;
  /** Split granularity — characters feel cinematic, words feel editorial. */
  per?: "char" | "word";
  className?: string;
  delay?: number;
  stagger?: number;
  /** Words (lowercase, punctuation stripped) to render with the brand gradient. */
  gradientWords?: string[];
}

const child: Variants = {
  hidden: { opacity: 0, y: "0.55em", rotateX: 45 },
  visible: {
    opacity: 1,
    y: "0em",
    rotateX: 0,
    transition: { type: "spring", stiffness: 260, damping: 30 },
  },
};

/**
 * Scroll-triggered text reveal that animates in character-by-character
 * or word-by-word with spring physics. Screen readers get the plain
 * string via aria-label; the animated spans are hidden from them.
 */
export default function TextReveal({
  text,
  per = "word",
  className,
  delay = 0,
  stagger,
  gradientWords = [],
}: TextRevealProps) {
  const reduced = useReducedMotion();

  if (reduced) {
    return <span className={className}>{text}</span>;
  }

  const segments = per === "word" ? text.split(" ") : Array.from(text);
  const gap = stagger ?? (per === "word" ? 0.05 : 0.02);

  const container: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: gap, delayChildren: delay } },
  };

  const isGradient = (segment: string) =>
    gradientWords.includes(segment.toLowerCase().replace(/[^\w']/g, ""));

  return (
    <motion.span
      aria-label={text}
      role="text"
      className={cn("inline-block [perspective:600px]", className)}
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
    >
      {segments.map((segment, index) => (
        <motion.span
          key={index}
          aria-hidden="true"
          variants={child}
          className={cn(
            "inline-block will-change-transform",
            per === "word" && isGradient(segment) && "text-gradient",
          )}
          style={{ whiteSpace: "pre" }}
        >
          {segment}
          {per === "word" && index < segments.length - 1 ? " " : ""}
        </motion.span>
      ))}
    </motion.span>
  );
}
