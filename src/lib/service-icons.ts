import {
  Boxes,
  Cloud,
  Code2,
  Database,
  Gauge,
  PenTool,
  Rocket,
  Search,
  ServerCog,
  ShieldCheck,
  ShoppingCart,
  Smartphone,
  Wrench,
  type LucideIcon,
} from "lucide-react";

export const SERVICE_ICON_MAP: Record<string, LucideIcon> = {
  Code2,
  Smartphone,
  Rocket,
  PenTool,
  Wrench,
  Database,
  ServerCog,
  ShoppingCart,
  Cloud,
  Gauge,
  ShieldCheck,
  Search,
  Boxes,
};

export const SERVICE_ICON_OPTIONS: { value: string; label: string; Icon: LucideIcon }[] = [
  { value: "Code2", label: "Code / Web", Icon: Code2 },
  { value: "Smartphone", label: "Mobile App", Icon: Smartphone },
  { value: "Rocket", label: "Deployment", Icon: Rocket },
  { value: "PenTool", label: "Design", Icon: PenTool },
  { value: "Wrench", label: "Maintenance", Icon: Wrench },
  { value: "Database", label: "Database", Icon: Database },
  { value: "ServerCog", label: "Backend / API", Icon: ServerCog },
  { value: "ShoppingCart", label: "E-commerce", Icon: ShoppingCart },
  { value: "Cloud", label: "Cloud / DevOps", Icon: Cloud },
  { value: "Gauge", label: "Performance", Icon: Gauge },
  { value: "ShieldCheck", label: "Security", Icon: ShieldCheck },
  { value: "Search", label: "SEO", Icon: Search },
  { value: "Boxes", label: "Integrations", Icon: Boxes },
];

// Pool used when a service has no icon set (or an unknown one). Picked
// deterministically from the service key so every card in the grid still gets
// its own icon instead of a wall of identical Code2 glyphs.
const FALLBACK_POOL: LucideIcon[] = [Code2, Boxes, ServerCog, Gauge, Cloud, Database];

export function getServiceIcon(key: string, seed?: string): LucideIcon {
  const mapped = SERVICE_ICON_MAP[key];
  if (mapped) return mapped;

  const source = seed ?? key ?? "";
  let hash = 0;
  for (let i = 0; i < source.length; i += 1) {
    hash = (hash * 31 + source.charCodeAt(i)) % 1_000_003;
  }
  return FALLBACK_POOL[hash % FALLBACK_POOL.length];
}
