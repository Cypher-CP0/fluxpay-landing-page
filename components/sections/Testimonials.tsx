"use client";

import { useEffect, useRef } from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import { gsap } from "@/lib/gsap";
import { TESTIMONIALS } from "@/constants";
import type { Testimonial } from "@/types";

function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <GlassCard className="p-6">
      <p className="text-sm leading-relaxed text-bright/90">
        &ldquo;{testimonial.quote}&rdquo;
      </p>
      <div className="mt-5 flex items-center gap-3 border-t border-white/[0.06] pt-4">
        <span
          aria-hidden="true"
          className="flex h-9 w-9 items-center justify-center rounded-full bg-flux-gradient font-display text-xs font-semibold text-night"
        >
          {testimonial.name
            .split(" ")
            .map((part) => part[0])
            .join("")}
        </span>
        <div>
          <p className="text-sm font-medium text-bright">{testimonial.name}</p>
          <p className="text-xs text-body">
            {testimonial.role}, {testimonial.company}
          </p>
        </div>
      </div>
    </GlassCard>
  );
}

export default function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null);

  // Columns drift at different speeds while scrolling (desktop only).
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const isDesktop = window.matchMedia("(min-width: 768px)").matches;
    if (prefersReduced || !isDesktop || !sectionRef.current) return;

    const context = gsap.context(() => {
      const speeds = [-26, 20, -14];
      gsap.utils.toArray<HTMLElement>("[data-column]").forEach((column, i) => {
        gsap.to(column, {
          y: speeds[i % speeds.length],
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.8,
          },
        });
      });
    }, sectionRef);

    return () => context.revert();
  }, []);

  const columns: Testimonial[][] = [[], [], []];
  TESTIMONIALS.forEach((testimonial, index) => {
    columns[index % 3].push(testimonial);
  });

  return (
    <section ref={sectionRef} className="relative overflow-hidden py-28">
      <div className="container-page">
        <SectionHeading
          eyebrow="Testimonials"
          title="Teams that stopped worrying about payments"
        />

        <div className="grid gap-5 md:grid-cols-3">
          {columns.map((column, index) => (
            <div key={index} data-column className="flex flex-col gap-5">
              {column.map((testimonial) => (
                <TestimonialCard key={testimonial.name} testimonial={testimonial} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
