import GlassCard from "@/components/ui/GlassCard";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/animations/Reveal";
import TransactionPath from "@/components/animations/TransactionPath";
import { SDKS, WEBHOOK_SAMPLE } from "@/constants";
import { cn } from "@/lib/utils";
import ScrollCoin from "@/components/animations/ScrollCoin";
import { UsdtCoin } from "@/components/ui/CryptoIcons";

export default function ApiShowcase() {
  return (
    <section className="relative border-y border-white/[0.05] bg-ink/40 py-28">
      <div className="container-page">
        <SectionHeading
          eyebrow="API & SDKs"
          title="One API, your language"
          description="Official SDKs for the stacks teams actually run, plus a webhook event stream that tells you everything the chain knows."
        />

        <ScrollCoin className="left-[4%] top-6 z-0 opacity-60 blur-[2px]" drift={-100} rotate={26}>
          <UsdtCoin size={58} />
        </ScrollCoin>

        <div className="relative z-10 grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
          {/* Webhook terminal */}
          <Reveal>
            <div className="glass-strong overflow-hidden rounded-2xl">
              <div className="flex items-center justify-between border-b border-white/[0.06] px-4 py-3">
                <span className="font-mono text-xs text-body">
                  fluxpay listen --forward localhost:3000/webhooks
                </span>
                <span className="flex items-center gap-1.5 font-mono text-[11px] text-flux-cyan">
                  <span className="h-1.5 w-1.5 animate-pulse-glow rounded-full bg-flux-cyan" />
                  live
                </span>
              </div>
              <pre className="overflow-x-auto p-5 font-mono text-[12.5px] leading-relaxed text-[#C8D3F5]">
                <code>{WEBHOOK_SAMPLE}</code>
              </pre>
              <div className="border-t border-white/[0.06] px-5 py-4">
                <p className="mb-1 font-mono text-[11px] uppercase tracking-[0.18em] text-body">
                  Confirmation path
                </p>
                <TransactionPath />
              </div>
            </div>
          </Reveal>

          {/* SDK grid */}
          <div className="grid content-start gap-4 sm:grid-cols-2">
            {SDKS.map((sdk, index) => (
              <Reveal key={sdk.name} delay={index * 0.06}>
                <GlassCard className="p-5">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display font-semibold text-bright">
                      {sdk.name}
                    </h3>
                    <span
                      className={cn(
                        "rounded-full px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider",
                        sdk.status === "stable"
                          ? "bg-flux-cyan/10 text-flux-cyan"
                          : "bg-flux-violet/10 text-flux-violet",
                      )}
                    >
                      {sdk.status}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-body">{sdk.language}</p>
                  <code className="mt-4 block truncate rounded-lg bg-black/30 px-3 py-2 font-mono text-[11.5px] text-flux-cyan/90">
                    {sdk.install}
                  </code>
                </GlassCard>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
