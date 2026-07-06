import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Reveal from "@/components/animations/Reveal";
import Blob from "@/components/animations/Blob";
import ScrollCoin from "@/components/animations/ScrollCoin";
import { SolanaCoin, UsdtCoin } from "@/components/ui/CryptoIcons";

export default function FinalCTA() {
  return (
    <section id="cta" className="relative py-28">
      <div className="container-page">
        <Reveal y={44}>
          <div className="relative overflow-hidden rounded-3xl border border-white/10 px-6 py-20 text-center sm:px-12">
            {/* Animated gradient wash */}
            <div
              aria-hidden="true"
              className="absolute inset-0 animate-gradient-shift bg-[linear-gradient(120deg,rgba(34,211,238,0.14),rgba(91,124,250,0.16),rgba(168,85,247,0.14),rgba(34,211,238,0.14))] bg-[length:220%_220%]"
            />
            <div className="bg-grid absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_60%_70%_at_50%_50%,black,transparent)]" />
            <Blob hue="violet" className="-right-24 -top-24 h-80 w-80" />

            {/* Coins crossing the panel at different depths */}
            <ScrollCoin className="left-[7%] top-[18%] z-0 opacity-80 blur-[1.5px]" drift={-70} rotate={-24}>
              <UsdtCoin size={44} />
            </ScrollCoin>
            <ScrollCoin className="bottom-[16%] right-[9%] z-20 opacity-90" drift={-110} rotate={30}>
              <SolanaCoin size={52} />
            </ScrollCoin>

            <div className="relative z-10">
              <p className="eyebrow mb-5">Get started</p>
              <h2 className="mx-auto max-w-2xl font-display text-3xl font-semibold tracking-tight text-bright sm:text-4xl md:text-5xl md:leading-[1.12]">
                Start accepting crypto{" "}
                <span className="text-gradient">in minutes</span>
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-body sm:text-lg">
                Create a sandbox account, make your first test payment, and go
                live whenever you're ready. Your wallet, your funds, our rails.
              </p>
              <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
                <Button asChild size="lg">
                  <Link href="https://fluxpay-dashboard.vercel.app/register">
                    Create free account
                    <ArrowRight />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link href="/docs">Read the docs</Link>
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
