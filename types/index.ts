import type { IconName } from "@/components/ui/Icons";

export interface NavLink {
  label: string;
  href: string;
}

export interface Feature {
  icon: IconName;
  title: string;
  description: string;
  /** Tailwind col-span classes for the bento grid. */
  span?: string;
}

export interface Step {
  title: string;
  description: string;
  detail: string;
}

export interface Sdk {
  name: string;
  language: string;
  install: string;
  status: "stable" | "beta";
}

export interface SecurityItem {
  icon: IconName;
  title: string;
  description: string;
}

export interface PricingTier {
  name: string;
  price: string;
  unit: string;
  description: string;
  features: string[];
  cta: string;
  highlighted?: boolean;
}

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  company: string;
}

export interface Faq {
  question: string;
  answer: string;
}

export interface CodeSample {
  label: string;
  language: string;
  code: string;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: IconName;
}
