import { CircleAlert, Target } from "lucide-react";
import { getDictionary } from "@/lib/translations";
import { resolveLocale } from "@/lib/utils/params";
import { pageMetadata } from "@/lib/utils/metadata";
import { PageHeader } from "@/components/shared/page-header";
import { ExternalLink } from "@/components/shared/external-link";
import { R } from "@/content/references";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const locale = await resolveLocale(params);
  const dict = getDictionary(locale);
  return pageMetadata(locale, "/about", dict.about.title, dict.about.intro);
}

export default async function AboutPage({ params }: Props) {
  const locale = await resolveLocale(params);
  const dict = getDictionary(locale);
  const a = dict.about;
  return (
    <>
      <PageHeader eyebrow={dict.nav.about} title={a.title} intro={a.intro} />
      <div className="container-page space-y-16 py-12">
        <section aria-labelledby="mission" className="grid gap-8 lg:grid-cols-2">
          <div className="rounded-[var(--radius-card)] bg-teal p-8 text-white">
            <Target aria-hidden="true" className="h-8 w-8 text-sage" />
            <h2 id="mission" className="mt-4 text-3xl text-white">
              {a.missionTitle}
            </h2>
            <p className="mt-4 text-lg text-white">{a.missionBody}</p>
          </div>
          <div>
            <h2 className="text-3xl">{a.whyTitle}</h2>
            {a.whyBody.map((p) => (
              <p key={p} className="mt-4">
                {p}
              </p>
            ))}
            <p className="mt-4 text-sm text-muted-ink">
              <ExternalLink href={R.hp2030HealthLiteracy.url} newTabLabel={dict.a11y.opensInNewTab}>
                {R.hp2030HealthLiteracy.title}
              </ExternalLink>{" "}
              ·{" "}
              <ExternalLink href={R.hhsLEP.url} newTabLabel={dict.a11y.opensInNewTab}>
                {R.hhsLEP.organization}: {R.hhsLEP.title}
              </ExternalLink>
            </p>
          </div>
        </section>

        <section aria-labelledby="principles">
          <h2 id="principles" className="text-3xl">
            {a.principlesTitle}
          </h2>
          <ul className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {a.principles.map((p) => (
              <li key={p.title} className="card p-6">
                <h3 className="text-xl">{p.title}</h3>
                <p className="mt-2 text-muted-ink">{p.body}</p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="governance">
          <h2 id="governance" className="text-3xl">
            {a.governanceTitle}
          </h2>
          <p className="mt-2 max-w-3xl text-lg text-muted-ink">{a.governanceIntro}</p>
          <ol className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {a.governanceSteps.map((s) => (
              <li key={s.title} className="rounded-[var(--radius-card)] border-l-4 border-teal bg-white p-6">
                <h3 className="text-xl">{s.title}</h3>
                <p className="mt-2">{s.body}</p>
              </li>
            ))}
          </ol>
          <div className="mt-6 flex gap-3 rounded-xl bg-warn-50 p-5 text-warn">
            <CircleAlert aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0" />
            <div>
              <h3 className="font-sans text-lg font-bold text-warn">{a.statusTitle}</h3>
              <p className="mt-1">{a.statusBody}</p>
            </div>
          </div>
        </section>

        <section aria-labelledby="roadmap">
          <h2 id="roadmap" className="text-3xl">
            {a.roadmapTitle}
          </h2>
          <ol className="mt-6 grid gap-5 md:grid-cols-3">
            {a.roadmap.map((r) => (
              <li key={r.title} className="card p-6">
                <h3 className="text-xl">{r.title}</h3>
                <p className="mt-2 text-muted-ink">{r.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="contact" className="card p-6">
          <h2 id="contact" className="text-2xl">
            {a.contactTitle}
          </h2>
          <p className="mt-2">{a.contactBody}</p>
        </section>
      </div>
    </>
  );
}
