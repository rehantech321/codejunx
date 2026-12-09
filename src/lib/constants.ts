export const SITE_NAME = "CodeJunx";
export const SITE_URL = "https://codejunx.com";
export const SITE_DESCRIPTION =
  "Buy Next.js, MERN stack, and Flutter app source code with full documentation and setup guides, or hire our team for custom web and mobile development services.";

export const COLORS = {
  navy: "#252B3B",
  navyLight: "#2E3547",
  navyDark: "#1B202C",
  teal: "#2EE6D6",
  tealDark: "#20B5A8",
  white: "#FFFFFF",
  muted: "#5C6470",
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Services", href: "/services" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
  { label: "Team", href: "/team" },
  { label: "Contact", href: "/contact" },
];

export const FOOTER_LINKS = {
  product: [
    { label: "Projects", href: "/projects" },
    { label: "Services", href: "/services" },
    { label: "Dashboard", href: "/dashboard" },
  ],
  company: [
    { label: "About Us", href: "/about" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
    { label: "Sign In", href: "/login" },
    { label: "Create Account", href: "/signup" },
  ],
  // Rendered in the footer's bottom bar next to the copyright line.
  legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
  ],
};

export const SOCIAL_LINKS = {
  whatsapp: "https://wa.me/923498286616",
  twitter: "https://twitter.com/codejunx",
  github: "https://github.com/codejunx",
  linkedin: "https://linkedin.com/company/codejunx",
  instagram: "https://instagram.com/codejunx",
};

export const CONTACT_EMAIL = "support@codejunx.com";
export const CONTACT_WHATSAPP = "+92 349 8286616";

/**
 * Popular catalog categories surfaced in the footer. Drawn from
 * PROJECT_CATEGORIES (minus "All") so the links always point at real filters.
 */
export const FOOTER_CATEGORIES = [
  { label: "MERN Stack", href: "/projects?category=MERN" },
  { label: "Next.js", href: "/projects?category=Next.js" },
  { label: "React", href: "/projects?category=React" },
  { label: "Flutter", href: "/projects?category=Flutter" },
  { label: "UI Kits", href: "/projects?category=UI+Kits" },
];

export const TECH_STACK_LOGOS = [
  "React",
  "Next.js",
  "Node.js",
  "MongoDB",
  "Flutter",
  "Firebase",
  "Tailwind",
  "TypeScript",
];

export const PROJECT_CATEGORIES = [
  "All",
  "MERN",
  "Next.js",
  "React",
  "Flutter",
  "Node.js",
  "PHP",
  "MySQL",
  "UI Kits",
] as const;

export const REMOTE_TOOLS = ["AnyDesk", "Zoom"] as const;
export const DEPLOY_PLATFORMS = ["Vercel", "Netlify", "Hostinger", "Other"] as const;

export const SETUP_FEES = {
  remote_session: 3,
  deploy_account: 3,
} as const;
