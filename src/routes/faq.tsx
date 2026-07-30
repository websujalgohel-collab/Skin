import { createFileRoute } from "@tanstack/react-router";
import { PageHero, PageTransition } from "@/components/layout/PageShell";
import { FAQSection } from "@/components/sections/FAQSection";
import { CTASection } from "@/components/sections/CTASection";
import { faqs } from "@/data/people";

const title = "Frequently Asked Questions | Auréa Clinic";
const description =
  "Consultations, safety, session counts, downtime and pricing — answers to the questions patients ask most.";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: "/faq" },
    ],
    links: [{ rel: "canonical", href: "/faq" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      },
    ],
  }),
  component: FAQPage,
});

function FAQPage() {
  return (
    <PageTransition>
      <PageHero
        eyebrow="FAQ"
        title="Questions, answered honestly"
        description="If something isn't covered here, message us on WhatsApp — we reply fast."
      />
      <FAQSection />
      <CTASection />
    </PageTransition>
  );
}
