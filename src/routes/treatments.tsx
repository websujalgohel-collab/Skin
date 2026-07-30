import { createFileRoute } from "@tanstack/react-router";
import { PageHero, PageTransition } from "@/components/layout/PageShell";
import { CTASection } from "@/components/sections/CTASection";
import { services } from "@/data/services";
import { Reveal } from "@/components/ui-luxe/Reveal";
import { LuxeLink } from "@/components/ui-luxe/LuxeButton";

const title = "Treatments — Full Treatment List | Auréa Clinic";
const description =
  "Acne, pigmentation, lasers, PRP, hair transplant, fat reduction, nutrition and more — see every treatment we offer.";

export const Route = createFileRoute("/treatments")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: "/treatments" },
    ],
    links: [{ rel: "canonical", href: "/treatments" }],
  }),
  component: TreatmentsPage,
});

function TreatmentsPage() {
  return (
    <PageTransition>
      <PageHero
        eyebrow="Treatments"
        title="Every treatment, explained"
        description="A complete view of what we do — and what each procedure is genuinely suited for."
      />
      <div className="mx-auto max-w-7xl space-y-20 px-5 pb-20 lg:px-8">
        {services.map((service) => (
          <section key={service.slug} id={service.slug} className="scroll-mt-28">
            <Reveal>
              <div className="flex items-center gap-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-primary via-secondary to-accent text-primary-foreground">
                  <service.icon className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <h2 className="text-2xl font-semibold sm:text-3xl">{service.title}</h2>
                  <p className="mt-1 text-sm text-muted-foreground">{service.blurb}</p>
                </div>
              </div>
            </Reveal>
            <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {service.treatments.map((treatment, i) => (
                <Reveal key={treatment.name} delay={i * 0.05}>
                  <div className="h-full rounded-2xl p-6 glass-card transition-transform duration-500 hover:-translate-y-1.5">
                    <h3 className="text-base font-semibold">{treatment.name}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {treatment.detail}
                    </p>
                    <LuxeLink to="/contact" variant="soft" className="mt-5 px-5 py-2.5 text-xs">
                      Enquire
                    </LuxeLink>
                  </div>
                </Reveal>
              ))}
            </div>
          </section>
        ))}
      </div>
      <CTASection />
    </PageTransition>
  );
}
