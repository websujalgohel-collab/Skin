import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: string;
  align?: "center" | "left";
}) {
  const alignment = align === "center" ? "mx-auto text-center items-center" : "items-start text-left";
  return (
    <div className={`flex max-w-2xl flex-col gap-4 ${alignment}`}>
      {eyebrow && (
        <Reveal>
          <span className="inline-flex items-center rounded-full border border-primary/25 bg-primary/8 px-4 py-1.5 text-xs font-semibold tracking-[0.18em] text-primary uppercase">
            {eyebrow}
          </span>
        </Reveal>
      )}
      <Reveal delay={0.06}>
        <h2 className="text-3xl leading-[1.1] font-semibold text-balance sm:text-4xl md:text-5xl">
          {title}
        </h2>
      </Reveal>
      {description && (
        <Reveal delay={0.12}>
          <p className="text-base leading-relaxed text-muted-foreground text-pretty sm:text-lg">
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
}

export function GlowBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div
        className="glow-orb animate-float h-[26rem] w-[26rem] -top-32 -left-24"
        style={{ background: "var(--glow-1)" }}
      />
      <div
        className="glow-orb animate-float h-[22rem] w-[22rem] right-[-6rem] bottom-0"
        style={{ background: "var(--glow-2)", animationDelay: "2.5s" }}
      />
    </div>
  );
}
