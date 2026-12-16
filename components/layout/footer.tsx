import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import { getDictionary, localePath, type Locale } from "@/lib/translations";
import { primaryNav, policyPages } from "@/lib/navigation";
import { LogoMark } from "./logo";

export function Footer({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const year = new Date().getUTCFullYear();
  return (
    <footer className="no-print mt-20 bg-charcoal text-cream">
      <div className="container-page grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2.5">
            <LogoMark className="h-10 w-10" />
            <span className="font-serif text-2xl font-semibold">Puente Salud</span>
          </div>
          <p className="mt-4 max-w-xs text-[0.98rem] text-sage-light">{dict.footer.about}</p>
        </div>

        <nav aria-label={dict.a11y.footerNav}>
          <h2 className="font-sans text-sm font-bold tracking-wider text-sage uppercase">{dict.footer.explore}</h2>
          <ul className="mt-4 space-y-2">
            {primaryNav.slice(1).map((item) => (
              <li key={item.key}>
                <Link href={localePath(locale, item.path)} className="text-cream hover:text-white hover:underline">
                  {dict.nav[item.key]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-sans text-sm font-bold tracking-wider text-sage uppercase">{dict.footer.policies}</h2>
          <ul className="mt-4 space-y-2">
            {policyPages.map((p) => (
              <li key={p}>
                <Link href={localePath(locale, `/policies/${p}`)} className="text-cream hover:text-white hover:underline">
                  {dict.policies[p]}
                </Link>
              </li>
            ))}
            <li>
              <Link href={localePath(locale, "/sources")} className="text-cream hover:text-white hover:underline">
                {dict.nav.sources}
              </Link>
            </li>
            <li>
              <Link href={localePath(locale, "/about")} className="text-cream hover:text-white hover:underline">
                {dict.nav.about}
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="font-sans text-sm font-bold tracking-wider text-sage uppercase">{dict.footer.contact}</h2>
          <ul className="mt-4 space-y-2 text-sage-light">
            <li className="flex items-center gap-2">
              <Mail aria-hidden="true" className="h-4 w-4" /> {dict.footer.contactPlaceholder}
            </li>
          </ul>
          <h2 className="mt-6 font-sans text-sm font-bold tracking-wider text-sage uppercase">{dict.footer.social}</h2>
          <p className="mt-2 text-sage-light">{dict.footer.socialPlaceholder}</p>
          <p className="mt-6 flex gap-2 rounded-lg bg-white/5 p-3 text-sm text-cream">
            <Phone aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
            {dict.footer.emergency}
          </p>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-2 py-6 text-sm text-sage-light sm:flex-row sm:justify-between">
          <p>
            © {year} {dict.footer.rights}
          </p>
          <p>{dict.disclaimer.title}</p>
        </div>
      </div>
    </footer>
  );
}
