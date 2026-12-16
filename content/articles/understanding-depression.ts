import type { Article } from "@/types/content";
import { L, LL } from "../helpers";
import { R } from "../references";

const article: Article = {
  slug: "understanding-depression",
  category: "mental-health",
  publishedAt: "2026-12-08",
  lastReviewedAt: "2026-12-16",
  reviewStatus: "sample-pending-review",
  readingMinutes: 5,
  languages: ["en", "es"],
  title: L("Understanding Depression", "Cómo entender la depresión"),
  summary: L(
    "Depression is a common and treatable medical condition. Learn the signs and where to find support.",
    "La depresión es una condición médica común y tratable. Conozca las señales y dónde encontrar apoyo.",
  ),
  plainLanguage: LL(
    [
      "Everyone feels sad or low sometimes. Depression is different. It is a medical condition that affects how a person feels, thinks, and handles daily activities such as sleeping, eating, or working.",
      "Signs can include feeling sad, empty, or hopeless; losing interest in activities; changes in sleep or appetite; low energy; trouble concentrating; and thoughts of death or suicide.",
      "Depression is treatable. Talk therapy (psychotherapy), medicine, or both can help. A healthcare provider can help find the right option.",
    ],
    [
      "Todas las personas se sienten tristes o decaídas a veces. La depresión es diferente. Es una condición médica que afecta cómo se siente, piensa y maneja una persona sus actividades diarias, como dormir, comer o trabajar.",
      "Las señales pueden incluir sentirse triste, vacío o sin esperanza; perder el interés en las actividades; cambios en el sueño o el apetito; poca energía; dificultad para concentrarse; y pensamientos de muerte o suicidio.",
      "La depresión tiene tratamiento. La terapia de conversación (psicoterapia), los medicamentos o ambos pueden ayudar. Un proveedor de salud puede ayudarle a encontrar la opción adecuada.",
    ],
  ),
  clinicalDefinition: L(
    "Major depression (major depressive disorder) is a mood disorder. According to NIMH, it is diagnosed when symptoms such as depressed mood or loss of interest are present most of the day, nearly every day, for at least two weeks, and cause significant distress or problems in daily functioning. Diagnosis requires an evaluation by a qualified health professional.",
    "La depresión mayor (trastorno depresivo mayor) es un trastorno del estado de ánimo. Según el NIMH, se diagnostica cuando síntomas como el ánimo deprimido o la pérdida de interés están presentes la mayor parte del día, casi todos los días, durante al menos dos semanas, y causan malestar importante o problemas en la vida diaria. El diagnóstico requiere la evaluación de un profesional de salud calificado.",
  ),
  whyItMatters: LL(
    [
      "Depression can affect anyone, at any age and from any background.",
      "Without support, depression can make it harder to work, study, care for family, and manage other health conditions.",
      "Stigma and language barriers can keep people from asking for help. Many services offer support in Spanish.",
    ],
    [
      "La depresión puede afectar a cualquier persona, de cualquier edad y origen.",
      "Sin apoyo, la depresión puede dificultar trabajar, estudiar, cuidar a la familia y controlar otras condiciones de salud.",
      "El estigma y las barreras de idioma pueden impedir que las personas pidan ayuda. Muchos servicios ofrecen apoyo en español.",
    ],
  ),
  misconceptions: [
    {
      myth: L("“Depression is a sign of weakness.”", "“La depresión es una señal de debilidad.”"),
      fact: L(
        "Depression is a medical condition, not a character flaw. Research points to a combination of genetic, biological, environmental, and psychological factors.",
        "La depresión es una condición médica, no un defecto de carácter. Las investigaciones apuntan a una combinación de factores genéticos, biológicos, ambientales y psicológicos.",
      ),
    },
    {
      myth: L("“You can just snap out of it.”", "“Uno puede salir de eso con fuerza de voluntad.”"),
      fact: L(
        "Depression usually needs care and support, just like other health conditions. Treatment can help.",
        "La depresión por lo general necesita atención y apoyo, igual que otras condiciones de salud. El tratamiento puede ayudar.",
      ),
    },
  ],
  visualAid: "key-points",
  keyPoints: LL(
    [
      "Depression is more than feeling sad for a few days.",
      "It is common and treatable.",
      "In the U.S., you can call or text 988 to reach the 988 Suicide & Crisis Lifeline, with support in Spanish.",
      "If someone is in immediate danger, call 911.",
    ],
    [
      "La depresión es más que sentirse triste por unos días.",
      "Es común y tiene tratamiento.",
      "En EE. UU., puede llamar o enviar un mensaje de texto al 988 para comunicarse con la Línea 988 de Prevención del Suicidio y Crisis, que ofrece apoyo en español.",
      "Si alguien está en peligro inmediato, llame al 911.",
    ],
  ),
  relatedTerms: ["depression", "anxiety", "mental-health", "symptom"],
  references: [R.nimhDepression, R.medlineDepression, R.medlineDepressionEs, R.whoDepression, R.lifeline988, R.lifeline988es],
};

export default article;
