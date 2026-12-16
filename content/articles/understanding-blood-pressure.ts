import type { Article } from "@/types/content";
import { L, LL } from "../helpers";
import { R } from "../references";

const article: Article = {
  slug: "understanding-blood-pressure",
  category: "cardiovascular",
  featured: true,
  publishedAt: "2026-12-14",
  lastReviewedAt: "2026-12-16",
  reviewStatus: "sample-pending-review",
  readingMinutes: 5,
  languages: ["en", "es"],
  title: L("Understanding Blood Pressure", "Cómo entender la presión arterial"),
  summary: L(
    "What the two numbers in a blood pressure reading mean, why high blood pressure is called “silent,” and why regular checks matter.",
    "Qué significan los dos números de una lectura de presión arterial, por qué a la presión alta se le llama “silenciosa” y por qué es importante medirla con regularidad.",
  ),
  plainLanguage: LL(
    [
      "Blood pressure is the force of your blood pushing against the walls of your blood vessels (arteries) as your heart pumps.",
      "A reading has two numbers, such as 118/76. The top number (systolic) measures the pressure when your heart beats. The bottom number (diastolic) measures the pressure when your heart rests between beats. Both are measured in millimeters of mercury (mm Hg).",
      "High blood pressure, also called hypertension, usually has no symptoms. Many people feel fine and do not know they have it. The only way to know is to have your blood pressure measured.",
    ],
    [
      "La presión arterial es la fuerza con la que la sangre empuja las paredes de los vasos sanguíneos (arterias) mientras el corazón bombea.",
      "Una lectura tiene dos números, por ejemplo 118/76. El número de arriba (sistólica) mide la presión cuando el corazón late. El número de abajo (diastólica) mide la presión cuando el corazón descansa entre latidos. Ambos se miden en milímetros de mercurio (mm Hg).",
      "La presión arterial alta, también llamada hipertensión, por lo general no causa síntomas. Muchas personas se sienten bien y no saben que la tienen. La única manera de saberlo es medirse la presión.",
    ],
  ),
  clinicalDefinition: L(
    "Hypertension is a condition in which blood pressure in the arteries is persistently elevated. Under the 2017 American College of Cardiology/American Heart Association guideline, stage 1 hypertension is a systolic pressure of 130–139 mm Hg or a diastolic pressure of 80–89 mm Hg, and stage 2 is 140 mm Hg or higher systolic or 90 mm Hg or higher diastolic. Diagnosis is based on multiple readings taken on separate occasions.",
    "La hipertensión es una condición en la que la presión en las arterias se mantiene elevada de forma persistente. Según la guía de 2017 del American College of Cardiology y la American Heart Association, la hipertensión en etapa 1 corresponde a una presión sistólica de 130–139 mm Hg o diastólica de 80–89 mm Hg, y la etapa 2 a una sistólica de 140 mm Hg o más, o una diastólica de 90 mm Hg o más. El diagnóstico se basa en varias mediciones tomadas en diferentes ocasiones.",
  ),
  whyItMatters: LL(
    [
      "Over time, high blood pressure can damage blood vessels and raise the risk of heart attack, stroke, heart failure, and kidney disease.",
      "Because it often has no symptoms, regular measurement is the only way to find it early.",
      "High blood pressure can be managed. Healthy habits and, when a provider prescribes it, medicine can help keep it under control.",
    ],
    [
      "Con el tiempo, la presión arterial alta puede dañar los vasos sanguíneos y aumentar el riesgo de ataque al corazón, derrame cerebral (accidente cerebrovascular), insuficiencia cardíaca y enfermedad de los riñones.",
      "Como a menudo no causa síntomas, medirla con regularidad es la única forma de detectarla a tiempo.",
      "La presión alta se puede controlar. Los hábitos saludables y, cuando un proveedor lo receta, los medicamentos pueden ayudar a mantenerla bajo control.",
    ],
  ),
  misconceptions: [
    {
      myth: L("“I would feel it if my blood pressure were high.”", "“Si tuviera la presión alta, lo sentiría.”"),
      fact: L(
        "High blood pressure usually causes no symptoms. Many people who have it do not know.",
        "La presión alta por lo general no causa síntomas. Muchas personas que la tienen no lo saben.",
      ),
    },
    {
      myth: L(
        "“My numbers are normal now, so I can stop my blood pressure medicine.”",
        "“Mis números ya están normales, así que puedo dejar mi medicamento para la presión.”",
      ),
      fact: L(
        "Normal readings may mean the treatment is working. Do not stop or change a medicine without talking to your healthcare provider.",
        "Tener lecturas normales puede significar que el tratamiento está funcionando. No deje ni cambie un medicamento sin hablar con su proveedor de salud.",
      ),
    },
    {
      myth: L("“Only older adults get high blood pressure.”", "“Solo las personas mayores tienen la presión alta.”"),
      fact: L(
        "The risk increases with age, but younger adults can have high blood pressure too.",
        "El riesgo aumenta con la edad, pero los adultos jóvenes también pueden tener la presión alta.",
      ),
    },
  ],
  visualAid: "blood-pressure-reading",
  keyPoints: LL(
    [
      "The top number is systolic; the bottom number is diastolic.",
      "High blood pressure often has no symptoms.",
      "Ask to have your blood pressure checked at healthcare visits.",
      "Never stop a prescribed medicine without talking to your provider.",
    ],
    [
      "El número de arriba es la presión sistólica; el de abajo es la diastólica.",
      "La presión alta a menudo no causa síntomas.",
      "Pida que le midan la presión en sus consultas médicas.",
      "Nunca deje un medicamento recetado sin hablar con su proveedor.",
    ],
  ),
  relatedTerms: ["blood-pressure", "hypertension", "artery", "stroke", "kidney"],
  references: [R.medlineBP, R.medlineBPes, R.nhlbiBP, R.cdcBP, R.ahaBPReadings],
};

export default article;
