import { getDictionary } from "@/lib/translations";
import { resolveLocale } from "@/lib/utils/params";
import { pageMetadata } from "@/lib/utils/metadata";
import { getArticles } from "@/lib/data";
import { PageHeader } from "@/components/shared/page-header";
import { Disclaimer } from "@/components/shared/disclaimer";
import { ArticleCard } from "@/components/articles/article-card";
import { LibraryBrowser } from "@/components/articles/library-browser";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const locale = await resolveLocale(params);
  const dict = getDictionary(locale);
  return pageMetadata(locale, "/health-library", dict.library.title, dict.library.intro);
}

export default async function HealthLibraryPage({ params }: Props) {
  const locale = await resolveLocale(params);
  const dict = getDictionary(locale);
  const articles = await getArticles();
  const featured = articles.filter((a) => a.featured).slice(0, 3);

  return (
    <>
      <PageHeader eyebrow={dict.nav.healthLibrary} title={dict.library.title} intro={dict.library.intro}>
        <Disclaimer dict={dict} className="mt-8 max-w-3xl" />
      </PageHeader>

      {featured.length > 0 && (
        <section aria-labelledby="featured-heading" className="container-page pt-12">
          <h2 id="featured-heading" className="text-3xl">
            {dict.library.featured}
          </h2>
          <ul className="mt-6 grid gap-6 md:grid-cols-3">
            {featured.map((a) => (
              <li key={a.slug}>
                <ArticleCard article={a} locale={locale} />
              </li>
            ))}
          </ul>
        </section>
      )}

      <div className="container-page py-12">
        <p className="eyebrow mb-4">{dict.library.recent}</p>
        <LibraryBrowser articles={articles} />
      </div>
    </>
  );
}
