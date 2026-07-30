import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { useEffect, useState } from "react";
import { testimonials } from "@/data/people";
import { SectionHeading } from "@/components/ui-luxe/SectionHeading";

export function TestimonialsSection() {
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);

  const go = (next: number) => {
    setDir(next > index || (index === testimonials.length - 1 && next === 0) ? 1 : -1);
    setIndex((next + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setDir(1);
      setIndex((i) => (i + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const active = testimonials[index];

  return (
    <section className="relative overflow-hidden border-y border-border bg-surface py-20 sm:py-28">
      <div aria-hidden className="glow-orb animate-float h-80 w-80 -top-32 left-1/3" style={{ background: "var(--glow-2)" }} />
      <div className="relative mx-auto max-w-4xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Testimonials"
          title="Loved by 10,000+ patients"
          description="Real reviews from people who came for one concern and stayed for the care."
        />

        <div className="relative mt-14 min-h-[19rem] sm:min-h-[16rem]">
          <AnimatePresence mode="wait" initial={false} custom={dir}>
            <motion.blockquote
              key={active.name}
              custom={dir}
              initial={{ opacity: 0, x: dir * 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: dir * -60 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-[1.75rem] p-8 glass-card gradient-border sm:p-10"
            >
              <Quote className="h-8 w-8 text-primary/40" />
              <div className="mt-4 flex gap-1">
                {Array.from({ length: active.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                ))}
              </div>
              <p className="mt-5 text-lg leading-relaxed text-pretty sm:text-xl">"{active.quote}"</p>
              <footer className="mt-7 flex items-center gap-3">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-gradient-to-br from-primary to-accent text-sm font-semibold text-primary-foreground">
                  {active.initials}
                </span>
                <span className="min-w-0">
                  <span className="block truncate font-semibold">{active.name}</span>
                  <span className="block truncate text-sm text-muted-foreground">
                    {active.treatment}
                  </span>
                </span>
              </footer>
            </motion.blockquote>
          </AnimatePresence>
        </div>

        <div className="mt-8 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => go(index - 1)}
            aria-label="Previous testimonial"
            className="grid h-11 w-11 place-items-center rounded-full border border-border bg-card/60 backdrop-blur transition-colors hover:border-primary/50 hover:text-primary"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <div className="flex gap-2">
            {testimonials.map((t, i) => (
              <button
                key={t.name}
                type="button"
                onClick={() => go(i)}
                aria-label={`Show testimonial ${i + 1}`}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === index ? "w-7 bg-primary" : "w-2 bg-border"
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => go(index + 1)}
            aria-label="Next testimonial"
            className="grid h-11 w-11 place-items-center rounded-full border border-border bg-card/60 backdrop-blur transition-colors hover:border-primary/50 hover:text-primary"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
