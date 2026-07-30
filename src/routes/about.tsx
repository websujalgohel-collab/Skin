import { createFileRoute } from "@tanstack/react-router";
import { PageHero, PageTransition } from "@/components/layout/PageShell";
import { AboutSection } from "@/components/sections/AboutSection";
import { StatsSection } from "@/components/sections/StatsSection";
import { GallerySection } from "@/components/sections/GallerySection";
import { CTASection } from "@/components/sections/CTASection";

const title = "About Us — Auréa Clinic";
const description =
  "Our mission, vision and the reasons 10,000+ patients trust Auréa Clinic for skin, hair, weight and wellness care.";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <PageTransition>
      <PageHero
        eyebrow="About"
        title="Care that earns trust, visit after visit"
        description="A decade of clinical practice, built on diagnosis-first treatment plans and an environment designed to feel calm."
      />
      <AboutSection />
      <StatsSection />
      <GallerySection />
      <CTASection />
    </PageTransition>
  );
}
