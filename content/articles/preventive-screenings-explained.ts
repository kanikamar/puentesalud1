import type { Article } from "@/types/content";
import { L, LL } from "../helpers";
import { R } from "../references";

const article: Article = {
  slug: "preventive-screenings-explained",
  category: "preventive-medicine",
  publishedAt: "2026-12-02",
  lastReviewedAt: "2026-12-16",
  reviewStatus: "sample-pending-review",
  readingMinutes: 5,
  languages: ["en", "es"],
  title: L("Preventive Screenings, Explained", "Las pruebas preventivas, explicadas"),
  summary: L(
    "What screening tests are, why they are done before you feel sick, and what a screening result does — and does not — mean.",
    "Qué son las pruebas de detección, por qué se hacen antes de sentirse enfermo y qué significa —y qué no significa— su resultado.",
  ),
  plainLanguage: LL(
    [
      "A screening test looks for a health problem before you have symptoms. Finding some conditions early can make them easier to treat.",
      "Examples include blood pressure checks, some cancer screenings, and tests for diabetes. Which screenings are recommended depends on your age, sex, family history, and other risk factors.",
      "A screening result is not always a diagnosis. If a screening test finds something, your provider may order more tests to find out what it means.",
    ],
    [
      "Una prueba de detección (también llamada tamizaje) busca un problema de salud antes de que usted tenga síntomas. Encontrar algunas condiciones a tiempo puede hacer que sean más fáciles de tratar.",
      "Algunos ejemplos son medir la presión arterial, algunas pruebas de detección de cáncer y las pruebas de diabetes. Las pruebas recomendadas dependen de su edad, sexo, antecedentes familiares y otros factores de riesgo.",
      "El resultado de una prueba de detección no siempre es un diagnóstico. Si la prueba encuentra algo, su proveedor puede pedir más estudios para saber qué significa.",
    ],
  ),
  clinicalDefinition: L(
    "Screening is the systematic testing of people without symptoms to detect disease or risk factors early. In the United States, the U.S. Preventive Services Task Force (USPSTF) makes evidence-based recommendations about which screenings benefit which populations, weighing benefits against potential harms such as false positives.",
    "La detección (tamizaje) es la evaluación sistemática de personas sin síntomas para detectar enfermedades o factores de riesgo a tiempo. En Estados Unidos, el Grupo de Trabajo de Servicios Preventivos de EE. UU. (USPSTF) emite recomendaciones basadas en la evidencia sobre qué pruebas benefician a qué poblaciones, y compara los beneficios con los posibles daños, como los resultados falsos positivos.",
  ),
  whyItMatters: LL(
    [
      "Some serious conditions do not cause symptoms until they are advanced.",
      "Under the Affordable Care Act, most health plans must cover a set of preventive services without a copayment or coinsurance when delivered by an in-network provider.",
      "Knowing which screenings are recommended for you helps you plan questions for your next visit.",
    ],
    [
      "Algunas condiciones graves no causan síntomas hasta que están avanzadas.",
      "Bajo la Ley del Cuidado de Salud a Bajo Precio (ACA), la mayoría de los planes de salud deben cubrir un conjunto de servicios preventivos sin copago ni coseguro cuando los ofrece un proveedor de la red.",
      "Saber qué pruebas se recomiendan para usted le ayuda a preparar preguntas para su próxima consulta.",
    ],
  ),
  misconceptions: [
    {
      myth: L("“I feel fine, so I don’t need a checkup.”", "“Me siento bien, así que no necesito un chequeo.”"),
      fact: L(
        "Screenings are designed for people who feel well. Their purpose is to find problems before symptoms appear.",
        "Las pruebas de detección están diseñadas para personas que se sienten bien. Su propósito es encontrar problemas antes de que aparezcan síntomas.",
      ),
    },
    {
      myth: L("“An abnormal screening result means I have the disease.”", "“Un resultado anormal significa que tengo la enfermedad.”"),
      fact: L(
        "Not necessarily. Screening tests can have false positives. Follow-up tests are often needed to make a diagnosis.",
        "No necesariamente. Las pruebas de detección pueden dar falsos positivos. A menudo se necesitan más estudios para hacer un diagnóstico.",
      ),
    },
  ],
  visualAid: "key-points",
  keyPoints: LL(
    [
      "Screening looks for problems before symptoms start.",
      "Recommendations depend on age, sex, and risk factors.",
      "Many preventive services are covered without a copay in most plans when in-network.",
      "Ask your provider: “Which screenings are right for me?”",
    ],
    [
      "La detección busca problemas antes de que empiecen los síntomas.",
      "Las recomendaciones dependen de la edad, el sexo y los factores de riesgo.",
      "En la mayoría de los planes, muchos servicios preventivos se cubren sin copago dentro de la red.",
      "Pregúntele a su proveedor: “¿Qué pruebas de detección son adecuadas para mí?”",
    ],
  ),
  relatedTerms: ["screening", "mammogram", "blood-pressure", "copay", "primary-care-provider"],
  references: [R.uspstf, R.myHealthfinder, R.hcPreventive, R.cdcVaccines],
};

export default article;
