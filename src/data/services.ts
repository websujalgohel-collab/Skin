import { Sparkles, Scissors, Activity, Leaf, type LucideIcon } from "lucide-react";

export type ServiceCategory = {
  slug: string;
  title: string;
  icon: LucideIcon;
  blurb: string;
  treatments: { name: string; detail: string }[];
};

export const services: ServiceCategory[] = [
  {
    slug: "skin-care",
    title: "Skin Care",
    icon: Sparkles,
    blurb:
      "Medical-grade dermatology and aesthetics for clear, even and luminous skin at every age.",
    treatments: [
      { name: "Acne Treatment", detail: "Targeted protocols for active acne, oil control and post-acne marks." },
      { name: "Pigmentation", detail: "Melasma, tan and dark-spot correction with clinical peels and lasers." },
      { name: "Skin Brightening", detail: "Glow boosters, antioxidant infusions and medical brightening plans." },
      { name: "Anti Aging", detail: "Collagen stimulation, fine-line softening and skin-tightening therapies." },
      { name: "Hydra Facial", detail: "Deep cleanse, exfoliation and hydration in a single luminous session." },
      { name: "Chemical Peel", detail: "Customised peel strengths for texture, tone and clarity." },
      { name: "Laser Treatment", detail: "Advanced laser systems for hair reduction, resurfacing and pigment." },
    ],
  },
  {
    slug: "hair-care",
    title: "Hair Care",
    icon: Scissors,
    blurb:
      "Trichology-led diagnosis and regrowth programmes for thicker, healthier hair.",
    treatments: [
      { name: "Hair Fall", detail: "Root-cause analysis covering hormones, nutrition and scalp health." },
      { name: "Hair Regrowth", detail: "Medical therapy, growth factors and mesotherapy protocols." },
      { name: "PRP Therapy", detail: "Platelet-rich plasma sessions to revive dormant follicles." },
      { name: "Hair Transplant", detail: "Natural-looking FUE restoration planned around your hairline." },
      { name: "Dandruff", detail: "Anti-fungal and barrier-repair care for a calm, flake-free scalp." },
      { name: "Scalp Care", detail: "Detox, hydration and microbiome-balancing scalp therapies." },
    ],
  },
  {
    slug: "weight-management",
    title: "Weight Management",
    icon: Activity,
    blurb:
      "Doctor-supervised, metabolism-first programmes designed around your body composition.",
    treatments: [
      { name: "Weight Loss", detail: "Sustainable fat-loss plans with weekly clinical monitoring." },
      { name: "Weight Gain", detail: "Structured calorie and strength plans for healthy weight gain." },
      { name: "Fat Reduction", detail: "Non-invasive body contouring for stubborn localised fat." },
      { name: "BMI Analysis", detail: "Full body composition scan with visceral fat and muscle mapping." },
      { name: "Diet Consultation", detail: "Personalised meal design that fits your culture and routine." },
    ],
  },
  {
    slug: "wellness",
    title: "Wellness",
    icon: Leaf,
    blurb:
      "Preventive, whole-body care that keeps energy, immunity and digestion in balance.",
    treatments: [
      { name: "Nutrition", detail: "Evidence-based nutrition planning for long-term vitality." },
      { name: "Lifestyle", detail: "Sleep, stress and movement coaching built into daily life." },
      { name: "Immunity", detail: "Immunity profiling and targeted strengthening protocols." },
      { name: "Vitamins", detail: "Deficiency testing with precise supplementation and IV therapy." },
      { name: "Gut Health", detail: "Digestive assessment and microbiome restoration programmes." },
    ],
  },
];
