import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, HeartPulse, Leaf, ShieldCheck, Sparkles, Star } from "lucide-react";
import { useRef } from "react";
import heroSkin from "@/assets/hero-skin.jpg";
import hairModel from "@/assets/hair-model.jpg";
import wellnessModel from "@/assets/wellness-model.jpg";
import { LuxeLink } from "@/components/ui-luxe/LuxeButton";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yImage = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const yCopy = useTransform(scrollYProgress, [0, 1], [0, 50]);
  const opacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);

  return (
    <section ref={ref} className="relative overflow-hidden pt-10 pb-20 sm:pt-16 lg:min-h-[92vh] lg:pt-20">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="glow-orb animate-float h-[30rem] w-[30rem] -top-40 -left-32" style={{ background: "var(--glow-1)" }} />
        <div
          className="glow-orb animate-float h-[26rem] w-[26rem] top-40 right-[-8rem]"
          style={{ background: "var(--glow-2)", animationDelay: "2s" }}
        />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      </div>

      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-2 lg:gap-10 lg:px-8">
        <motion.div style={{ y: yCopy, opacity }} className="max-w-xl">
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/8 px-4 py-1.5 text-xs font-semibold tracking-[0.16em] text-primary uppercase"
          >
            <Sparkles className="h-3.5 w-3.5" /> Doctor-led aesthetic &amp; wellness care
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.08, ease }}
            className="mt-6 text-4xl leading-[1.04] font-semibold text-balance sm:text-5xl lg:text-6xl"
          >
            Transform Your <span className="text-gradient">Skin, Hair &amp; Health</span> with
            Expert Care
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.16, ease }}
            className="mt-6 text-base leading-relaxed text-muted-foreground text-pretty sm:text-lg"
          >
            Professional treatments for Skin Care, Hair Care, Weight Management, Nutrition and
            Wellness — designed around your diagnosis, never a template.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.24, ease }}
            className="mt-9 flex flex-wrap gap-3"
          >
            <LuxeLink to="/contact">
              Book Free Consultation <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </LuxeLink>
            <LuxeLink to="/services" variant="ghost">
              Explore Services
            </LuxeLink>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.36 }}
            className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 text-sm text-muted-foreground"
          >
            <span className="flex items-center gap-2">
              <Star className="h-4 w-4 fill-primary text-primary" /> 4.9 / 5 from 1,200+ reviews
            </span>
            <span className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-primary" /> USFDA-approved technology
            </span>
          </motion.div>
        </motion.div>

        <motion.div style={{ y: yImage }} className="relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease }}
            className="relative overflow-hidden rounded-[2rem] gradient-border"
          >
            <img
              src={heroSkin}
              alt="Patient with healthy, glowing skin after clinical treatment"
              width={1024}
              height={1280}
              className="h-[26rem] w-full object-cover object-top sm:h-[34rem]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -30, y: 20 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.9, delay: 0.4, ease }}
            className="absolute -bottom-6 -left-2 w-52 rounded-2xl p-3 glass-card sm:-left-8"
          >
            <div className="flex items-center gap-3">
              <img
                src={hairModel}
                alt="Healthy hair after regrowth therapy"
                width={1024}
                height={1024}
                loading="lazy"
                className="h-12 w-12 rounded-xl object-cover"
              />
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold">Hair Regrowth</p>
                <p className="truncate text-xs text-muted-foreground">PRP + Trichology</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30, y: -20 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.9, delay: 0.55, ease }}
            className="absolute -top-4 -right-2 w-48 rounded-2xl p-3 glass-card sm:-right-6"
          >
            <div className="flex items-center gap-3">
              <img
                src={wellnessModel}
                alt="Healthy lifestyle and nutrition programme"
                width={1024}
                height={1024}
                loading="lazy"
                className="h-12 w-12 rounded-xl object-cover"
              />
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold">-14 kg</p>
                <p className="truncate text-xs text-muted-foreground">Metabolic plan</p>
              </div>
            </div>
          </motion.div>

          <motion.span
            aria-hidden
            className="animate-float absolute top-1/3 -left-6 grid h-12 w-12 place-items-center rounded-2xl glass-card text-primary"
          >
            <HeartPulse className="h-5 w-5" />
          </motion.span>
          <motion.span
            aria-hidden
            className="animate-float absolute bottom-24 -right-5 grid h-12 w-12 place-items-center rounded-2xl glass-card text-accent"
            style={{ animationDelay: "1.8s" }}
          >
            <Leaf className="h-5 w-5" />
          </motion.span>
        </motion.div>
      </div>
    </section>
  );
}
