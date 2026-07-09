export type TechStack =
  | "React"
  | "Next.js"
  | "Node.js"
  | "MongoDB"
  | "Flutter"
  | "Firebase"
  | "Tailwind"
  | "TypeScript"
  | "Express"
  | "PostgreSQL";

export type ProjectCategory =
  | "MERN"
  | "Next.js"
  | "React"
  | "Flutter"
  | "Node.js"
  | "UI Kits";

export interface Review {
  id: string;
  name: string;
  avatar: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Project {
  slug: string;
  title: string;
  description: string;
  longDescription: string;
  thumbnail: string;
  screenshots: string[];
  category: ProjectCategory;
  techStack: TechStack[];
  pricing: "free" | "paid";
  price?: number;
  rating: number;
  reviewCount: number;
  downloads: number;
  features: string[];
  included: string[];
  demoUrl?: string;
  reviews: Review[];
  featured?: boolean;
}

export interface Service {
  slug: string;
  title: string;
  description: string;
  icon: string;
  startingPrice: number;
  deliverables: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  avatar: string;
  quote: string;
  rating: number;
}

export interface Stat {
  label: string;
  value: number;
  suffix?: string;
}
