"use client";

import { useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { useSectionProgress } from "@/hooks/useSectionProgress";
import { Token, TokenKind } from "@/components/Tokens";

const HEADLINES = [
  ["Any token", "at checkout"],
  ["Your keys,", "your funds"],
  ["Settled", "in seconds"],
];
const STEP_LABELS = ["Pay", "Escrow", "Settle"];
const OPTIONS: [TokenKind, string][] = [
  ["sol", "Solana"],
  ["usdc", "USD Coin"],
  ["bonk", "Bonk"],
  ["jup", "Jupiter"],
];

export default function Steps() {
  const section = useRef<HTMLElement>(null);
  const glow = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);
  useSectionProgress(section, (p) => {
    const next = Math.min(2, Math.floor(p * 3));
    setStep((s) => (s === next ? s : next));
  });

  useGSAP(
    () => {
      gsap.set(glow.current, { yPercent: -10 });
      gsap.fromTo(
        glow.current,
        { scale: 0.8 },
        { scale: 1.25, ease: "none", scrollTrigger: { trigger: section.current, start: "top top", end: "bottom bottom", scrub: true } },
      );
    },
    { scope: section },
  );

  const hidden = (i: number) => (i === step ? undefined : true);

  return (
    <section id="steps" ref={section} className="track" aria-labelledby="steps-title">
      <h2 id="steps-title" className="sr-only">How a payment works</h2>
      <div className="stage">
        <div className="glow" ref={glow} />
        <div className="steps-head">
          {HEADLINES.map(([a, b], i) => (
            <h2 key={a} aria-hidden={hidden(i)}>{a}<br />{b}</h2>
          ))}
        </div>

        <div className="step-cards">
          <div className="glass" aria-hidden={hidden(0)}>
            <div className="muted" style={{ padding: "2px 4px 8px" }}>Choose how to pay</div>
            {OPTIONS.map(([kind, name], i) => (
              <div key={kind} className={`opt${i === 0 ? " on" : ""}`}>
                <Token kind={kind} />{name}<span className="radio" />
              </div>
            ))}
            <span className="wbtn">Pay 1.62 SOL</span>
          </div>

          <div className="glass" aria-hidden={hidden(1)}>
            <div className="muted">Held in escrow</div>
            <div className="big mono">249.00 USDC</div>
            <div className="row"><span className="muted">Held by</span><span>On-chain program</span></div>
            <div className="row"><span className="muted">Released to</span><span>Your wallet</span></div>
            <div className="row"><span className="muted">FluxPay custody</span><span>Never</span></div>
            <span className="wbtn">Release funds</span>
          </div>

          <div className="glass" aria-hidden={hidden(2)} style={{ textAlign: "center" }}>
            <div className="check">
              <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path d="M5 10.5l3.2 3L15 7" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <div className="big" style={{ marginBottom: 4 }}>Paid</div>
            <div className="muted">249.00 USDC is in your wallet</div>
            <div className="row" style={{ textAlign: "left", marginTop: 8 }}>
              <span className="muted">Signature</span><span className="mono">4sGj…9Lm2</span>
            </div>
            <span className="wbtn">View on explorer</span>
          </div>
        </div>

        <div className="stepper" aria-hidden="true">
          {STEP_LABELS.map((label, i) => (
            <span key={label} className={i === step ? "on" : undefined}>{label}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
