export interface NavItem {
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us" },
  { label: "Shop", href: "/products" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

/** These section anchors only exist in the homepage's DOM — from any other route,
 * a nav link needs to navigate to "/" first, then land on the anchor. Real routes
 * (not starting with "#") are already absolute and pass through unchanged. */
export function resolveNavHref(href: string, isHome: boolean): string {
  if (!href.startsWith("#")) return href;
  return isHome ? href : `/${href}`;
}

export interface Benefit {
  key: string;
  title: string;
  description: string;
  icon: "immunity" | "protein" | "nutrition" | "quality" | "digestion";
}

export const BENEFITS: Benefit[] = [
  {
    key: "immunity",
    title: "Natural Immunity",
    description: "Rich in immunoglobulins that support your body's first line of defense.",
    icon: "immunity",
  },
  {
    key: "protein",
    title: "High Protein",
    description: "A dense, natural protein source to support daily strength and recovery.",
    icon: "protein",
  },
  {
    key: "nutrition",
    title: "Rich Nutrition",
    description: "Packed with essential vitamins, minerals and growth factors.",
    icon: "nutrition",
  },
  {
    key: "quality",
    title: "Premium Quality",
    description: "Sourced from healthy, grass-fed cows and tested at every stage.",
    icon: "quality",
  },
  {
    key: "digestion",
    title: "Easy Digestion",
    description: "Gently processed to stay light on the stomach, every single day.",
    icon: "digestion",
  },
];

export interface TimelineStep {
  key: string;
  title: string;
  description: string;
}

export const TIMELINE_STEPS: TimelineStep[] = [
  {
    key: "cows",
    title: "Healthy Cows",
    description: "Raised on open pasture, free from hormones and stress.",
  },
  {
    key: "colostrum",
    title: "Fresh Colostrum",
    description: "Collected within the first golden hours after calving.",
  },
  {
    key: "processing",
    title: "Advanced Processing",
    description: "Cold-processed to preserve every antibody and nutrient.",
  },
  {
    key: "tested",
    title: "Quality Tested",
    description: "Every batch lab-verified for purity and potency.",
  },
  {
    key: "packaging",
    title: "Premium Packaging",
    description: "Sealed fresh in air-tight jars, ready for your shelf.",
  },
];

export interface NutritionStat {
  key: string;
  label: string;
  value: number; // percentage, 0-100
}

export const NUTRITION_STATS: NutritionStat[] = [
  { key: "igg", label: "Immunoglobulins (IgG)", value: 92 },
  { key: "protein", label: "Protein", value: 78 },
  { key: "minerals", label: "Minerals", value: 65 },
  { key: "vitamins", label: "Vitamins", value: 71 },
];

export interface FaqItem {
  key: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    key: "f1",
    question: "What exactly is Cow Colostrum Milk Powder?",
    answer:
      "Colostrum is the first milk produced by cows in the 24-48 hours after calving — exceptionally rich in antibodies, growth factors and nutrients. We gently dry it into a fine powder that dissolves easily, without cooking away what makes it valuable.",
  },
  {
    key: "f2",
    question: "How do I use it daily?",
    answer:
      "Mix one scoop into warm milk, water, or a smoothie, once a day — ideally on an empty stomach in the morning. It has a light, naturally sweet dairy taste.",
  },
  {
    key: "f3",
    question: "Is it suitable for children and elders?",
    answer:
      "Yes — colostrum is well tolerated across age groups. As with any supplement, we recommend checking with your doctor if you have specific medical conditions.",
  },
  {
    key: "f4",
    question: "How is it different from regular milk powder?",
    answer:
      "Regular milk powder comes from mature milk. Colostrum is collected only in that first short window after calving, when nutrient and antibody density is at its peak — it isn't a substitute for daily milk, it's a concentrated supplement.",
  },
  {
    key: "f5",
    question: "How is quality and purity verified?",
    answer:
      "Every batch is lab-tested for IgG potency, purity and contaminants before packaging, with full batch traceability back to source.",
  },
];

export interface AboutStat {
  key: string;
  label: string;
  value: string;
}

export const ABOUT_STATS: AboutStat[] = [
  { key: "years", label: "Years of Trust", value: "5+" },
  { key: "families", label: "Happy Families", value: "10K+" },
  { key: "batches", label: "Batches Lab-Tested", value: "100%" },
  { key: "farms", label: "Partner Farms", value: "25+" },
];
