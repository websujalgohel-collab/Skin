import { createFileRoute } from "@tanstack/react-router";
import { PageHero, PageTransition } from "@/components/layout/PageShell";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { StatsSection } from "@/components/sections/StatsSection";
import { CTASection } from "@/components/sections/CTASection";

const title = "Patient Testimonials | Auréa Clinic";
const description =
  "Read reviews from patients treated for acne, pigmentation, hair fall, PRP therapy, weight management and gut health.";

export const Route = createFileRoute("/testimonials")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: "/testimonials" },
    ],
    links: [{ rel: "canonical", href: "/testimonials" }],
  }),
  component: TestimonialsPage,
});

function TestimonialsPage() {
  return (
    <PageTransition>
      <PageHero
        eyebrow="Testimonials"
        title="Results our patients talk about"
        description="Honest words from people who trusted us with their skin, hair and health."
      />
      <TestimonialsSection />
      <StatsSection />
      <CTASection />
    </PageTransition>
  );
}
