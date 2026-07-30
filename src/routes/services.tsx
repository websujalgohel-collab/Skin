import { createFileRoute } from "@tanstack/react-router";
import { PageHero, PageTransition } from "@/components/layout/PageShell";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { CTASection } from "@/components/sections/CTASection";

const title = "Services — Skin, Hair, Weight & Wellness | Auréa Clinic";
const description =
  "Explore our four specialities: medical skin care, hair restoration, weight management and preventive wellness programmes.";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: "/services" },
    ],
    links: [{ rel: "canonical", href: "/services" }],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <PageTransition>
      <PageHero
        eyebrow="Services"
        title="Specialised care for skin, hair, weight and wellness"
        description="Each speciality is led by a dedicated doctor and supported by diagnostics, so your plan is built on evidence."
      />
      <ServicesGrid full />
      <CTASection />
    </PageTransition>
  );
}
