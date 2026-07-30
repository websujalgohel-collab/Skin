import { MessageCircle } from "lucide-react";
import { whatsappLink } from "@/data/site";
import { Reveal } from "@/components/ui-luxe/Reveal";
import { LuxeAnchor, LuxeLink } from "@/components/ui-luxe/LuxeButton";

export function CTASection() {
  return (
    <section className="relative overflow-hidden py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal direction="scale">
          <div className="relative overflow-hidden rounded-[2rem] p-10 glass-card gradient-border text-center sm:p-16">
            <div aria-hidden className="glow-orb animate-float h-72 w-72 -top-24 left-1/4" style={{ background: "var(--glow-1)" }} />
            <div
              aria-hidden
              className="glow-orb animate-float h-64 w-64 right-1/4 -bottom-20"
              style={{ background: "var(--glow-2)", animationDelay: "2s" }}
            />
            <h2 className="relative mx-auto max-w-2xl text-3xl leading-tight font-semibold text-balance sm:text-4xl">
              Your first consultation is on us.
            </h2>
            <p className="relative mx-auto mt-4 max-w-xl text-muted-foreground text-pretty">
              Sit with a specialist, get a clear diagnosis and an honest plan — no obligation to
              start treatment.
            </p>
            <div className="relative mt-9 flex flex-wrap justify-center gap-3">
              <LuxeLink to="/contact">Book Free Consultation</LuxeLink>
              <LuxeAnchor
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                variant="ghost"
              >
                <MessageCircle className="h-4 w-4" /> Enquire on WhatsApp
              </LuxeAnchor>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
