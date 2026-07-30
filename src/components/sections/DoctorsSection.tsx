import { GraduationCap, Stethoscope } from "lucide-react";
import { doctors } from "@/data/people";
import { Reveal } from "@/components/ui-luxe/Reveal";
import { SectionHeading } from "@/components/ui-luxe/SectionHeading";
import { LuxeLink } from "@/components/ui-luxe/LuxeButton";

export function DoctorsSection() {
  return (
    <section className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Our Specialists"
          title="Doctors who explain before they treat"
          description="Every consultation is led by a specialist in the concern you came for — no rotating panels, no rushed slots."
        />

        <div className="mt-14 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {doctors.map((doctor, i) => (
            <Reveal key={doctor.name} delay={i * 0.1}>
              <article className="group h-full overflow-hidden rounded-[1.75rem] glass-card gradient-border transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_32px_70px_-30px_var(--glow-1)]">
                <div className="relative overflow-hidden">
                  <img
                    src={doctor.image}
                    alt={`${doctor.name}, ${doctor.specialization}`}
                    width={768}
                    height={960}
                    loading="lazy"
                    className="h-72 w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-card to-transparent" />
                </div>
                <div className="p-7">
                  <h3 className="text-xl font-semibold">{doctor.name}</h3>
                  <p className="mt-1 text-sm font-medium text-primary">{doctor.specialization}</p>
                  <p className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
                    <GraduationCap className="h-4 w-4 shrink-0 text-accent" />
                    {doctor.qualification}
                  </p>
                  <p className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
                    <Stethoscope className="h-4 w-4 shrink-0 text-accent" />
                    {doctor.experience}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{doctor.bio}</p>
                  <LuxeLink to="/contact" variant="soft" className="mt-6 w-full">
                    Book Consultation
                  </LuxeLink>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
