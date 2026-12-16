"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { primaryNav } from "@/lib/navigation";
import { localePath } from "@/lib/translations";
import { useI18n } from "@/components/shared/i18n-provider";
import { cn } from "@/lib/utils/cn";

export function isActivePath(pathname: string, href: string, isHome: boolean): boolean {
  return isHome ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);
}

/** Desktop primary navigation with the current section marked for assistive tech. */
export function NavLinks() {
  const { locale, dict } = useI18n();
  const pathname = usePathname() ?? "";
  return (
    <ul className="flex items-center gap-1">
      {primaryNav.map((item) => {
        const href = localePath(locale, item.path);
        const active = isActivePath(pathname, href, item.path === "/");
        return (
          <li key={item.key}>
            <Link
              href={href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "block rounded-full px-3 py-2 text-[0.95rem] font-semibold whitespace-nowrap no-underline transition-colors",
                active ? "bg-teal-50 text-teal" : "text-charcoal hover:bg-sage-50 hover:text-teal",
              )}
            >
              {dict.nav[item.key]}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
