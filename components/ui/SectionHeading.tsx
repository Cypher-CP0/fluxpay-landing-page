import { cn } from "@/lib/utils";
import Reveal from "@/components/animations/Reveal";
import TextReveal from "@/components/animations/TextReveal";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  /** Words in the title to render with the brand gradient. */
  gradientWords?: string[];
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export default function SectionHeading({
  eyebrow,
  title,
  gradientWords,
  description,
  align = "center",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "mb-14 max-w-2xl",
        align === "center" ? "mx-auto text-center" : "text-left",
        className,
      )}
    >
      <Reveal>
        <p className="eyebrow mb-4">{eyebrow}</p>
      </Reveal>
      <h2 className="font-display text-3xl font-semibold tracking-tight text-bright sm:text-4xl md:text-[2.75rem] md:leading-[1.15]">
        <TextReveal text={title} per="word" gradientWords={gradientWords} />
      </h2>
      {description ? (
        <Reveal delay={0.25}>
          <p className="mt-5 text-base leading-relaxed text-body sm:text-lg">
            {description}
          </p>
        </Reveal>
      ) : null}
    </div>
  );
}
