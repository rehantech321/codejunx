import { Code2 } from "lucide-react";
import type { TechStack } from "@/types";

const colors: Record<TechStack, string> = {
  React: "#61DAFB",
  "Next.js": "#FFFFFF",
  "Node.js": "#83CD29",
  MongoDB: "#47A248",
  Flutter: "#27AAE1",
  Firebase: "#FFCA28",
  Tailwind: "#38BDF8",
  TypeScript: "#3178C6",
  Express: "#B0B7C3",
  PostgreSQL: "#63A0CC",
  PHP: "#8892BF",
  MySQL: "#F29111",
};

function IconGlyph({ name, color }: { name: TechStack; color: string }) {
  switch (name) {
    case "React":
      return (
        <svg viewBox="0 0 32 32" className="h-4 w-4" fill="none">
          <circle cx="16" cy="16" r="2.6" fill={color} />
          <g stroke={color} strokeWidth="1.6">
            <ellipse cx="16" cy="16" rx="12" ry="4.8" />
            <ellipse cx="16" cy="16" rx="12" ry="4.8" transform="rotate(60 16 16)" />
            <ellipse cx="16" cy="16" rx="12" ry="4.8" transform="rotate(120 16 16)" />
          </g>
        </svg>
      );
    case "Next.js":
      return (
        <svg viewBox="0 0 32 32" className="h-4 w-4" fill="none">
          <circle cx="16" cy="16" r="14" stroke={color} strokeWidth="1.6" />
          <path d="M11 10.5V22M11 10.5L21.5 22V10.5" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "Node.js":
      return (
        <svg viewBox="0 0 32 32" className="h-4 w-4" fill="none">
          <path
            d="M16 3 L28 9.5 V22.5 L16 29 L4 22.5 V9.5 Z"
            stroke={color}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <text x="16" y="20" textAnchor="middle" fontSize="9" fontWeight="700" fill={color} fontFamily="monospace">
            JS
          </text>
        </svg>
      );
    case "MongoDB":
      return (
        <svg viewBox="0 0 32 32" className="h-4 w-4" fill="none">
          <path
            d="M16 3c4 4.5 7 9.5 7 14.5A7 7 0 0116 25a7 7 0 01-7-7.5C9 12.5 12 7.5 16 3z"
            stroke={color}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <line x1="16" y1="21" x2="16" y2="29" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case "Flutter":
      return (
        <svg viewBox="0 0 32 32" className="h-4 w-4" fill="none">
          <path d="M9 18L20 7h7L16 18H9z" fill={color} opacity="0.85" />
          <path d="M9 18l7 7h7l-7-7H9z" fill={color} />
        </svg>
      );
    case "Firebase":
      return (
        <svg viewBox="0 0 32 32" className="h-4 w-4" fill="none">
          <path d="M9 25l2.5-19 5 9.5L9 25z" fill={color} opacity="0.7" />
          <path d="M9 25l13-16-3.5 8L9 25z" fill={color} opacity="0.9" />
          <path d="M9 25l16.5-4.5-4-14L9 25z" fill={color} />
        </svg>
      );
    case "Tailwind":
      return (
        <svg viewBox="0 0 32 32" className="h-4 w-4" fill="none">
          <path
            d="M9 16c1-4 3.5-6 7-6s5 2 6 4c-1-1-2.2-1.4-3.6-1.1-1 .2-1.7 1-2.4 1.9-1 1.2-2.1 2.6-4.5 2.6-3.5 0-5.5-2-6.5-4v-.4z"
            fill={color}
          />
          <path
            d="M4 22c1-4 3.5-6 7-6s5 2 6 4c-1-1-2.2-1.4-3.6-1.1-1 .2-1.7 1-2.4 1.9-1 1.2-2.1 2.6-4.5 2.6-3.5 0-5.5-2-6.5-4v-.4z"
            fill={color}
            opacity="0.7"
          />
        </svg>
      );
    case "TypeScript":
      return (
        <svg viewBox="0 0 32 32" className="h-4 w-4" fill="none">
          <rect x="4" y="4" width="24" height="24" rx="4" stroke={color} strokeWidth="1.6" />
          <text x="16" y="21" textAnchor="middle" fontSize="11" fontWeight="700" fill={color} fontFamily="monospace">
            TS
          </text>
        </svg>
      );
    case "Express":
      return (
        <svg viewBox="0 0 32 32" className="h-4 w-4" fill="none">
          <text x="16" y="21" textAnchor="middle" fontSize="12" fontWeight="700" fill={color} fontFamily="serif">
            ex
          </text>
        </svg>
      );
    case "PostgreSQL":
      return (
        <svg viewBox="0 0 32 32" className="h-4 w-4" fill="none">
          <circle cx="16" cy="16" r="12" stroke={color} strokeWidth="1.6" />
          <text x="16" y="20" textAnchor="middle" fontSize="9" fontWeight="700" fill={color} fontFamily="monospace">
            Pg
          </text>
        </svg>
      );
    case "PHP":
      return (
        <svg viewBox="0 0 32 32" className="h-4 w-4" fill="none">
          <ellipse cx="16" cy="16" rx="13" ry="8.5" stroke={color} strokeWidth="1.6" />
          <text x="16" y="19.5" textAnchor="middle" fontSize="8" fontWeight="700" fill={color} fontFamily="monospace">
            php
          </text>
        </svg>
      );
    case "MySQL":
      return (
        <svg viewBox="0 0 32 32" className="h-4 w-4" fill="none">
          <ellipse cx="16" cy="8" rx="9" ry="3.5" stroke={color} strokeWidth="1.6" />
          <path d="M7 8v16c0 1.9 4 3.5 9 3.5s9-1.6 9-3.5V8" stroke={color} strokeWidth="1.6" />
          <path d="M7 16c0 1.9 4 3.5 9 3.5s9-1.6 9-3.5" stroke={color} strokeWidth="1.6" />
        </svg>
      );
    default:
      return <Code2 className="h-4 w-4" style={{ color }} />;
  }
}

export function TechIcon({ name }: { name: TechStack }) {
  return <IconGlyph name={name} color={colors[name]} />;
}

export { colors as techColors };
