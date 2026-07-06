import GlassCard from "@/components/ui/GlassCard";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/animations/Reveal";
import GradientOrbs from "@/components/animations/GradientOrbs";
import { Icon } from "@/components/ui/Icons";
import { FEATURES } from "@/constants";
import { cn } from "@/lib/utils";
import Blob from "@/components/animations/Blob";
import ScrollCoin from "@/components/animations/ScrollCoin";
import { BitcoinCoin, EthereumCoin } from "@/components/ui/CryptoIcons";

export default function Features() {
  return (
    <section id="features" className="relative py-28">
      <GradientOrbs variant="subtle" />
      <Blob hue="cyan" className="-left-32 top-16 h-96 w-96" />
      <div className="container-page relative">
        <SectionHeading
          eyebrow="Features"
          title="Everything a payment needs, nothing you have to babysit"
          description="FluxPay handles addresses, confirmation, swaps, and notifications so accepting crypto feels like calling any other API."
        />

        {/* Behind the cards (z-0), softly out of focus */}
        <ScrollCoin className="-right-4 top-[10%] z-0 opacity-60 blur-[2.5px]" drift={-130} rotate={35}>
          <BitcoinCoin size={72} />
        </ScrollCoin>
        {/* In front of the cards (z-20), near-field */}
        <ScrollCoin className="bottom-[6%] left-[3%] z-20 opacity-90 blur-[1px]" drift={-80} rotate={-30}>
          <EthereumCoin size={40} />
        </ScrollCoin>

        <div className="relative z-10 grid gap-5 md:grid-cols-3">
          {FEATURES.map((feature, index) => (
            <Reveal
              key={feature.title}
              delay={(index % 3) * 0.08}
              className={cn(feature.span)}
            >
              <GlassCard className="group h-full p-7">
                <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-flux-cyan/20 bg-flux-cyan/[0.07] text-flux-cyan transition-transform duration-300 group-hover:scale-110">
                  <Icon name={feature.icon} width={21} height={21} />
                </div>
                <h3 className="font-display text-lg font-semibold text-bright">
                  {feature.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-body">
                  {feature.description}
                </p>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
