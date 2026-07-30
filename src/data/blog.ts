import clinic1 from "@/assets/clinic-1.jpg";
import clinic2 from "@/assets/clinic-2.jpg";
import wellness from "@/assets/wellness-model.jpg";
import skin from "@/assets/hero-skin.jpg";

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  image: string;
  body: string[];
};

export const posts: Post[] = [
  {
    slug: "acne-myths-dermatologists-want-you-to-stop-believing",
    title: "Acne myths dermatologists want you to stop believing",
    excerpt:
      "Chocolate is not the villain. Here is what actually drives breakouts and what genuinely clears them.",
    category: "Skin Care",
    date: "12 June 2026",
    readTime: "5 min read",
    image: skin,
    body: [
      "Acne is one of the most misunderstood skin conditions we treat. Most people arrive after months of harsh scrubs, drying spot creams and internet remedies that have quietly damaged their skin barrier.",
      "The truth is simpler: acne is driven by oil production, follicular blockage, bacteria and inflammation — all of which are influenced by hormones, stress and sometimes diet. A good treatment plan addresses all four rather than attacking the surface.",
      "In clinic, we start with a skin analysis to grade severity and identify scarring risk. From there, a plan may combine medical topicals, oral therapy where required, gentle chemical peels and barrier repair. Results are usually visible within 6 to 8 weeks.",
      "The single biggest mistake? Stopping treatment the moment skin improves. Maintenance is what keeps acne from returning.",
    ],
  },
  {
    slug: "hair-fall-when-to-see-a-specialist",
    title: "Hair fall: when it is normal and when to see a specialist",
    excerpt:
      "Losing strands daily is expected. These are the signals that mean your follicles need clinical attention.",
    category: "Hair Care",
    date: "28 May 2026",
    readTime: "4 min read",
    image: clinic2,
    body: [
      "Shedding up to a hundred hairs a day is completely normal. What matters is the pattern, the density change and how long the shedding has continued.",
      "See a trichologist if you notice a widening parting, a receding temple line, visible scalp under bright light, or shedding that has continued for more than three months.",
      "Investigation usually includes a scalp scan, thyroid and ferritin bloodwork, and a review of nutrition and stress. Treating the underlying driver matters more than any single serum.",
      "Early intervention is everything — dormant follicles can be revived, but follicles that have fully miniaturised cannot.",
    ],
  },
  {
    slug: "why-crash-diets-fail",
    title: "Why crash diets fail and what metabolic weight loss looks like",
    excerpt:
      "Rapid loss almost always returns. A doctor-led programme changes body composition, not just the number.",
    category: "Weight Management",
    date: "9 May 2026",
    readTime: "6 min read",
    image: wellness,
    body: [
      "Crash diets work — briefly. They create a steep calorie deficit that the body reads as scarcity, so it lowers resting metabolism and preserves fat while burning muscle.",
      "Sustainable programmes do the opposite. We begin with body composition analysis so we know how much of your weight is fat, muscle and water, then design a plan that protects lean mass.",
      "Expect steady loss of half to one kilogram a week, strength work, adequate protein, and regular reviews. It is less dramatic and far more permanent.",
      "The goal is not a smaller number on a scale. It is a metabolism that keeps working for you long after the programme ends.",
    ],
  },
  {
    slug: "gut-health-and-glowing-skin",
    title: "The quiet link between gut health and glowing skin",
    excerpt:
      "Persistent dullness, breakouts and sensitivity often begin in the digestive tract, not the face.",
    category: "Wellness",
    date: "21 April 2026",
    readTime: "5 min read",
    image: clinic1,
    body: [
      "The gut-skin axis is no longer fringe science. Inflammation and microbiome imbalance in the digestive tract show up on the face as dullness, redness and stubborn breakouts.",
      "Our wellness assessments look at digestion, food sensitivities, micronutrient status and sleep alongside the skin examination itself.",
      "Interventions are usually gentle: fibre diversity, targeted probiotics, correcting vitamin D and B12, and reducing ultra-processed intake.",
      "Patients often report better energy before they notice better skin — a reliable sign the plan is working from the inside out.",
    ],
  },
];
