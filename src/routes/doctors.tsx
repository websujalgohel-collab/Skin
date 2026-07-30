import { createFileRoute } from "@tanstack/react-router";
import { PageHero, PageTransition } from "@/components/layout/PageShell";
import { DoctorsSection } from "@/components/sections/DoctorsSection";
import { CTASection } from "@/components/sections/CTASection";

const title = "Our Doctors — Specialists | Auréa Clinic";
const description =
  "Meet our dermatologist, trichologist and clinical nutritionist — each consultation is led by a specialist in your concern.";

export const Route = createFileRoute("/doctors")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: "/doctors" },
    ],
    links: [{ rel: "canonical", href: "/doctors" }],
  }),
  component: DoctorsPage,
});

function DoctorsPage() {
  return (
    <PageTransition>
      <PageHero
        eyebrow="Doctors"
        title="Specialists you actually get time with"
        description="Consultations run long enough for questions, and every plan is signed off by the doctor treating you."
      />
      <DoctorsSection />
      <CTASection />
    </PageTransition>
  );
}
