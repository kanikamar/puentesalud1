import type { UIDictionary } from "@/lib/translations";

export type NavKey = keyof Pick<
  UIDictionary["nav"],
  "home" | "healthLibrary" | "medicalDictionary" | "healthcareNavigation" | "research" | "studentResources" | "about"
>;

/** Primary navigation, in display order. Paths are locale-relative. */
export const primaryNav: { key: NavKey; path: string }[] = [
  { key: "home", path: "/" },
  { key: "healthLibrary", path: "/health-library" },
  { key: "medicalDictionary", path: "/medical-dictionary" },
  { key: "healthcareNavigation", path: "/healthcare-navigation" },
  { key: "research", path: "/research" },
  { key: "studentResources", path: "/student-resources" },
  { key: "about", path: "/about" },
];

export const policyPages = ["disclaimer", "privacy", "accessibility"] as const;
export type PolicySlug = (typeof policyPages)[number];
