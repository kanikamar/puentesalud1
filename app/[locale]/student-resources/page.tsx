import { BadgeCheck, Send } from "lucide-react";
import { getDictionary } from "@/lib/translations";
import { resolveLocale } from "@/lib/utils/params";
import { pageMetadata } from "@/lib/utils/metadata";
import { getStudentResources } from "@/lib/data";
import { PageHeader } from "@/components/shared/page-header";
import { ResourceBrowser } from "@/components/resources/resource-browser";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const locale = await resolveLocale(params);
  const dict = getDictionary(locale);
  return pageMetadata(locale, "/student-resources", dict.students.title, dict.students.intro);
}

export default async function StudentResourcesPage({ params }: Props) {
  const locale = await resolveLocale(params);
  const dict = getDictionary(locale);
  const resources = await getStudentResources();
  return (
    <>
      <PageHeader eyebrow={dict.nav.studentResources} title={dict.students.title} intro={dict.students.intro}>
        <p className="mt-6 flex max-w-3xl gap-3 rounded-xl bg-sage-50 p-4 text-[0.98rem]">
          <BadgeCheck aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-teal" />
          {dict.students.verifiedExplainer}
        </p>
      </PageHeader>
      <div className="container-page py-10">
        <ResourceBrowser resources={resources} />
        <aside className="mt-12 flex gap-4 rounded-[var(--radius-card)] border-2 border-sage bg-white p-6">
          <Send aria-hidden="true" className="h-7 w-7 shrink-0 text-teal" />
          <div>
            <h2 className="text-2xl">{dict.students.suggestTitle}</h2>
            <p className="mt-2">{dict.students.suggestBody}</p>
          </div>
        </aside>
      </div>
    </>
  );
}
