import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/data/services";
import { Reveal } from "@/components/ui-luxe/Reveal";
import { SectionHeading } from "@/components/ui-luxe/SectionHeading";

export function ServicesGrid({ full = false }: { full?: boolean }) {
  return (
    <section className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Our Services"
          title="Four specialities. One standard of care."
          description="Every programme begins with diagnosis, not a sales pitch. Explore the treatments our specialists deliver every day."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {services.map((service, i) => (
            <Reveal key={service.slug} delay={i * 0.08}>
              <article
                id={service.slug}
                className="group relative h-full scroll-mt-28 overflow-hidden rounded-[1.75rem] p-8 glass-card gradient-border transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_32px_70px_-30px_var(--glow-1)]"
              >
                <div
                  aria-hidden
                  className="glow-orb h-40 w-40 -top-16 -right-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  style={{ background: "var(--glow-1)" }}
                />
                <span className="relative grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-primary via-secondary to-accent text-primary-foreground shadow-[0_14px_30px_-14px_var(--glow-1)] transition-transform duration-500 group-hover:scale-110">
                  <service.icon className="h-6 w-6" />
                </span>

                <h3 className="relative mt-6 text-2xl font-semibold">{service.title}</h3>
                <p className="relative mt-3 text-sm leading-relaxed text-muted-foreground">
                  {service.blurb}
                </p>

                <ul className="relative mt-6 flex flex-wrap gap-2">
                  {(full ? service.treatments : service.treatments.slice(0, 5)).map((t) => (
                    <li
                      key={t.name}
                      className="rounded-full border border-border/70 bg-background/50 px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors group-hover:border-primary/30"
                    >
                      {t.name}
                    </li>
                  ))}
                  {!full && service.treatments.length > 5 && (
                    <li className="rounded-full bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary">
                      +{service.treatments.length - 5} more
                    </li>
                  )}
                </ul>

                <Link
                  to="/treatments"
                  hash={service.slug}
                  className="relative mt-7 inline-flex items-center gap-1.5 text-sm font-semibold text-primary"
                >
                  Learn More
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
