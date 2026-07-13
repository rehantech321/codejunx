// Historical source data only — blog posts now live in Firestore and are
// managed from the admin panel. This file is kept solely so
// scripts/migrate-blog-posts.ts has the original content to migrate; the
// live app no longer imports it.
export type ContentBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "list"; items: string[] };

export interface BlogPost {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  excerpt: string;
  category: string;
  targetKeyword: string;
  publishedAt: string;
  readTime: string;
  content: ContentBlock[];
  relatedProjectCategory?: string;
  relatedServiceSlugs?: string[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "how-to-choose-nextjs-source-code-template",
    title: "How to Choose the Right Next.js Source Code Template for Your Startup",
    metaTitle: "How to Choose a Next.js Source Code Template (2026 Guide)",
    metaDescription:
      "A practical guide to evaluating Next.js source code templates before you buy — architecture, licensing, code quality, and what to check first.",
    excerpt:
      "Buying Next.js source code can save weeks of work — if you pick the right one. Here's what to check before you buy.",
    category: "Next.js",
    targetKeyword: "next js project source code",
    publishedAt: "2026-06-02",
    readTime: "6 min read",
    content: [
      {
        type: "p",
        text: "Buying ready-made Next.js source code is one of the fastest ways to launch a product — but only if the codebase is actually built the way modern Next.js apps should be. A messy template can cost you more time than writing from scratch. Here's how to evaluate one before you buy.",
      },
      { type: "h2", text: "1. Check that it actually uses the App Router" },
      {
        type: "p",
        text: "A lot of \"Next.js\" templates still ship the older Pages Router with client-side data fetching bolted on. If you want fast page loads, clean SEO, and modern data-fetching patterns, look for App Router projects with real Server Components and metadata handled via the Metadata API, not next/head hacks.",
      },
      { type: "h2", text: "2. Look for TypeScript, not just JavaScript" },
      {
        type: "p",
        text: "TypeScript catches integration bugs before they hit production — especially important when you're extending someone else's codebase. A typed data layer (your API responses, your database models) is worth more than a slightly lower price tag.",
      },
      { type: "h2", text: "3. Read what's actually included" },
      {
        type: "list",
        items: [
          "Full source code with no obfuscation",
          "Setup documentation — not just a README with \"npm install\"",
          "A clear list of environment variables and third-party services required",
          "Whether styling uses a maintained system (Tailwind CSS) vs. one-off custom CSS",
        ],
      },
      { type: "h2", text: "4. Confirm the licensing terms" },
      {
        type: "p",
        text: "Can you use it in a commercial project? Can you resell it as-is? Reputable marketplaces state this clearly on the product page — if it isn't stated, ask before you buy.",
      },
      { type: "h2", text: "5. Test the demo on mobile" },
      {
        type: "p",
        text: "Screenshots can hide a lot. Open the live demo on your phone before buying — check load speed, layout shifts, and whether forms are actually usable on a small screen.",
      },
      {
        type: "p",
        text: "Every Next.js project on CodeJunx ships with the App Router, TypeScript, and a documented setup guide, so you can skip most of this checklist entirely — but it's still worth knowing what to look for anywhere you buy from.",
      },
    ],
    relatedProjectCategory: "Next.js",
    relatedServiceSlugs: ["website-development", "website-deployment"],
  },
  {
    slug: "mern-stack-vs-nextjs-which-to-buy",
    title: "MERN Stack vs Next.js: Which Should You Buy for Your Next Project?",
    metaTitle: "MERN Stack vs Next.js: Which Source Code Should You Buy?",
    metaDescription:
      "MERN stack or Next.js source code — which fits your project? A breakdown of when each stack makes sense, with real examples.",
    excerpt:
      "Both are popular for a reason. Here's how to decide which stack fits your project before you buy source code.",
    category: "MERN",
    targetKeyword: "mern stack project with source code",
    publishedAt: "2026-06-10",
    readTime: "7 min read",
    content: [
      {
        type: "p",
        text: "\"Should I buy a MERN stack project or a Next.js one?\" is one of the most common questions we get. The honest answer: it depends on what you're building. Here's how to think about it.",
      },
      { type: "h2", text: "What MERN stack source code is best for" },
      {
        type: "p",
        text: "MERN (MongoDB, Express, React, Node.js) gives you a fully separate frontend and backend — two codebases, one API contract between them. That's the right shape for admin dashboards, SaaS products with a public API, real-time apps (chat, dashboards with sockets), and anything you eventually want to expose to a mobile app too.",
      },
      { type: "h2", text: "What Next.js source code is best for" },
      {
        type: "p",
        text: "Next.js merges frontend and backend into one project, with Server Components and Route Handlers doing the work an Express server used to do. That's the better fit for marketing sites, e-commerce storefronts, content-heavy sites, and anything where SEO and fast first-load matter — since pages can be server-rendered or statically generated by default.",
      },
      { type: "h2", text: "Side-by-side" },
      {
        type: "list",
        items: [
          "Need a separate API for a future mobile app? → MERN stack",
          "Need strong SEO and fast public pages? → Next.js",
          "Building a real-time dashboard or chat app? → MERN stack (Socket.io pairs naturally with Express)",
          "Building a marketing site, blog, or storefront? → Next.js",
          "Want one deploy target instead of two? → Next.js",
        ],
      },
      { type: "h2", text: "You can also do both" },
      {
        type: "p",
        text: "Plenty of real products use Next.js for the public-facing site and a separate MERN-style API for internal tooling or a mobile backend. If you're not sure yet, buying a well-documented example of each stack is often cheaper than guessing wrong and rebuilding six months in.",
      },
    ],
    relatedProjectCategory: "MERN",
    relatedServiceSlugs: ["website-development"],
  },
  {
    slug: "flutter-vs-react-native-source-code",
    title: "Flutter App Source Code vs React Native: What to Buy in 2026",
    metaTitle: "Flutter vs React Native Source Code: Which to Buy?",
    metaDescription:
      "Comparing Flutter app source code and React Native for your next mobile project — performance, code reuse, and what buyers should check first.",
    excerpt: "Both compile to native mobile apps. Here's how Flutter and React Native source code actually differ for buyers.",
    category: "Flutter",
    targetKeyword: "flutter app source code",
    publishedAt: "2026-06-18",
    readTime: "5 min read",
    content: [
      {
        type: "p",
        text: "If you're buying mobile app source code instead of building from scratch, the stack matters less than the code quality — but the stack does change what you can do with it later. Here's the practical difference.",
      },
      { type: "h2", text: "Flutter: one codebase, consistent UI everywhere" },
      {
        type: "p",
        text: "Flutter renders its own UI rather than using native platform widgets, so a Flutter app looks and behaves identically on iOS and Android out of the box. That consistency is valuable if your brand design is pixel-specific, and Dart's tooling (hot reload, strong typing) makes customizing bought source code fast.",
      },
      { type: "h2", text: "React Native: closer to native, easier for web teams" },
      {
        type: "p",
        text: "If your team already knows React, React Native source code will be easier to extend — the component model and much of your logic can carry over. It leans on native platform components more directly, which some teams prefer for platform-specific look and feel.",
      },
      { type: "h2", text: "What to check before buying either" },
      {
        type: "list",
        items: [
          "Does the demo APK/build actually run on a real device, not just an emulator?",
          "Is state management documented (Provider/Riverpod for Flutter, Redux/Zustand for React Native)?",
          "Are backend integration points (Firebase, REST API) clearly separated so you can swap them?",
          "Is there a setup guide for both iOS and Android builds, including signing?",
        ],
      },
      {
        type: "p",
        text: "Our Flutter source code projects include Firebase-ready auth and a documented setup guide for both platforms, so you're not stuck reverse-engineering someone else's build config.",
      },
    ],
    relatedProjectCategory: "Flutter",
    relatedServiceSlugs: ["flutter-app-development"],
  },
];

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}
