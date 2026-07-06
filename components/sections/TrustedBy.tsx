import Marquee from "@/components/animations/Marquee";
import Reveal from "@/components/animations/Reveal";
import { PARTNERS } from "@/constants";

export default function TrustedBy() {
  return (
    <section id="partners" className="border-y border-white/[0.05] py-14">
      <div className="container-page">
        <Reveal>
          <p className="mb-9 text-center font-mono text-xs uppercase tracking-[0.24em] text-body">
            Powering checkout for teams of every size
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <Marquee>
            {PARTNERS.map((partner) => (
              <span
                key={partner}
                className="whitespace-nowrap font-display text-lg font-medium text-white/30 transition-colors hover:text-white/60"
              >
                {partner}
              </span>
            ))}
          </Marquee>
        </Reveal>
      </div>
    </section>
  );
}
