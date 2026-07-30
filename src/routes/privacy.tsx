import { createFileRoute } from "@tanstack/react-router";
import { PageHero, PageTransition } from "@/components/layout/PageShell";
import { site } from "@/data/site";

const title = "Privacy Policy | Auréa Clinic";
const description = "How Auréa Clinic collects, uses and protects the information you share with us.";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: "/privacy" },
    ],
    links: [{ rel: "canonical", href: "/privacy" }],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <PageTransition>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        description="We collect only what we need to respond to your enquiry and deliver safe clinical care."
      />
      <div className="mx-auto max-w-3xl space-y-6 px-5 pb-24 leading-relaxed text-muted-foreground lg:px-8">
        <p>
          <strong className="text-foreground">Information we collect.</strong> When you submit an
          enquiry we collect your name, phone number, email address, the service you are interested
          in and any message you choose to share.
        </p>
        <p>
          <strong className="text-foreground">How we use it.</strong> Your details are used solely
          to contact you about your enquiry and, if you become a patient, to maintain your clinical
          record. We never sell or rent your information.
        </p>
        <p>
          <strong className="text-foreground">Medical confidentiality.</strong> Clinical records are
          held in confidence and shared only with the treating team, or where required by law.
        </p>
        <p>
          <strong className="text-foreground">WhatsApp enquiries.</strong> Messages you send via
          WhatsApp are subject to WhatsApp's own privacy terms in addition to ours.
        </p>
        <p>
          <strong className="text-foreground">Your rights.</strong> You may request access to,
          correction of, or deletion of your personal information at any time by writing to{" "}
          <a href={`mailto:${site.email}`} className="text-primary">
            {site.email}
          </a>
          .
        </p>
      </div>
    </PageTransition>
  );
}
