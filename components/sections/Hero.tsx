"use client";

import dynamic from "next/dynamic";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { useInView } from "@/hooks/useInView";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useSectionProgress } from "@/hooks/useSectionProgress";

const HeroScene = dynamic(() => import("@/components/three/HeroScene"), { ssr: false });

export default function Hero() {
  const section = useRef<HTMLElement>(null);
  const copy = useRef<HTMLDivElement>(null);
  const progress = useSectionProgress(section);
  const inView = useInView(section);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      gsap
        .timeline({
          scrollTrigger: { trigger: section.current, start: "top top", end: "bottom bottom", scrub: true },
        })
        .to(copy.current, { y: () => -0.08 * window.innerHeight, ease: "none", duration: 1 }, 0)
        .to(copy.current, { opacity: 0, ease: "power1.in", duration: 0.4 }, 0.55);
    },
    { scope: section },
  );

  return (
    <section id="hero" ref={section} className="track" aria-labelledby="hero-title">
      <div className="stage">
        <HeroScene progress={progress} active={inView} reduced={reduced} />
        <div className="hero-copy" ref={copy}>
          <h1 id="hero-title" className="display">
            One checkout
            <br />
            for every token
          </h1>
          <p className="lede">
            Accept SOL, USDC or any SPL token. FluxPay settles in the coin you choose, straight to a wallet only you control.
          </p>
          <div className="ctas">
            <a className="btn primary" href="#start">Get API keys</a>
            <a className="btn" href="/docs">
              <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M3 2.5h7l3 3v8H3z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
                <path d="M5.5 8h5M5.5 10.5h5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
              </svg>
              Read the docs
            </a>
          </div>
        </div>
        <div className="hero-badge"><i />Built on Solana</div>
      </div>
    </section>
  );
}
