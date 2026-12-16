import type { Article } from "@/types/content";
import { L, LL } from "../helpers";
import { R } from "../references";

const article: Article = {
  slug: "prediabetes-and-type-2-diabetes",
  category: "diabetes-metabolic",
  featured: true,
  publishedAt: "2026-12-12",
  lastReviewedAt: "2026-12-16",
  reviewStatus: "sample-pending-review",
  readingMinutes: 6,
  languages: ["en", "es"],
  title: L("Prediabetes and Type 2 Diabetes", "Prediabetes y diabetes tipo 2"),
  summary: L(
    "How the body uses blood sugar, what an A1C test measures, and what prediabetes means for your health.",
    "Cómo usa el cuerpo el azúcar en la sangre, qué mide la prueba A1C y qué significa la prediabetes para su salud.",
  ),
  plainLanguage: LL(
    [
      "Your body turns much of the food you eat into a sugar called glucose. Glucose travels in your blood and gives your cells energy. A hormone called insulin, made by the pancreas, helps glucose move from the blood into your cells.",
      "In type 2 diabetes, the body does not make enough insulin or does not use insulin well. Glucose builds up in the blood instead of reaching the cells.",
      "Prediabetes means blood sugar is higher than normal, but not high enough to be called diabetes. Prediabetes often has no symptoms. A blood test is the way to find out.",
    ],
    [
      "El cuerpo convierte gran parte de los alimentos en un azúcar llamado glucosa. La glucosa viaja por la sangre y les da energía a las células. Una hormona llamada insulina, que produce el páncreas, ayuda a que la glucosa pase de la sangre a las células.",
      "En la diabetes tipo 2, el cuerpo no produce suficiente insulina o no la usa bien. La glucosa se acumula en la sangre en lugar de llegar a las células.",
      "La prediabetes significa que el nivel de azúcar en la sangre es más alto de lo normal, pero no lo suficiente para considerarse diabetes. La prediabetes a menudo no causa síntomas. Un análisis de sangre es la forma de saberlo.",
    ],
  ),
  clinicalDefinition: L(
    "Type 2 diabetes is a chronic metabolic disease marked by high blood glucose (hyperglycemia) due to insulin resistance and inadequate insulin secretion. According to NIDDK, an A1C below 5.7% is normal, 5.7% to 6.4% indicates prediabetes, and 6.5% or higher indicates diabetes. Diagnosis is made by a healthcare professional and usually confirmed with repeat testing.",
    "La diabetes tipo 2 es una enfermedad metabólica crónica caracterizada por glucosa alta en la sangre (hiperglucemia) debido a la resistencia a la insulina y a una secreción insuficiente de insulina. Según el NIDDK, un resultado de A1C menor de 5.7 % es normal, de 5.7 % a 6.4 % indica prediabetes, y de 6.5 % o más indica diabetes. El diagnóstico lo hace un profesional de salud y, por lo general, se confirma repitiendo la prueba.",
  ),
  whyItMatters: LL(
    [
      "Over time, high blood sugar can damage the heart, blood vessels, kidneys, eyes, and nerves.",
      "Prediabetes is a chance to act early. In a large NIH-funded study (the Diabetes Prevention Program), lifestyle changes lowered the risk of developing type 2 diabetes in adults with prediabetes.",
      "Diabetes can be managed with a care plan made together with a healthcare team.",
    ],
    [
      "Con el tiempo, el azúcar alto en la sangre puede dañar el corazón, los vasos sanguíneos, los riñones, los ojos y los nervios.",
      "La prediabetes es una oportunidad para actuar a tiempo. En un gran estudio financiado por los NIH (el Programa de Prevención de la Diabetes), los cambios en el estilo de vida redujeron el riesgo de desarrollar diabetes tipo 2 en adultos con prediabetes.",
      "La diabetes se puede controlar con un plan de cuidado hecho junto con el equipo de salud.",
    ],
  ),
  misconceptions: [
    {
      myth: L("“Eating sugar is the only cause of diabetes.”", "“Comer azúcar es la única causa de la diabetes.”"),
      fact: L(
        "Type 2 diabetes has many risk factors, including family history, age, body weight, and physical activity. It is not caused by a single food.",
        "La diabetes tipo 2 tiene muchos factores de riesgo, como los antecedentes familiares, la edad, el peso corporal y la actividad física. No la causa un solo alimento.",
      ),
    },
    {
      myth: L("“Prediabetes always turns into diabetes.”", "“La prediabetes siempre se convierte en diabetes.”"),
      fact: L(
        "Not always. Research shows that healthy changes can lower the risk or delay type 2 diabetes. Talk with your provider about what is right for you.",
        "No siempre. Las investigaciones muestran que los cambios saludables pueden reducir el riesgo o retrasar la diabetes tipo 2. Hable con su proveedor sobre lo que es adecuado para usted.",
      ),
    },
  ],
  visualAid: "a1c-ranges",
  keyPoints: LL(
    [
      "Insulin helps glucose move from the blood into the cells.",
      "Prediabetes usually has no symptoms; a blood test can find it.",
      "The A1C test shows average blood sugar over about the past three months.",
      "Healthy changes can lower the risk of type 2 diabetes.",
    ],
    [
      "La insulina ayuda a que la glucosa pase de la sangre a las células.",
      "La prediabetes por lo general no causa síntomas; un análisis de sangre puede detectarla.",
      "La prueba A1C muestra el promedio de azúcar en la sangre de aproximadamente los últimos tres meses.",
      "Los cambios saludables pueden reducir el riesgo de diabetes tipo 2.",
    ],
  ),
  relatedTerms: ["blood-glucose", "insulin", "prediabetes", "hemoglobin-a1c", "diabetes"],
  references: [R.niddkDiabetes, R.niddkA1C, R.medlineDiabetes2, R.medlineDiabetes2es, R.cdcPrediabetes],
};

export default article;
