import { stats } from "@/data/people";
import { Counter } from "@/components/ui-luxe/Counter";
import { Reveal } from "@/components/ui-luxe/Reveal";

export function StatsSection() {
  return (
    <section className="relative overflow-hidden border-y border-border bg-surface py-16 sm:py-20">
      <div aria-hidden className="glow-orb h-72 w-72 -top-24 right-1/4" style={{ background: "var(--glow-1)" }} />
      <div className="relative mx-auto grid max-w-7xl grid-cols-2 gap-8 px-5 lg:grid-cols-4 lg:px-8">
        {stats.map((stat, i) => (
          <Reveal key={stat.label} delay={i * 0.08} className="text-center">
            <p className="font-display text-4xl font-semibold text-gradient sm:text-5xl">
              <Counter value={stat.value} suffix={stat.suffix} />
            </p>
            <p className="mt-2 text-sm tracking-wide text-muted-foreground">{stat.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
