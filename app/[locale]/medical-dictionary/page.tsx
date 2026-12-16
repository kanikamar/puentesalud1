import { Languages } from "lucide-react";
import { getDictionary } from "@/lib/translations";
import { resolveLocale } from "@/lib/utils/params";
import { pageMetadata } from "@/lib/utils/metadata";
import { getTerms } from "@/lib/data";
import { PageHeader } from "@/components/shared/page-header";
import { DictionaryBrowser } from "@/components/dictionary/dictionary-browser";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const locale = await resolveLocale(params);
  const dict = getDictionary(locale);
  return pageMetadata(locale, "/medical-dictionary", dict.dictionary.title, dict.dictionary.intro);
}

export default async function MedicalDictionaryPage({ params }: Props) {
  const locale = await resolveLocale(params);
  const dict = getDictionary(locale);
  const terms = await getTerms();
  return (
    <>
      <PageHeader eyebrow={dict.nav.medicalDictionary} title={dict.dictionary.title} intro={dict.dictionary.intro}>
        <p className="mt-6 flex max-w-3xl gap-3 rounded-xl bg-sage-50 p-4 text-[0.98rem]">
          <Languages aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-teal" />
          {dict.dictionary.translationNote}
        </p>
      </PageHeader>
      <div className="container-page py-10">
        <DictionaryBrowser terms={terms} />
      </div>
    </>
  );
}
