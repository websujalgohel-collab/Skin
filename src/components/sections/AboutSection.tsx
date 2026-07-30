import { Award, Eye, HeartHandshake, Target } from "lucide-react";
import clinic1 from "@/assets/clinic-1.jpg";
import { Reveal } from "@/components/ui-luxe/Reveal";
import { LuxeLink } from "@/components/ui-luxe/LuxeButton";

const pillars = [
  {
    icon: Target,
    title: "Our Mission",
    text: "To make world-class dermatology, trichology and metabolic care feel calm, honest and genuinely personal.",
  },
  {
    icon: Eye,
    title: "Our Vision",
    text: "A clinic where every recommendation is justified by diagnosis, and every patient leaves more confident than they arrived.",
  },
];

const reasons = [
  "Specialist doctors for every concern",
  "Transparent pricing, zero upselling",
  "USFDA-approved technology only",
  "Single-use consumables, hospital-grade hygiene",
];

export function AboutSection() {
  return (
    <section className="relative py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-2 lg:px-8">
        <Reveal direction="right" className="relative">
          <div className="overflow-hidden rounded-[2rem] gradient-border">
            <img
              src={clinic1}
              alt="Reception of our luxury skin, hair and wellness clinic"
              width={1024}
              height={768}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
            />
          </div>
          <div className="animate-float absolute -right-3 -bottom-6 rounded-2xl px-5 py-4 glass-card sm:-right-8">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-primary/12 text-primary">
                <Award className="h-5 w-5" />
              </span>
              <div>
                <p className="font-display text-xl font-semibold">10+ Years</p>
                <p className="text-xs text-muted-foreground">of clinical excellence</p>
              </div>
            </div>
          </div>
          <div
            className="animate-float absolute -top-5 -left-3 rounded-2xl px-5 py-4 glass-card sm:-left-8"
            style={{ animationDelay: "2s" }}
          >
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent/15 text-accent">
                <HeartHandshake className="h-5 w-5" />
              </span>
              <div>
                <p className="font-display text-xl font-semibold">10,000+</p>
                <p className="text-xs text-muted-foreground">happy patients</p>
              </div>
            </div>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <span className="inline-flex rounded-full border border-primary/25 bg-primary/8 px-4 py-1.5 text-xs font-semibold tracking-[0.18em] text-primary uppercase">
              About the clinic
            </span>
          </Reveal>
          <Reveal delay={0.06}>
            <h2 className="mt-5 text-3xl leading-[1.1] font-semibold text-balance sm:text-4xl md:text-[2.75rem]">
              Precision medicine, delivered in a space designed to slow you down.
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-5 leading-relaxed text-muted-foreground">
              We built this clinic around a simple belief: results and comfort should never be a
              trade-off. Diagnostics are thorough, plans are written in plain language, and nothing
              is recommended unless it is clinically needed.
            </p>
          </Reveal>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {pillars.map((pillar, i) => (
              <Reveal key={pillar.title} delay={0.18 + i * 0.08}>
                <div className="h-full rounded-2xl p-5 glass-card">
                  <pillar.icon className="h-5 w-5 text-primary" />
                  <h3 className="mt-3 text-base font-semibold">{pillar.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{pillar.text}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.32}>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {reasons.map((reason) => (
                <li key={reason} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-primary to-accent" />
                  {reason}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.4}>
            <LuxeLink to="/about" variant="ghost" className="mt-9">
              Read our story
            </LuxeLink>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
