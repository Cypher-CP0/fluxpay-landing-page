"use client";

import { useMemo, useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { Token } from "@/components/Tokens";

/** Deterministic QR-style pattern (decorative, not a scannable code). */
function QrPattern() {
  const cells = useMemo(() => {
    let seed = 42;
    const rnd = () => (seed = (seed * 48271) % 2147483647) / 2147483647;
    const inFinder = (x: number, y: number) => (x < 8 && y < 8) || (x > 16 && y < 8) || (x < 8 && y > 16);
    const out: [number, number][] = [];
    for (let y = 0; y < 25; y++) for (let x = 0; x < 25; x++) if (!inFinder(x, y) && rnd() > 0.52) out.push([x, y]);
    return out;
  }, []);
  const finder = (x: number, y: number) => (
    <g key={`${x}-${y}`}>
      <rect x={x} y={y} width={7} height={7} fill="#0a1030" />
      <rect x={x + 1} y={y + 1} width={5} height={5} fill="#f4f6ff" />
      <rect x={x + 2} y={y + 2} width={3} height={3} fill="#0a1030" />
    </g>
  );
  return (
    <svg viewBox="0 0 25 25" shapeRendering="crispEdges">
      {cells.map(([x, y]) => <rect key={`${x}.${y}`} x={x} y={y} width={1} height={1} fill="#0a1030" />)}
      {finder(0, 0)}
      {finder(18, 0)}
      {finder(0, 18)}
    </svg>
  );
}

export default function Drift() {
  const section = useRef<HTMLElement>(null);
  const glow = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const vh = () => window.innerHeight;
      gsap.utils.toArray<HTMLElement>(".fcard").forEach((el) => {
        const start = Number(el.dataset.start);
        const speed = Number(el.dataset.speed);
        gsap.fromTo(
          el,
          { y: () => start * 1.15 * vh() },
          {
            y: () => (start - speed * 1.35) * 1.15 * vh(),
            ease: "none",
            scrollTrigger: { trigger: section.current, start: "top top", end: "bottom bottom", scrub: true, invalidateOnRefresh: true },
          },
        );
      });
      gsap.fromTo(
        glow.current,
        { scale: 0.7, opacity: 0.4 },
        { scale: 1.2, opacity: 1, ease: "none", scrollTrigger: { trigger: section.current, start: "top bottom", end: "bottom bottom", scrub: true } },
      );
    },
    { scope: section },
  );

  return (
    <section id="drift" ref={section} className="track" aria-labelledby="drift-title">
      <div className="stage">
        <div className="glow" ref={glow} />
        <div className="center-head">
          <h2 id="drift-title">Paid in theirs,<br />settled in yours</h2>
        </div>

        <div className="fcard c1" data-speed="1.25" data-start="0.95">
          <div className="glass">
            <div className="row"><span className="who"><Token kind="sol" />Received</span><span className="mono">+1.62</span></div>
            <div className="row"><span className="who"><Token kind="usdc" />Received</span><span className="mono">+120.00</span></div>
            <div className="row muted"><span>Today</span><span>2 payments</span></div>
          </div>
        </div>

        <div className="fcard c2" data-speed="1.0" data-start="0.55">
          <div className="glass">
            <div className="muted">Invoice 1042</div>
            <div className="big mono">$249.00</div>
            <div className="row muted"><span>Studio Nine</span><span>Due now</span></div>
            <span className="wbtn">Pay with SOL</span>
          </div>
        </div>

        <div className="fcard c3" data-speed="1.4" data-start="1.15">
          <div className="glass">
            <div className="muted">Auto-swap</div>
            <div className="row">
              <span className="who"><Token kind="sol" />1.62</span>
              <span className="muted">to</span>
              <span className="who">249.00<Token kind="usdc" /></span>
            </div>
            <div className="row muted"><span>Route</span><span>Jupiter</span></div>
            <span className="wbtn">Confirm swap</span>
          </div>
        </div>

        <div className="fcard c4" data-speed="1.15" data-start="1.0">
          <div className="glass">
            <div className="coin-art" aria-hidden="true" />
            <div>Settled to your wallet</div>
            <div className="muted mono">7xKX…f3Qp</div>
          </div>
        </div>

        <div className="fcard c5" data-speed="0.85" data-start="0.4">
          <div className="glass">
            <div className="qr" aria-hidden="true"><QrPattern /></div>
            <div className="row"><span>Scan to pay</span><span className="muted">Solana Pay</span></div>
          </div>
        </div>
      </div>
    </section>
  );
}
