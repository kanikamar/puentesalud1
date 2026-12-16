import { Droplets, Hand, MessageSquare, Phone, Smile, Timer, Wind, CheckCircle2, Accessibility } from "lucide-react";
import type { Article } from "@/types/content";
import { t, type Locale, type UIDictionary } from "@/lib/translations";
import { L } from "@/content/helpers";

function Figure({ title, caption, children }: { title: string; caption: string; children: React.ReactNode }) {
  return (
    <figure className="card overflow-hidden">
      <div className="border-b border-sage-light bg-sage-50 px-5 py-3">
        <p className="font-serif text-lg font-semibold">{title}</p>
      </div>
      <div className="p-5">{children}</div>
      <figcaption className="border-t border-sage-light px-5 py-3 text-sm text-muted-ink">{caption}</figcaption>
    </figure>
  );
}

function BloodPressure({ locale }: { locale: Locale }) {
  const rows = [
    { c: L("Normal", "Normal"), s: L("Less than 120", "Menos de 120"), j: L("and", "y"), d: L("Less than 80", "Menos de 80"), color: "#A8BBA8" },
    { c: L("Elevated", "Elevada"), s: L("120–129", "120–129"), j: L("and", "y"), d: L("Less than 80", "Menos de 80"), color: "#D9C98F" },
    { c: L("High — stage 1", "Alta: etapa 1"), s: L("130–139", "130–139"), j: L("or", "o"), d: L("80–89", "80–89"), color: "#D9A46F" },
    { c: L("High — stage 2", "Alta: etapa 2"), s: L("140 or higher", "140 o más"), j: L("or", "o"), d: L("90 or higher", "90 o más"), color: "#C27B6A" },
  ];
  return (
    <Figure
      title={t(L("Reading a blood pressure number", "Cómo leer la presión arterial"), locale)}
      caption={t(
        L(
          "Categories for adults from the American Heart Association, based on the 2017 ACC/AHA guideline. Only a healthcare provider can diagnose high blood pressure.",
          "Categorías para adultos de la American Heart Association, basadas en la guía de 2017 del ACC/AHA. Solo un proveedor de salud puede diagnosticar la presión alta.",
        ),
        locale,
      )}
    >
      <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-start">
        <div className="flex shrink-0 items-center gap-3" aria-hidden="true">
          <div className="text-center font-serif text-5xl leading-none font-semibold text-teal">
            118
            <div className="my-1 h-1 rounded bg-charcoal" />
            76
          </div>
          <div className="space-y-6 text-sm">
            <p>
              <strong>{t(L("Systolic", "Sistólica"), locale)}</strong>
              <br />
              {t(L("heart beating", "el corazón late"), locale)}
            </p>
            <p>
              <strong>{t(L("Diastolic", "Diastólica"), locale)}</strong>
              <br />
              {t(L("heart resting", "el corazón descansa"), locale)}
            </p>
          </div>
        </div>
        <table className="w-full text-left text-sm">
          <caption className="sr-only">{t(L("Blood pressure categories for adults (mm Hg)", "Categorías de presión arterial para adultos (mm Hg)"), locale)}</caption>
          <thead>
            <tr className="border-b border-sage-light">
              <th scope="col" className="py-2 pr-2">{t(L("Category", "Categoría"), locale)}</th>
              <th scope="col" className="py-2 pr-2">{t(L("Systolic (top)", "Sistólica (arriba)"), locale)}</th>
              <th scope="col" className="py-2 pr-2"><span className="sr-only">{t(L("and/or", "y/o"), locale)}</span></th>
              <th scope="col" className="py-2">{t(L("Diastolic (bottom)", "Diastólica (abajo)"), locale)}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.c.en} className="border-b border-sage-light last:border-0">
                <th scope="row" className="py-2 pr-2 font-semibold">
                  <span className="mr-2 inline-block h-3 w-3 rounded-full align-middle" style={{ background: r.color }} aria-hidden="true" />
                  {t(r.c, locale)}
                </th>
                <td className="py-2 pr-2">{t(r.s, locale)}</td>
                <td className="py-2 pr-2 text-muted-ink italic">{t(r.j, locale)}</td>
                <td className="py-2">{t(r.d, locale)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Figure>
  );
}

function A1CRanges({ locale }: { locale: Locale }) {
  const seg = [
    { label: L("Normal", "Normal"), range: L("Below 5.7%", "Menos de 5.7 %"), color: "#A8BBA8", w: "45%" },
    { label: L("Prediabetes", "Prediabetes"), range: L("5.7% to 6.4%", "5.7 % a 6.4 %"), color: "#D9C98F", w: "25%" },
    { label: L("Diabetes", "Diabetes"), range: L("6.5% or higher", "6.5 % o más"), color: "#C27B6A", w: "30%" },
  ];
  return (
    <Figure
      title={t(L("A1C test result ranges", "Rangos de resultados de la prueba A1C"), locale)}
      caption={t(
        L("Ranges from NIH’s National Institute of Diabetes and Digestive and Kidney Diseases (NIDDK). Bar widths are illustrative, not to scale.", "Rangos del Instituto Nacional de la Diabetes y las Enfermedades Digestivas y Renales (NIDDK) de los NIH. El ancho de las barras es ilustrativo, no a escala."),
        locale,
      )}
    >
      <div className="flex h-10 overflow-hidden rounded-full" aria-hidden="true">
        {seg.map((s) => (
          <div key={s.label.en} style={{ width: s.w, background: s.color }} />
        ))}
      </div>
      <ul className="mt-4 grid gap-3 sm:grid-cols-3">
        {seg.map((s) => (
          <li key={s.label.en} className="flex items-start gap-2">
            <span className="mt-1.5 h-3 w-3 shrink-0 rounded-full" style={{ background: s.color }} aria-hidden="true" />
            <span>
              <strong>{t(s.label, locale)}</strong>
              <br />
              {t(s.range, locale)}
            </span>
          </li>
        ))}
      </ul>
    </Figure>
  );
}

function HealthyPlate({ locale }: { locale: Locale }) {
  const labels = {
    veg: t(L("Vegetables", "Verduras"), locale),
    fruit: t(L("Fruits", "Frutas"), locale),
    grains: t(L("Grains", "Granos"), locale),
    protein: t(L("Protein", "Proteínas"), locale),
    dairy: t(L("Dairy", "Lácteos"), locale),
  };
  return (
    <Figure
      title={t(L("A balanced plate", "Un plato balanceado"), locale)}
      caption={t(
        L("Simplified illustration based on USDA MyPlate: half the plate fruits and vegetables, about a quarter grains, about a quarter protein foods, plus dairy or a fortified alternative.", "Ilustración simplificada basada en MyPlate (MiPlato) del USDA: la mitad del plato con frutas y verduras, cerca de un cuarto con granos, cerca de un cuarto con proteínas, y lácteos o una alternativa fortificada."),
        locale,
      )}
    >
      <svg viewBox="0 0 320 220" role="img" aria-labelledby="plate-desc" className="mx-auto w-full max-w-md">
        <title id="plate-desc">
          {t(
            L(
              "A plate divided into four sections: vegetables and fruits fill the left half, grains and protein fill the right half, with a cup of dairy beside the plate.",
              "Un plato dividido en cuatro secciones: las verduras y las frutas llenan la mitad izquierda, los granos y las proteínas la mitad derecha, con un vaso de lácteos al lado.",
            ),
            locale,
          )}
        </title>
        <circle cx="130" cy="110" r="100" fill="#F7F5EF" stroke="#A8BBA8" strokeWidth="6" />
        {/* vegetables: left, larger slice (~ 7 to 11 o'clock-ish) */}
        <path d="M130 110 L130 14 A96 96 0 0 0 39.6 142 Z" fill="#5E8C61" />
        {/* fruits */}
        <path d="M130 110 L39.6 142 A96 96 0 0 0 130 206 Z" fill="#C27B6A" />
        {/* grains */}
        <path d="M130 110 L130 14 A96 96 0 0 1 226 110 Z" fill="#D9A46F" />
        {/* protein */}
        <path d="M130 110 L226 110 A96 96 0 0 1 130 206 Z" fill="#7C6BA3" />
        <g fontFamily="inherit" fontSize="13" fontWeight="700" fill="#FFFFFF" textAnchor="middle">
          <text x="88" y="80">{labels.veg}</text>
          <text x="96" y="170">{labels.fruit}</text>
          <text x="172" y="72">{labels.grains}</text>
          <text x="172" y="156">{labels.protein}</text>
        </g>
        <rect x="256" y="40" width="44" height="58" rx="8" fill="#E8EFED" stroke="#245B55" strokeWidth="3" />
        <text x="278" y="120" fontSize="13" fontWeight="700" fill="#26332F" textAnchor="middle">{labels.dairy}</text>
      </svg>
    </Figure>
  );
}

function StrokeSigns({ locale }: { locale: Locale }) {
  const items = [
    { letter: "F", Icon: Smile, title: L("Face", "Cara"), body: L("Ask the person to smile. Does one side droop?", "Pídale a la persona que sonría. ¿Un lado se ve caído?") },
    { letter: "A", Icon: Accessibility, title: L("Arms", "Brazos"), body: L("Ask them to raise both arms. Does one drift down?", "Pídale que levante los dos brazos. ¿Uno se cae?") },
    { letter: "S", Icon: MessageSquare, title: L("Speech", "Habla"), body: L("Ask them to repeat a simple phrase. Is it slurred or strange?", "Pídale que repita una frase sencilla. ¿Habla arrastrando las palabras o de forma extraña?") },
    { letter: "T", Icon: Phone, title: L("Time", "Tiempo"), body: L("If you see any of these signs, call 911 right away.", "Si ve cualquiera de estas señales, llame al 911 de inmediato.") },
  ];
  return (
    <Figure
      title={t(L("Stroke warning signs: F.A.S.T.", "Señales de alerta de un derrame: F.A.S.T."), locale)}
      caption={t(L("Adapted from the CDC’s stroke signs and symptoms. F.A.S.T. is an English acronym; the Spanish words are shown for each letter.", "Adaptado de las señales y síntomas de derrame cerebral de los CDC. F.A.S.T. es una sigla en inglés; se muestra la palabra en español para cada letra."), locale)}
    >
      <ol className="grid gap-4 sm:grid-cols-2">
        {items.map(({ letter, Icon, title, body }) => (
          <li key={letter} className="flex gap-3 rounded-xl bg-sage-50 p-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-teal font-serif text-2xl font-bold text-white" aria-hidden="true">
              {letter}
            </span>
            <div>
              <p className="flex items-center gap-1.5 font-bold">
                <Icon aria-hidden="true" className="h-4 w-4 text-teal" />
                {t(title, locale)}
              </p>
              <p className="text-[0.95rem]">{t(body, locale)}</p>
            </div>
          </li>
        ))}
      </ol>
    </Figure>
  );
}

function Handwashing({ locale }: { locale: Locale }) {
  const steps = [
    { Icon: Droplets, s: L("Wet", "Mojar"), d: L("Wet hands with clean, running water (warm or cold).", "Mójese las manos con agua limpia corriente (tibia o fría).") },
    { Icon: Hand, s: L("Lather", "Enjabonar"), d: L("Apply soap and lather the backs of hands, between fingers, and under nails.", "Póngase jabón y frote el dorso de las manos, entre los dedos y debajo de las uñas.") },
    { Icon: Timer, s: L("Scrub", "Frotar"), d: L("Scrub for at least 20 seconds.", "Frote durante al menos 20 segundos.") },
    { Icon: Droplets, s: L("Rinse", "Enjuagar"), d: L("Rinse well under clean, running water.", "Enjuáguese bien con agua limpia corriente.") },
    { Icon: Wind, s: L("Dry", "Secar"), d: L("Dry with a clean towel or air dry.", "Séquese con una toalla limpia o al aire.") },
  ];
  return (
    <Figure
      title={t(L("Five steps to wash your hands", "Cinco pasos para lavarse las manos"), locale)}
      caption={t(L("Steps from the CDC’s handwashing guidance.", "Pasos de las recomendaciones de los CDC sobre el lavado de manos."), locale)}
    >
      <ol className="grid gap-3 sm:grid-cols-5">
        {steps.map(({ Icon, s, d }, i) => (
          <li key={s.en} className="rounded-xl bg-sage-50 p-3 text-center">
            <span className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-teal text-white" aria-hidden="true">
              <Icon className="h-5 w-5" />
            </span>
            <p className="mt-2 font-bold">
              {i + 1}. {t(s, locale)}
            </p>
            <p className="text-sm">{t(d, locale)}</p>
          </li>
        ))}
      </ol>
    </Figure>
  );
}

function KeyPoints({ article, locale, dict }: { article: Article; locale: Locale; dict: UIDictionary }) {
  return (
    <Figure title={dict.library.keyPoints} caption={t(L("Summary of this article. See references below.", "Resumen de este artículo. Consulte las referencias abajo."), locale)}>
      <ul className="space-y-3">
        {article.keyPoints[locale].map((p) => (
          <li key={p} className="flex gap-3">
            <CheckCircle2 aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-teal" />
            <span>{p}</span>
          </li>
        ))}
      </ul>
    </Figure>
  );
}

export function VisualAid({ article, locale, dict }: { article: Article; locale: Locale; dict: UIDictionary }) {
  switch (article.visualAid) {
    case "blood-pressure-reading":
      return <BloodPressure locale={locale} />;
    case "a1c-ranges":
      return <A1CRanges locale={locale} />;
    case "healthy-plate":
      return <HealthyPlate locale={locale} />;
    case "stroke-signs":
      return <StrokeSigns locale={locale} />;
    case "handwashing-steps":
      return <Handwashing locale={locale} />;
    default:
      return <KeyPoints article={article} locale={locale} dict={dict} />;
  }
}

export { KeyPoints };
