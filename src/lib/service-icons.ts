import { Code2, PenTool, Rocket, Smartphone, Wrench, type LucideIcon } from "lucide-react";

export const SERVICE_ICON_MAP: Record<string, LucideIcon> = {
  Code2,
  Smartphone,
  Rocket,
  PenTool,
  Wrench,
};

export const SERVICE_ICON_OPTIONS: { value: string; label: string; Icon: LucideIcon }[] = [
  { value: "Code2", label: "Code / Web", Icon: Code2 },
  { value: "Smartphone", label: "Mobile App", Icon: Smartphone },
  { value: "Rocket", label: "Deployment", Icon: Rocket },
  { value: "PenTool", label: "Design", Icon: PenTool },
  { value: "Wrench", label: "Maintenance", Icon: Wrench },
];

export function getServiceIcon(key: string): LucideIcon {
  return SERVICE_ICON_MAP[key] ?? Code2;
}
