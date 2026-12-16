import type { Article } from "@/types/content";
import { L, LL } from "../helpers";
import { R } from "../references";

const article: Article = {
  slug: "recognizing-a-stroke",
  category: "neurological-health",
  featured: true,
  publishedAt: "2026-12-15",
  lastReviewedAt: "2026-12-16",
  reviewStatus: "sample-pending-review",
  readingMinutes: 4,
  languages: ["en", "es"],
  title: L("Recognizing the Signs of a Stroke", "Cómo reconocer las señales de un derrame cerebral"),
  summary: L(
    "A stroke is a medical emergency. Learn the F.A.S.T. signs and why calling 911 right away matters.",
    "Un derrame cerebral (accidente cerebrovascular) es una emergencia médica. Conozca las señales F.A.S.T. y por qué es importante llamar al 911 de inmediato.",
  ),
  plainLanguage: LL(
    [
      "A stroke happens when blood flow to part of the brain is blocked, or when a blood vessel in the brain bursts. Without blood, brain cells begin to die.",
      "Use F.A.S.T. to remember the signs. Face: does one side of the face droop? Arms: does one arm drift down when both are raised? Speech: is speech slurred or strange? Time: if you see any of these signs, call 911 right away.",
      "Other sudden signs can include numbness or weakness, especially on one side of the body; confusion; trouble seeing; trouble walking or loss of balance; and a severe headache with no known cause.",
    ],
    [
      "Un derrame cerebral, también llamado accidente cerebrovascular (ACV), ocurre cuando se bloquea el flujo de sangre a una parte del cerebro, o cuando se rompe un vaso sanguíneo en el cerebro. Sin sangre, las células del cerebro empiezan a morir.",
      "Use F.A.S.T. (por sus siglas en inglés) para recordar las señales. Face (cara): ¿un lado de la cara se ve caído? Arms (brazos): al levantar los dos brazos, ¿uno se cae? Speech (habla): ¿la persona habla arrastrando las palabras o de forma extraña? Time (tiempo): si ve cualquiera de estas señales, llame al 911 de inmediato.",
      "Otras señales repentinas pueden incluir entumecimiento o debilidad, sobre todo en un lado del cuerpo; confusión; problemas para ver; dificultad para caminar o pérdida del equilibrio; y un dolor de cabeza intenso sin causa conocida.",
    ],
  ),
  clinicalDefinition: L(
    "A stroke (cerebrovascular accident) is an acute neurological injury caused by interrupted blood supply to the brain. Ischemic strokes result from a blocked artery; hemorrhagic strokes result from bleeding into or around the brain. A transient ischemic attack (TIA) causes stroke-like symptoms that resolve but is a warning sign that requires urgent evaluation.",
    "Un accidente cerebrovascular es una lesión neurológica aguda causada por la interrupción del suministro de sangre al cerebro. Los accidentes cerebrovasculares isquémicos se deben a una arteria bloqueada; los hemorrágicos se deben a un sangrado dentro o alrededor del cerebro. Un ataque isquémico transitorio (AIT) causa síntomas parecidos a los de un derrame que desaparecen, pero es una señal de alerta que requiere evaluación urgente.",
  ),
  whyItMatters: LL(
    [
      "Stroke treatments work best when given soon after symptoms start. Every minute counts.",
      "Calling 911 lets emergency responders begin care on the way to the hospital.",
      "Noting the time symptoms first appeared helps the medical team choose treatment.",
    ],
    [
      "Los tratamientos para el derrame cerebral funcionan mejor cuando se dan poco después de que empiezan los síntomas. Cada minuto cuenta.",
      "Llamar al 911 permite que el personal de emergencia empiece la atención camino al hospital.",
      "Anotar la hora en que aparecieron los primeros síntomas ayuda al equipo médico a elegir el tratamiento.",
    ],
  ),
  misconceptions: [
    {
      myth: L("“If the symptoms go away, it wasn’t serious.”", "“Si los síntomas desaparecen, no era grave.”"),
      fact: L(
        "Symptoms that go away may be a transient ischemic attack (TIA), a warning sign of a possible future stroke. Get emergency care.",
        "Los síntomas que desaparecen pueden ser un ataque isquémico transitorio (AIT), una señal de alerta de un posible derrame en el futuro. Busque atención de emergencia.",
      ),
    },
    {
      myth: L("“It’s better to drive the person to the hospital myself.”", "“Es mejor llevar a la persona al hospital en mi propio carro.”"),
      fact: L(
        "Calling 911 is recommended. Emergency medical services can start assessment and care right away.",
        "Se recomienda llamar al 911. Los servicios médicos de emergencia pueden empezar la evaluación y la atención de inmediato.",
      ),
    },
  ],
  visualAid: "stroke-signs",
  keyPoints: LL(
    ["F.A.S.T.: Face, Arms, Speech, Time.", "Call 911 right away — do not wait.", "Note the time the first symptom appeared."],
    ["F.A.S.T.: cara, brazos, habla, tiempo.", "Llame al 911 de inmediato; no espere.", "Anote la hora en que apareció el primer síntoma."],
  ),
  relatedTerms: ["stroke", "blood-pressure", "emergency-room", "artery"],
  references: [R.cdcStrokeSigns, R.nindsStroke, R.medlineStroke, R.medlineStrokeEs],
};

export default article;
