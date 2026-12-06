import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Page + section surfaces, darkest to lightest.
        navy: {
          DEFAULT: "#0B1120", // page background
          light: "#111A2E", // section surface
          dark: "#070D18", // footer / inset wells
        },
        // Card background (paired with a white/8 border).
        surface: {
          DEFAULT: "#16213A",
          light: "#1E2C4A",
        },
        // Primary accent — headline highlight + primary buttons.
        teal: {
          DEFAULT: "#2EE6D6",
          dark: "#20B5A8", // hover
          light: "#6FF0E4", // gradient end
        },
        // Secondary accent — prices, premium badges and star ratings ONLY.
        gold: {
          DEFAULT: "#FFB224",
          light: "#FFC85C",
          dark: "#D98F11",
        },
        // Body copy. `muted-light` is the minimum-contrast body tone on navy.
        muted: {
          DEFAULT: "#8B95A5",
          light: "#A7B0BE",
        },
        // Headings.
        heading: "#F8FAFC",
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      backgroundImage: {
        "grid-glow":
          "radial-gradient(circle at 50% 0%, rgba(46,230,214,0.12) 0%, rgba(11,17,32,0) 60%)",
        "teal-gradient": "linear-gradient(135deg, #2EE6D6 0%, #20B5A8 100%)",
      },
      boxShadow: {
        "teal-glow": "0 0 25px rgba(46,230,214,0.25)",
        "teal-glow-lg": "0 0 45px rgba(46,230,214,0.35)",
        "card-hover": "0 18px 40px -18px rgba(0,0,0,0.65), 0 0 0 1px rgba(46,230,214,0.35)",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        "fade-in": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0px)" },
        },
        "pulse-glow": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.6" },
        },
      },
      animation: {
        marquee: "marquee 28s linear infinite",
        float: "float 6s ease-in-out infinite",
        "fade-in": "fade-in 0.6s ease-out forwards",
        "pulse-glow": "pulse-glow 2.5s ease-in-out infinite",
      },
      borderRadius: {
        "2xl": "1rem",
        "3xl": "1.5rem",
      },
      typography: {
        invert: {
          css: {
            "--tw-prose-body": "#A7B0BE",
            "--tw-prose-headings": "#F8FAFC",
            "--tw-prose-links": "#2EE6D6",
            "--tw-prose-bold": "#F8FAFC",
            "--tw-prose-bullets": "#2EE6D6",
            "--tw-prose-quotes": "#F8FAFC",
            "--tw-prose-quote-borders": "#2EE6D6",
            "--tw-prose-code": "#2EE6D6",
            "--tw-prose-pre-bg": "#070D18",
            "--tw-prose-hr": "rgba(255,255,255,0.1)",
            "--tw-prose-th-borders": "rgba(255,255,255,0.1)",
            "--tw-prose-td-borders": "rgba(255,255,255,0.05)",
            a: { textDecoration: "none", fontWeight: "600" },
            "a:hover": { textDecoration: "underline" },
          },
        },
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};
export default config;
