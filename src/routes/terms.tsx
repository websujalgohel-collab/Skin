import { createFileRoute } from "@tanstack/react-router";
import { PageHero, PageTransition } from "@/components/layout/PageShell";

const title = "Terms & Conditions | Auréa Clinic";
const description = "The terms that apply when you use this website or book a consultation with us.";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: "/terms" },
    ],
    links: [{ rel: "canonical", href: "/terms" }],
  }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <PageTransition>
      <PageHero
        eyebrow="Legal"
        title="Terms & Conditions"
        description="Please read these terms before using our website or booking a consultation."
      />
      <div className="mx-auto max-w-3xl space-y-6 px-5 pb-24 leading-relaxed text-muted-foreground lg:px-8">
        <p>
          <strong className="text-foreground">Not medical advice.</strong> Content on this website is
          for general information only and is not a substitute for a consultation with a qualified
          doctor.
        </p>
        <p>
          <strong className="text-foreground">Results vary.</strong> Treatment outcomes depend on
          individual diagnosis, adherence and biology. No specific result is guaranteed.
        </p>
        <p>
          <strong className="text-foreground">Appointments.</strong> Consultation slots are held for
          fifteen minutes. Please inform us in advance if you need to reschedule.
        </p>
        <p>
          <strong className="text-foreground">Enquiries.</strong> Submitting the enquiry form or
          messaging us on WhatsApp does not create a doctor-patient relationship until a consultation
          takes place.
        </p>
        <p>
          <strong className="text-foreground">Intellectual property.</strong> All text, imagery and
          branding on this website belong to the clinic and may not be reproduced without permission.
        </p>
      </div>
    </PageTransition>
  );
}
