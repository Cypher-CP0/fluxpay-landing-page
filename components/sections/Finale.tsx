"use client";

import dynamic from "next/dynamic";
import { useRef } from "react";
import { useInView } from "@/hooks/useInView";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useSectionProgress } from "@/hooks/useSectionProgress";

const FinaleScene = dynamic(() => import("@/components/three/FinaleScene"), { ssr: false });

const PAYMENTS = [
  ["Invoice 1042", "+249.00"],
  ["Invoice 1041", "+86.50"],
  ["Invoice 1039", "+1,200.00"],
];

function Phone() {
  return (
    <div className="phone" aria-hidden="true">
      <div className="scr">
        <div className="island" />
        <div style={{ opacity: 0.7 }}>Settled this month</div>
        <div className="bal mono">$12,480.36</div>
        <div className="up">+18.4% vs last month</div>
        <svg className="spark" viewBox="0 0 180 46" preserveAspectRatio="none">
          <path d="M0 38 L20 34 L40 36 L60 26 L80 29 L100 18 L120 21 L140 10 L160 13 L180 4" fill="none" stroke="#c9d4ff" strokeWidth="2" />
        </svg>
        {PAYMENTS.map(([label, amount]) => (
          <div className="prow" key={label}><span>{label}</span><span className="mono">{amount}</span></div>
        ))}
        <div className="pbtn">New invoice</div>
      </div>
    </div>
  );
}

export default function Finale() {
  const section = useRef<HTMLElement>(null);
  const progress = useSectionProgress(section);
  const inView = useInView(section);
  const reduced = useReducedMotion();

  return (
    <section id="finale" ref={section} className="track" aria-labelledby="finale-title">
      <div className="stage">
        <FinaleScene progress={progress} active={inView} reduced={reduced}>
          <Phone />
        </FinaleScene>
        <div className="finale-copy" id="start">
          <h2 id="finale-title">All your payments,<br />in one dashboard.</h2>
          <p className="lede">Invoices, swaps and settlements in one view, with signed webhooks your backend can trust.</p>
          <div className="ctas"><a className="btn primary" href="#start">Start accepting payments</a></div>
        </div>
      </div>
    </section>
  );
}
