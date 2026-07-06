import CodeBlock from "@/components/ui/CodeBlock";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/animations/Reveal";
import { Icon } from "@/components/ui/Icons";
import { CODE_SAMPLES } from "@/constants";

const POINTS = [
  {
    title: "Idempotent by default",
    description: "Retry any request safely — duplicate charges are impossible by construction.",
  },
  {
    title: "A sandbox that behaves like production",
    description: "Devnet payments run the same verification pipeline as mainnet, webhooks included.",
  },
  {
    title: "Tail webhooks locally",
    description: "The CLI forwards live events to localhost so you can debug without deploying.",
  },
];

export default function DeveloperExperience() {
  return (
    <section id="developers" className="relative py-28">
      <div className="container-page grid items-center gap-14 lg:grid-cols-2">
        <div>
          <SectionHeading
            align="left"
            className="mb-10"
            eyebrow="Developer experience"
            title="Integrate in an afternoon, not a sprint"
            description="A REST API that reads like the tools you already use — typed SDKs, predictable errors, and docs with copy-paste answers."
          />
          <ul className="space-y-6">
            {POINTS.map((point, index) => (
              <Reveal key={point.title} delay={index * 0.08}>
                <li className="flex gap-4">
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-flux-cyan/25 bg-flux-cyan/[0.07] text-flux-cyan">
                    <Icon name="check" width={14} height={14} />
                  </span>
                  <div>
                    <h3 className="font-medium text-bright">{point.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-body">
                      {point.description}
                    </p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>

        <Reveal delay={0.15} y={40}>
          <CodeBlock samples={CODE_SAMPLES} />
        </Reveal>
      </div>
    </section>
  );
}
