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
  { label: "Invite & Earn", href: "/invite" },
  { label: "Contact", href: "/contact" },
];

export const FOOTER_LINKS = {
  product: [
    { label: "Projects", href: "/projects" },
    { label: "Services", href: "/services" },
    { label: "Invite & Earn", href: "/invite" },
    { label: "Dashboard", href: "/dashboard" },
  ],
  company: [
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
    { label: "Sign In", href: "/login" },
    { label: "Create Account", href: "/signup" },
  ],
};

export const SOCIAL_LINKS = {
  whatsapp: "https://wa.me/910000000000",
  twitter: "https://twitter.com/codejunx",
  github: "https://github.com/codejunx",
  linkedin: "https://linkedin.com/company/codejunx",
  instagram: "https://instagram.com/codejunx",
};

export const CONTACT_EMAIL = "hello@codejunx.dev";
export const CONTACT_WHATSAPP = "+91 00000 00000";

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
  "UI Kits",
] as const;

export const BUDGET_RANGES = [
  "Under $200",
  "$200 – $500",
  "$500 – $1,000",
  "$1,000 – $2,500",
  "$2,500+",
];

export const REMOTE_TOOLS = ["AnyDesk", "Zoom"] as const;
export const DEPLOY_PLATFORMS = ["Vercel", "Netlify", "Hostinger", "Other"] as const;

export const SETUP_FEES = {
  remote_session: 15,
  deploy_account: 25,
} as const;
