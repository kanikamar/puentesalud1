"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { primaryNav } from "@/lib/navigation";
import { localePath } from "@/lib/translations";
import { useI18n } from "@/components/shared/i18n-provider";
import { cn } from "@/lib/utils/cn";
import { isActivePath } from "./nav-links";
import { SearchForm } from "@/components/search/search-form";

/** Mobile/tablet menu: a disclosure panel that closes on Escape and on navigation. */
export function MobileNav() {
  const { locale, dict } = useI18n();
  const pathname = usePathname() ?? "";
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((o) => !o)}
        className="flex h-11 w-11 items-center justify-center rounded-full text-charcoal hover:bg-sage-50"
      >
        {open ? <X aria-hidden="true" className="h-6 w-6" /> : <Menu aria-hidden="true" className="h-6 w-6" />}
        <span className="sr-only">{open ? dict.a11y.closeMenu : dict.a11y.openMenu}</span>
      </button>
      <div
        id="mobile-menu"
        hidden={!open}
        className="absolute inset-x-0 top-full z-40 max-h-[calc(100vh-4.5rem)] overflow-y-auto border-b border-sage-light bg-white shadow-lg"
      >
        <div className="container-page space-y-4 py-4">
          <SearchForm id="mobile-search" />
          <nav aria-label={dict.a11y.mainNav}>
            <ul className="space-y-1">
              {primaryNav.map((item) => {
                const href = localePath(locale, item.path);
                const active = isActivePath(pathname, href, item.path === "/");
                return (
                  <li key={item.key}>
                    <Link
                      href={href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "block rounded-xl px-4 py-3 text-lg font-semibold no-underline",
                        active ? "bg-teal-50 text-teal" : "text-charcoal hover:bg-sage-50",
                      )}
                    >
                      {dict.nav[item.key]}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      </div>
    </div>
  );
}
