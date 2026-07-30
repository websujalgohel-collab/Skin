import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/sections/Hero";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { AboutSection } from "@/components/sections/AboutSection";
import { StatsSection } from "@/components/sections/StatsSection";
import { DoctorsSection } from "@/components/sections/DoctorsSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { GallerySection } from "@/components/sections/GallerySection";
import { FAQSection } from "@/components/sections/FAQSection";
import { BlogGrid } from "@/components/sections/BlogGrid";
import { CTASection } from "@/components/sections/CTASection";
import { PageTransition } from "@/components/layout/PageShell";

const title = "Auréa Clinic — Skin, Hair, Weight & Wellness Specialists";
const description =
  "Doctor-led skin care, hair restoration, weight management and wellness programmes. Book a free consultation with our specialists.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Index,
});

function Index() {
  return (
    <PageTransition>
      <Hero />
      <StatsSection />
      <ServicesGrid />
      <AboutSection />
      <DoctorsSection />
      <TestimonialsSection />
      <GallerySection />
      <FAQSection />
      <BlogGrid limit={3} />
      <CTASection />
    </PageTransition>
  );
}
