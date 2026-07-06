import GlassCard from "@/components/ui/GlassCard";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/animations/Reveal";
import { Icon } from "@/components/ui/Icons";
import { SECURITY_ITEMS } from "@/constants";

export default function Security() {
  return (
    <section id="security" className="relative py-28">
      <div className="container-page">
        <SectionHeading
          eyebrow="Security"
          title="The safest place for funds is your own wallet"
          gradientWords={["your", "own", "wallet"]}
          description="FluxPay's security model starts from an unusual place: we never hold your money. Everything else is defense in depth."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SECURITY_ITEMS.map((item, index) => (
            <Reveal key={item.title} delay={(index % 3) * 0.08}>
              <GlassCard className="group h-full p-6">
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-flux-violet/25 bg-flux-violet/[0.07] text-flux-violet transition-transform duration-300 group-hover:scale-110">
                  <Icon name={item.icon} width={19} height={19} />
                </div>
                <h3 className="font-display text-base font-semibold text-bright">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-body">
                  {item.description}
                </p>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
