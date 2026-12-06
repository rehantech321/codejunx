import type { Project, Service, Testimonial } from "@/types";

const sampleReviews = (seedNames: [string, string][]): Project["reviews"] =>
  seedNames.map(([name, id], i) => ({
    id: `${id}-${i}`,
    name,
    avatar: `/avatars/${id}.svg`,
    rating: 4 + (i % 2),
    comment:
      i % 2 === 0
        ? "Clean code, well documented, saved me a ton of setup time. Highly recommended for anyone shipping fast."
        : "Exactly what I needed for my client project. Setup guide was clear and the code quality is production-grade.",
    date: "2026-0" + ((i % 6) + 1) + "-14",
  }));

export const projects: Project[] = [
  {
    slug: "aura-landing",
    title: "Aura Landing",
    description: "Animated SaaS landing page built with Next.js and Framer Motion.",
    longDescription:
      "Aura Landing is a fully responsive SaaS marketing page with scroll-triggered animations, a pricing table, testimonials carousel, and a newsletter form. Built with Next.js App Router, TypeScript, and Tailwind CSS for rapid customization.",
    thumbnail: "/projects/aura-landing.svg",
    screenshots: [
      "/projects/aura-landing-1.svg",
      "/projects/aura-landing-2.svg",
      "/projects/aura-landing-3.svg",
    ],
    category: "Next.js",
    techStack: ["Next.js", "TypeScript", "Tailwind"],
    pricing: "free",
    rating: 4.8,
    reviewCount: 132,
    downloads: 4820,
    features: [
      "Scroll-triggered fade/slide animations",
      "Responsive pricing table with monthly/yearly toggle",
      "Testimonials carousel",
      "Newsletter signup with validation",
      "Dark mode ready",
    ],
    included: ["Full source code", "Setup documentation", "Component guide"],
    demoUrl: "https://demo.codejunx.dev/aura-landing",
    reviews: sampleReviews([
      ["Aarav Mehta", "aarav-mehta"],
      ["Sophia Lee", "sophia-lee"],
      ["Kabir Singh", "kabir-singh"],
    ]),
    featured: true,
  },
  {
    slug: "neon-dashboard",
    title: "Neon Dashboard",
    description: "MERN admin dashboard with charts, tables, and auth.",
    longDescription:
      "Neon Dashboard is a full MERN-stack admin panel featuring JWT authentication, role-based access, live charts, data tables with sorting/filtering, and a dark neon UI. Ready to plug into any backend API.",
    thumbnail: "/projects/neon-dashboard.svg",
    screenshots: [
      "/projects/neon-dashboard-1.svg",
      "/projects/neon-dashboard-2.svg",
      "/projects/neon-dashboard-3.svg",
    ],
    category: "MERN",
    techStack: ["React", "Node.js", "MongoDB", "Express"],
    pricing: "paid",
    price: 49,
    rating: 4.9,
    reviewCount: 87,
    downloads: 2140,
    features: [
      "JWT authentication + refresh tokens",
      "Role-based access control",
      "Interactive charts (Recharts)",
      "Sortable, filterable data tables",
      "Dark neon theme with teal accents",
    ],
    included: [
      "Frontend + backend source code",
      "MongoDB schema & seed scripts",
      "Setup & deployment guide",
    ],
    demoUrl: "https://demo.codejunx.dev/neon-dashboard",
    reviews: sampleReviews([
      ["Emma Wilson", "emma-wilson"],
      ["Rohan Das", "rohan-das"],
    ]),
    featured: true,
  },
  {
    slug: "automation-kit",
    title: "Automation Kit",
    description: "Node.js task automation toolkit with queues and cron jobs.",
    longDescription:
      "Automation Kit gives you a production-ready Node.js starter for background jobs — BullMQ queues, cron scheduling, retry logic, and a simple dashboard to monitor job status.",
    thumbnail: "/projects/automation-kit.svg",
    screenshots: [
      "/projects/automation-kit-1.svg",
      "/projects/automation-kit-2.svg",
      "/projects/automation-kit-3.svg",
    ],
    category: "Node.js",
    techStack: ["Node.js", "Express", "MongoDB"],
    pricing: "paid",
    price: 29,
    rating: 4.6,
    reviewCount: 54,
    downloads: 1310,
    features: [
      "BullMQ powered job queues",
      "Cron scheduling module",
      "Automatic retries with backoff",
      "Job monitoring dashboard",
    ],
    included: ["Full source code", "Docker compose setup", "API docs"],
    demoUrl: "https://demo.codejunx.dev/automation-kit",
    reviews: sampleReviews([["Maria Garcia", "maria-garcia"]]),
  },
  {
    slug: "fluttercommerce",
    title: "FlutterCommerce",
    description: "Cross-platform e-commerce app built in Flutter.",
    longDescription:
      "FlutterCommerce is a complete shopping app UI with product listing, cart, checkout flow, and order history screens — built with Flutter and ready to connect to any REST or Firebase backend.",
    thumbnail: "/projects/fluttercommerce.svg",
    screenshots: [
      "/projects/fluttercommerce-1.svg",
      "/projects/fluttercommerce-2.svg",
      "/projects/fluttercommerce-3.svg",
    ],
    category: "Flutter",
    techStack: ["Flutter", "Firebase"],
    pricing: "paid",
    price: 59,
    rating: 4.7,
    reviewCount: 61,
    downloads: 1780,
    features: [
      "Product catalog with search & filters",
      "Cart & checkout flow",
      "Order history & tracking screens",
      "Firebase auth integration",
    ],
    included: ["Flutter source code", "Firebase setup guide", "Figma design file"],
    demoUrl: "https://demo.codejunx.dev/fluttercommerce",
    reviews: sampleReviews([
      ["Arjun Nair", "arjun-nair"],
      ["Liam Chen", "liam-chen"],
    ]),
    featured: true,
  },
  {
    slug: "taskflow-mern",
    title: "TaskFlow MERN",
    description: "Kanban-style task manager with drag & drop.",
    longDescription:
      "TaskFlow is a Trello-style task management app with drag-and-drop boards, team collaboration, due dates, and activity logs — built on the MERN stack.",
    thumbnail: "/projects/taskflow-mern.svg",
    screenshots: [
      "/projects/taskflow-mern-1.svg",
      "/projects/taskflow-mern-2.svg",
      "/projects/taskflow-mern-3.svg",
    ],
    category: "MERN",
    techStack: ["React", "Node.js", "MongoDB", "Express"],
    pricing: "free",
    rating: 4.5,
    reviewCount: 203,
    downloads: 6420,
    features: [
      "Drag-and-drop Kanban boards",
      "Team invites & permissions",
      "Due dates & reminders",
      "Activity log per task",
    ],
    included: ["Full source code", "Setup documentation"],
    demoUrl: "https://demo.codejunx.dev/taskflow-mern",
    reviews: sampleReviews([
      ["Sophia Lee", "sophia-lee"],
      ["Aarav Mehta", "aarav-mehta"],
    ]),
  },
  {
    slug: "devblog-next",
    title: "DevBlog Next",
    description: "MDX-powered blogging platform with Next.js.",
    longDescription:
      "DevBlog Next is a fast, SEO-optimized blogging platform using Next.js App Router and MDX — with syntax highlighting, tags, search, and RSS feed generation baked in.",
    thumbnail: "/projects/devblog-next.svg",
    screenshots: [
      "/projects/devblog-next-1.svg",
      "/projects/devblog-next-2.svg",
      "/projects/devblog-next-3.svg",
    ],
    category: "Next.js",
    techStack: ["Next.js", "TypeScript", "Tailwind"],
    pricing: "paid",
    price: 39,
    rating: 4.8,
    reviewCount: 76,
    downloads: 2010,
    features: [
      "MDX content with syntax highlighting",
      "Full-text search",
      "Tag & category filtering",
      "Auto-generated RSS feed",
    ],
    included: ["Full source code", "Content authoring guide"],
    demoUrl: "https://demo.codejunx.dev/devblog-next",
    reviews: sampleReviews([["Kabir Singh", "kabir-singh"]]),
  },
  {
    slug: "chatly-realtime",
    title: "Chatly Realtime",
    description: "Realtime chat app with Socket.io and MERN stack.",
    longDescription:
      "Chatly is a realtime messaging app with 1:1 and group chats, typing indicators, read receipts, and file sharing — powered by Socket.io on a MERN foundation.",
    thumbnail: "/projects/chatly-realtime.svg",
    screenshots: [
      "/projects/chatly-realtime-1.svg",
      "/projects/chatly-realtime-2.svg",
      "/projects/chatly-realtime-3.svg",
    ],
    category: "MERN",
    techStack: ["React", "Node.js", "MongoDB", "Express"],
    pricing: "paid",
    price: 45,
    rating: 4.9,
    reviewCount: 118,
    downloads: 3050,
    features: [
      "1:1 and group chat rooms",
      "Typing indicators & read receipts",
      "File & image sharing",
      "Online presence status",
    ],
    included: ["Frontend + backend source", "Socket.io setup guide", "Deployment guide"],
    demoUrl: "https://demo.codejunx.dev/chatly-realtime",
    reviews: sampleReviews([
      ["Emma Wilson", "emma-wilson"],
      ["Maria Garcia", "maria-garcia"],
    ]),
    featured: true,
  },
  {
    slug: "portfolio-ui-kit",
    title: "Portfolio UI Kit",
    description: "React component kit for developer portfolios.",
    longDescription:
      "A polished set of React components — hero sections, project grids, timeline, and contact forms — to help you ship a personal portfolio site in an afternoon.",
    thumbnail: "/projects/portfolio-ui-kit.svg",
    screenshots: [
      "/projects/portfolio-ui-kit-1.svg",
      "/projects/portfolio-ui-kit-2.svg",
      "/projects/portfolio-ui-kit-3.svg",
    ],
    category: "UI Kits",
    techStack: ["React", "Tailwind", "TypeScript"],
    pricing: "free",
    rating: 4.6,
    reviewCount: 164,
    downloads: 5230,
    features: [
      "15+ reusable components",
      "Hero, project grid, timeline sections",
      "Fully responsive & accessible",
      "Storybook documentation",
    ],
    included: ["Component source code", "Storybook file", "Usage docs"],
    demoUrl: "https://demo.codejunx.dev/portfolio-ui-kit",
    reviews: sampleReviews([["Rohan Das", "rohan-das"]]),
  },
  {
    slug: "fitness-tracker-flutter",
    title: "Fitness Tracker",
    description: "Flutter fitness & workout tracking app.",
    longDescription:
      "A beautifully designed Flutter fitness app with workout plans, progress charts, and reminders — local-first with optional cloud sync.",
    thumbnail: "/projects/fitness-tracker-flutter.svg",
    screenshots: [
      "/projects/fitness-tracker-flutter-1.svg",
      "/projects/fitness-tracker-flutter-2.svg",
      "/projects/fitness-tracker-flutter-3.svg",
    ],
    category: "Flutter",
    techStack: ["Flutter", "Firebase"],
    pricing: "free",
    rating: 4.4,
    reviewCount: 92,
    downloads: 2870,
    features: [
      "Custom workout plan builder",
      "Progress charts & streaks",
      "Local notifications & reminders",
      "Optional Firebase cloud sync",
    ],
    included: ["Flutter source code", "Setup guide"],
    demoUrl: "https://demo.codejunx.dev/fitness-tracker-flutter",
    reviews: sampleReviews([["Liam Chen", "liam-chen"]]),
  },
  {
    slug: "inventory-api",
    title: "Inventory API",
    description: "REST API for inventory & order management.",
    longDescription:
      "A production-ready Express + MongoDB REST API for inventory and order management, with role-based auth, pagination, rate limiting, and OpenAPI docs.",
    thumbnail: "/projects/inventory-api.svg",
    screenshots: [
      "/projects/inventory-api-1.svg",
      "/projects/inventory-api-2.svg",
      "/projects/inventory-api-3.svg",
    ],
    category: "Node.js",
    techStack: ["Node.js", "Express", "MongoDB"],
    pricing: "paid",
    price: 25,
    rating: 4.7,
    reviewCount: 41,
    downloads: 980,
    features: [
      "Role-based JWT auth",
      "Pagination, filtering & sorting",
      "Rate limiting & request validation",
      "OpenAPI/Swagger docs",
    ],
    included: ["Full source code", "Postman collection", "OpenAPI spec"],
    demoUrl: "https://demo.codejunx.dev/inventory-api",
    reviews: sampleReviews([["Arjun Nair", "arjun-nair"]]),
  },
];

/**
 * The canonical service catalogue.
 *
 * Services are admin-managed in Firestore (collection `services`); this array
 * is the seed/source of truth for them. After editing it, push the changes
 * live with:
 *
 *   ADMIN_EMAIL=you@example.com ADMIN_PASSWORD=... npm run seed:services
 *
 * `slug` is the Firestore document id — keep existing slugs stable so live
 * entries are updated in place rather than duplicated.
 */
export const services: Service[] = [
  {
    slug: "custom-web-app-development",
    title: "Custom Web App Development",
    description:
      "Full-stack web applications built with Next.js or the MERN stack — from dashboards and portals to complete SaaS products.",
    icon: "Code2",
    deliverables: [
      "Responsive UI across all devices",
      "Database design and admin panel",
      "SEO-optimized, production-ready build",
      "Deployment and full source handover",
    ],
  },
  {
    slug: "mobile-app-development",
    title: "Mobile App Development",
    description:
      "Cross-platform iOS and Android apps from a single Flutter or React Native codebase, with polished UI and native performance.",
    icon: "Smartphone",
    deliverables: [
      "One codebase for iOS and Android",
      "Backend and API integration",
      "Push notifications setup",
      "App store submission support",
    ],
  },
  {
    slug: "api-development-integration",
    title: "API Development & Integration",
    description:
      "REST APIs built from scratch, plus integration of payments, auth, maps, messaging and any third-party service your product depends on.",
    icon: "ServerCog",
    deliverables: [
      "REST API design and implementation",
      "Authentication and role-based access",
      "Third-party and payment integrations",
      "API documentation",
    ],
  },
  {
    // Existing Firestore document — keep this slug so the live entry is
    // updated in place instead of a duplicate being created alongside it.
    slug: "website-deploy-on-vercel",
    title: "Website Deployment",
    description:
      "Get your project live on Vercel, Netlify or Hostinger with your own domain, SSL, environment variables and CI/CD configured.",
    icon: "Rocket",
    deliverables: [
      "Domain and DNS configuration",
      "SSL and environment setup",
      "CI/CD pipeline from your repository",
      "Post-launch checks",
    ],
  },
  {
    slug: "maintenance-support",
    title: "Maintenance & Support",
    description:
      "Ongoing care for a live product — bug fixes, dependency and security updates, performance tuning and small feature work.",
    icon: "Wrench",
    deliverables: [
      "Bug triage and fixes",
      "Dependency and security updates",
      "Performance profiling and tuning",
      "Priority support channel",
    ],
  },
];

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "Aarav Mehta",
    role: "Full-stack Developer",
    avatar: "/avatars/aarav-mehta.svg",
    quote:
      "CodeJunx saved me weeks of boilerplate work. The MERN dashboard I bought was production-ready out of the box.",
    rating: 5,
  },
  {
    id: "t3",
    name: "Kabir Singh",
    role: "Freelance Developer",
    avatar: "/avatars/kabir-singh.svg",
    quote:
      "The code quality is way above what I expected for the price. Clean, documented, and easy to customize.",
    rating: 4,
  },
  {
    id: "t4",
    name: "Emma Wilson",
    role: "Startup Founder",
    avatar: "/avatars/emma-wilson.svg",
    quote:
      "We hired the CodeJunx team for deployment and they had our app live on Vercel with CI/CD in under a day.",
    rating: 5,
  },
  {
    id: "t5",
    name: "Rohan Das",
    role: "Flutter Developer",
    avatar: "/avatars/rohan-das.svg",
    quote:
      "FlutterCommerce gave me the exact starting point I needed for a client project. Saved me at least 20 hours.",
    rating: 5,
  },
];

// Site statistics live in `@/lib/site-stats` — the single source of truth for
// every headline number, so the hero strip and the stats band can never
// disagree. Do not re-add a `stats` array here.

export const faqs = [
  {
    question: "Are the free projects really free forever?",
    answer:
      "Yes. Projects marked FREE have no hidden costs, subscriptions, or watermarks. You get the full source code to use in personal or commercial projects.",
  },
  {
    question: "What do I get with a paid project?",
    answer:
      "Full source code, setup documentation, a step-by-step guide, and lifetime access to future minor updates for that project.",
  },
  {
    question: "Can I request a custom feature or service?",
    answer:
      "Absolutely — head to the Services page and submit a quote request with your project details and budget, and our team will get back to you within 24 hours.",
  },
  {
    question: "What tech stacks do you support?",
    answer:
      "Our catalog focuses on MERN (MongoDB, Express, React, Node.js), Next.js, Flutter, and general React/UI kits — with more stacks added regularly.",
  },
];
