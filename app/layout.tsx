import type { ReactNode } from "react";

/**
 * The real root layout (with <html lang>) lives in app/[locale]/layout.tsx so
 * the document language matches the page. This pass-through layout exists so
 * Next.js can render app/not-found.tsx for requests outside a locale.
 */
export default function RootLayout({ children }: { children: ReactNode }) {
  return children;
}
