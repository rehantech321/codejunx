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
        navy: {
          DEFAULT: "#252B3B",
          light: "#2E3547",
          dark: "#1B202C",
        },
        surface: {
          DEFAULT: "#2E3547",
          light: "#3A4258",
        },
        teal: {
          DEFAULT: "#2EE6D6",
          dark: "#20B5A8",
          light: "#6FF0E4",
        },
        muted: {
          DEFAULT: "#5C6470",
          light: "#8B93A0",
        },
      },
      fontFamily: {
        display: ["var(--font-space-grotesk)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
      },
      backgroundImage: {
        "grid-glow":
          "radial-gradient(circle at 50% 0%, rgba(46,230,214,0.12) 0%, rgba(37,43,59,0) 60%)",
        "teal-gradient": "linear-gradient(135deg, #2EE6D6 0%, #20B5A8 100%)",
      },
      boxShadow: {
        "teal-glow": "0 0 25px rgba(46,230,214,0.25)",
        "teal-glow-lg": "0 0 45px rgba(46,230,214,0.35)",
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
            "--tw-prose-body": "#8B93A0",
            "--tw-prose-headings": "#FFFFFF",
            "--tw-prose-links": "#2EE6D6",
            "--tw-prose-bold": "#FFFFFF",
            "--tw-prose-bullets": "#2EE6D6",
            "--tw-prose-quotes": "#FFFFFF",
            "--tw-prose-quote-borders": "#2EE6D6",
            "--tw-prose-code": "#2EE6D6",
            "--tw-prose-pre-bg": "#1B202C",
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
