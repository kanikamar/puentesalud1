import type { Article } from "@/types/content";
import { L, LL } from "../helpers";
import { R } from "../references";

const article: Article = {
  slug: "folic-acid-before-pregnancy",
  category: "reproductive-health",
  publishedAt: "2026-12-04",
  lastReviewedAt: "2026-12-16",
  reviewStatus: "sample-pending-review",
  readingMinutes: 4,
  languages: ["en", "es"],
  title: L("Folic Acid Before and During Pregnancy", "El ácido fólico antes y durante el embarazo"),
  summary: L(
    "Why the CDC recommends folic acid every day for anyone who could become pregnant — even before pregnancy.",
    "Por qué los CDC recomiendan ácido fólico todos los días a toda persona que pueda quedar embarazada, incluso antes del embarazo.",
  ),
  plainLanguage: LL(
    [
      "Folic acid is a B vitamin. The body uses it to make new cells.",
      "The CDC recommends that everyone who could become pregnant get 400 micrograms (mcg) of folic acid every day, in addition to eating foods with folate from a varied diet. Folic acid can come from a vitamin or from fortified foods such as some breads, cereals, and corn masa flour.",
      "Folic acid helps prevent some major birth defects of the baby’s brain and spine. These problems happen very early in pregnancy, often before a person knows they are pregnant. That is why taking folic acid before pregnancy matters.",
    ],
    [
      "El ácido fólico es una vitamina B. El cuerpo la usa para formar células nuevas.",
      "Los CDC recomiendan que toda persona que pueda quedar embarazada consuma 400 microgramos (mcg) de ácido fólico todos los días, además de alimentos con folato de una dieta variada. El ácido fólico puede obtenerse de una vitamina o de alimentos fortificados, como algunos panes, cereales y harina de maíz para masa.",
      "El ácido fólico ayuda a prevenir algunos defectos de nacimiento graves del cerebro y la columna del bebé. Estos problemas ocurren muy temprano en el embarazo, a menudo antes de que la persona sepa que está embarazada. Por eso es importante tomar ácido fólico antes del embarazo.",
    ],
  ),
  clinicalDefinition: L(
    "Folic acid is the synthetic form of folate (vitamin B9). Adequate periconceptional folic acid intake reduces the risk of neural tube defects (NTDs), such as spina bifida and anencephaly, which develop within the first weeks after conception.",
    "El ácido fólico es la forma sintética del folato (vitamina B9). Un consumo adecuado de ácido fólico en el periodo cercano a la concepción reduce el riesgo de defectos del tubo neural, como la espina bífida y la anencefalia, que se desarrollan en las primeras semanas después de la concepción.",
  ),
  whyItMatters: LL(
    [
      "Many pregnancies are not planned, so daily folic acid helps protect a pregnancy from its earliest days.",
      "Some fortified foods, such as corn masa flour, can help people who eat these foods regularly get folic acid.",
      "Early prenatal care helps protect the health of both the pregnant person and the baby.",
    ],
    [
      "Muchos embarazos no son planeados, por eso el ácido fólico diario ayuda a proteger el embarazo desde sus primeros días.",
      "Algunos alimentos fortificados, como la harina de maíz para masa, pueden ayudar a que las personas que comen estos alimentos con frecuencia obtengan ácido fólico.",
      "La atención prenatal temprana ayuda a proteger la salud de la persona embarazada y del bebé.",
    ],
  ),
  misconceptions: [
    {
      myth: L(
        "“I only need folic acid after I find out I’m pregnant.”",
        "“Solo necesito ácido fólico después de saber que estoy embarazada.”",
      ),
      fact: L(
        "The birth defects that folic acid helps prevent develop very early. The CDC recommends daily folic acid for everyone who could become pregnant.",
        "Los defectos de nacimiento que el ácido fólico ayuda a prevenir se desarrollan muy temprano. Los CDC recomiendan ácido fólico diario a toda persona que pueda quedar embarazada.",
      ),
    },
    {
      myth: L("“Folate and folic acid are completely different things.”", "“El folato y el ácido fólico son cosas completamente distintas.”"),
      fact: L(
        "Both are forms of vitamin B9. Folate is found naturally in foods; folic acid is the form used in vitamins and fortified foods.",
        "Ambos son formas de la vitamina B9. El folato se encuentra de forma natural en los alimentos; el ácido fólico es la forma que se usa en las vitaminas y los alimentos fortificados.",
      ),
    },
  ],
  visualAid: "key-points",
  keyPoints: LL(
    [
      "CDC recommendation: 400 mcg of folic acid every day for anyone who could become pregnant.",
      "Folic acid helps prevent some birth defects of the brain and spine.",
      "Talk with a healthcare provider about the right vitamin for you, especially if you have had a pregnancy affected by a neural tube defect.",
    ],
    [
      "Recomendación de los CDC: 400 mcg de ácido fólico todos los días para toda persona que pueda quedar embarazada.",
      "El ácido fólico ayuda a prevenir algunos defectos de nacimiento del cerebro y la columna.",
      "Hable con un proveedor de salud sobre la vitamina adecuada para usted, sobre todo si ha tenido un embarazo afectado por un defecto del tubo neural.",
    ],
  ),
  relatedTerms: ["folic-acid", "prenatal-care", "dose"],
  references: [R.cdcFolicAcid, R.medlineFolicAcid, R.medlineFolicAcidEs, R.medlinePrenatal],
};

export default article;
