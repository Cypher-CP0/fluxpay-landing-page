import Link from "next/link";
import { Button } from "@/components/ui/button";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/animations/Reveal";
import GradientOrbs from "@/components/animations/GradientOrbs";
import { Icon } from "@/components/ui/Icons";
import { PRICING_TIERS } from "@/constants";
import { cn } from "@/lib/utils";
import ScrollCoin from "@/components/animations/ScrollCoin";
import { UsdcCoin } from "@/components/ui/CryptoIcons";

export default function Pricing() {
  return (
    <section id="pricing" className="relative py-28">
      <GradientOrbs variant="subtle" />
      <div className="container-page relative">
        <SectionHeading
          eyebrow="Pricing"
          title="One fee. No surprises."
          description="Pay only when you get paid. No monthly minimums, no setup costs, and the sandbox is free forever."
        />

        <ScrollCoin className="right-[6%] top-8 z-0 opacity-70 blur-[2px]" drift={-120} rotate={40}>
          <UsdcCoin size={64} />
        </ScrollCoin>

        <div className="relative z-10 grid gap-6 lg:grid-cols-3">
          {PRICING_TIERS.map((tier, index) => (
            <Reveal key={tier.name} delay={index * 0.1} y={36}>
              <div
                className={cn(
                  "relative flex h-full flex-col rounded-2xl p-7",
                  tier.highlighted
                    ? "glass-strong glow-ring lg:-translate-y-3"
                    : "glass",
                )}
              >
                {tier.highlighted ? (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-flux-gradient px-3.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-night">
                    Most popular
                  </span>
                ) : null}

                <h3 className="font-display text-lg font-semibold text-bright">
                  {tier.name}
                </h3>
                <div className="mt-4 flex items-baseline gap-2">
                  <span
                    className={cn(
                      "font-display text-4xl font-semibold tracking-tight",
                      tier.highlighted ? "text-gradient" : "text-bright",
                    )}
                  >
                    {tier.price}
                  </span>
                  <span className="text-sm text-body">{tier.unit}</span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-body">
                  {tier.description}
                </p>

                <ul className="mt-7 flex-1 space-y-3">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-sm text-body">
                      <Icon
                        name="check"
                        width={15}
                        height={15}
                        className="mt-0.5 shrink-0 text-flux-cyan"
                      />
                      {feature}
                    </li>
                  ))}
                </ul>

                <Button
                  asChild
                  variant={tier.highlighted ? "default" : "outline"}
                  className="mt-8 w-full"
                >
                  <Link href="#cta">{tier.cta}</Link>
                </Button>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
