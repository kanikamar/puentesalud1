import {
  Activity,
  ArrowRightLeft,
  Baby,
  Brain,
  ClipboardList,
  HeartPulse,
  Languages,
  Leaf,
  MapPin,
  MessageCircleQuestion,
  Microscope,
  Pill,
  Shield,
  ShieldCheck,
  Stethoscope,
  Droplet,
  Apple,
  type LucideIcon,
} from "lucide-react";

/** Icons referenced by key from content files (content stays framework-agnostic). */
const icons: Record<string, LucideIcon> = {
  "clipboard-list": ClipboardList,
  shield: Shield,
  "shield-check": ShieldCheck,
  languages: Languages,
  "arrow-right-left": ArrowRightLeft,
  pill: Pill,
  "message-circle-question": MessageCircleQuestion,
  "map-pin": MapPin,
  // article categories
  cardiovascular: HeartPulse,
  "diabetes-metabolic": Droplet,
  nutrition: Apple,
  "mental-health": Brain,
  "infectious-diseases": Microscope,
  "reproductive-health": Baby,
  "preventive-medicine": ShieldCheck,
  "neurological-health": Activity,
  "general-medicine": Stethoscope,
  default: Leaf,
};

export function ContentIcon({ name, className }: { name: string; className?: string }) {
  const Icon = icons[name] ?? icons.default;
  return <Icon aria-hidden="true" className={className} />;
}
