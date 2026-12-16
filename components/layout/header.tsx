import Link from "next/link";
import { getDictionary, localePath, type Locale } from "@/lib/translations";
import { Wordmark } from "./logo";
import { NavLinks } from "@/components/navigation/nav-links";
import { MobileNav } from "@/components/navigation/mobile-nav";
import { LanguageSwitcher } from "@/components/navigation/language-switcher";
import { SearchForm } from "@/components/search/search-form";

export function Header({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  return (
    <header className="no-print sticky top-0 z-50 border-b border-sage-light bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/85">
      <div className="container-page relative flex h-[4.5rem] items-center gap-4">
        <Link href={localePath(locale)} className="no-underline" aria-label={`${dict.meta.siteName} — ${dict.nav.home}`}>
          <Wordmark tagline={dict.meta.tagline} />
        </Link>
        <div className="ml-auto hidden w-full max-w-sm md:block">
          <SearchForm id="header-search" />
        </div>
        <LanguageSwitcher className="ml-auto md:ml-0" />
        <MobileNav />
      </div>
      <nav aria-label={dict.a11y.mainNav} className="hidden border-t border-sage-light lg:block">
        <div className="container-page flex h-12 items-center">
          <NavLinks />
        </div>
      </nav>
    </header>
  );
}
