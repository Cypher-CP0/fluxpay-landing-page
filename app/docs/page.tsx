import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Icon } from "@/components/ui/Icons";
import { Button } from "@/components/ui/button";
import Logo from "@/components/ui/Logo";
import Badge from "@/components/ui/Badge";
import Reveal from "@/components/animations/Reveal";
import GradientOrbs from "@/components/animations/GradientOrbs";

export const metadata: Metadata = {
  title: "Documentation — FluxPay",
  description:
    "FluxPay API reference, integration guides, and SDK documentation. Coming soon.",
};

export default function DocsPage() {
  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden">
      {/* Background */}
      <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_75%_60%_at_50%_40%,black,transparent)]" />
      <GradientOrbs variant="subtle" />

      {/* Minimal header */}
      <header className="relative z-10">
        <div className="container-page flex h-16 items-center justify-between">
          <Link href="/" aria-label="FluxPay home">
            <Logo />
          </Link>
          <Button asChild variant="outline" size="sm">
            <Link href="/">
              <ArrowLeft />
              Back to home
            </Link>
          </Button>
        </div>
      </header>

      {/* Coming soon */}
      <main className="relative z-10 flex flex-1 items-center">
        <div className="container-page py-20 text-center">
          <Reveal>
            <Badge>Documentation</Badge>
          </Reveal>

          <Reveal delay={0.1}>
            <h1 className="mx-auto mt-7 max-w-2xl font-display text-4xl font-semibold leading-[1.1] tracking-tight text-bright sm:text-5xl">
              The docs are <span className="text-gradient">coming soon</span>
            </h1>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="mx-auto mt-5 max-w-md text-base leading-relaxed text-body sm:text-lg">
              The full API reference, integration guides, and SDK
              documentation are being written right now. Check back shortly.
            </p>
          </Reveal>

          <Reveal delay={0.3}>
            <div className="glass-strong mx-auto mt-10 max-w-sm rounded-2xl px-5 py-4 text-left">
              <p className="font-mono text-[12.5px] leading-relaxed text-[#C8D3F5]">
                <span className="text-flux-cyan">$</span> fluxpay docs
                <br />
                <span className="text-body">
                  → building… <span className="animate-pulse-glow">▍</span>
                </span>
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.4}>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <Button asChild size="lg">
                <Link href="/">
                  <ArrowLeft />
                  Back to home
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a
                  href="https://github.com/fluxpay"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon name="github" />
                  Follow on GitHub
                </a>
              </Button>
            </div>
          </Reveal>
        </div>
      </main>
    </div>
  );
}
