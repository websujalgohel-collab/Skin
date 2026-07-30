import { createFileRoute } from "@tanstack/react-router";
import { PageHero, PageTransition } from "@/components/layout/PageShell";
import { ContactSection } from "@/components/sections/ContactSection";

const title = "Contact & Book a Free Consultation | Auréa Clinic";
const description =
  "Call, WhatsApp or send an enquiry. Clinic address, working hours and map for Auréa Clinic.";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <PageTransition>
      <PageHero
        eyebrow="Contact"
        title="Let's talk about your concern"
        description="Send an enquiry, call us, or start a WhatsApp chat — whichever is easiest for you."
      />
      <ContactSection />
    </PageTransition>
  );
}
