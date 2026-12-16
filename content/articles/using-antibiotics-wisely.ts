import type { Article } from "@/types/content";
import { L, LL } from "../helpers";
import { R } from "../references";

const article: Article = {
  slug: "using-antibiotics-wisely",
  category: "general-medicine",
  publishedAt: "2026-11-30",
  lastReviewedAt: "2026-12-16",
  reviewStatus: "sample-pending-review",
  readingMinutes: 4,
  languages: ["en", "es"],
  title: L("Using Antibiotics Wisely", "Cómo usar los antibióticos de forma responsable"),
  summary: L(
    "Antibiotics treat infections caused by bacteria — not viruses. Learn when they help and how to use them safely.",
    "Los antibióticos tratan infecciones causadas por bacterias, no por virus. Aprenda cuándo ayudan y cómo usarlos de forma segura.",
  ),
  plainLanguage: LL(
    [
      "Antibiotics are medicines that fight infections caused by bacteria. They do not work against viruses, such as those that cause colds and the flu.",
      "When antibiotics are used when they are not needed, they can cause side effects without helping. Using them also helps bacteria learn to resist them over time. This is called antibiotic resistance.",
      "If a healthcare provider prescribes an antibiotic, take it exactly as prescribed. Do not share antibiotics, and do not take leftover antibiotics or antibiotics prescribed for someone else.",
    ],
    [
      "Los antibióticos son medicamentos que combaten infecciones causadas por bacterias. No funcionan contra los virus, como los que causan el resfriado y la gripe.",
      "Cuando se usan antibióticos sin necesitarlos, pueden causar efectos secundarios sin ayudar. Usarlos también contribuye a que, con el tiempo, las bacterias aprendan a resistirlos. Esto se llama resistencia a los antibióticos.",
      "Si un proveedor de salud le receta un antibiótico, tómelo exactamente como se lo indicaron. No comparta antibióticos ni tome antibióticos sobrantes o recetados para otra persona.",
    ],
  ),
  clinicalDefinition: L(
    "Antibiotics are antimicrobial drugs that kill bacteria or inhibit their growth. Antimicrobial resistance occurs when microorganisms change over time and no longer respond to medicines, making infections harder to treat. The WHO identifies antimicrobial resistance as a major global public-health threat.",
    "Los antibióticos son medicamentos antimicrobianos que matan las bacterias o detienen su crecimiento. La resistencia a los antimicrobianos ocurre cuando los microorganismos cambian con el tiempo y dejan de responder a los medicamentos, lo que hace que las infecciones sean más difíciles de tratar. La OMS considera la resistencia a los antimicrobianos una de las principales amenazas para la salud pública mundial.",
  ),
  whyItMatters: LL(
    [
      "Antibiotic resistance can make common infections harder to treat.",
      "Like all medicines, antibiotics can cause side effects, including allergic reactions.",
      "Using antibiotics only when needed helps keep them working for everyone.",
    ],
    [
      "La resistencia a los antibióticos puede hacer que las infecciones comunes sean más difíciles de tratar.",
      "Como todos los medicamentos, los antibióticos pueden causar efectos secundarios, incluidas reacciones alérgicas.",
      "Usar antibióticos solo cuando se necesitan ayuda a que sigan funcionando para todos.",
    ],
  ),
  misconceptions: [
    {
      myth: L("“Antibiotics will help me get over a cold faster.”", "“Los antibióticos me ayudarán a curarme más rápido del resfriado.”"),
      fact: L(
        "Colds are caused by viruses. Antibiotics do not work on viruses.",
        "Los resfriados son causados por virus. Los antibióticos no funcionan contra los virus.",
      ),
    },
    {
      myth: L(
        "“I can save leftover antibiotics for the next time I get sick.”",
        "“Puedo guardar los antibióticos que me sobren para la próxima vez que me enferme.”",
      ),
      fact: L(
        "Different infections need different treatments. Talk to a provider instead of using leftover medicine. Ask your pharmacist how to dispose of unused medicine safely.",
        "Diferentes infecciones necesitan tratamientos diferentes. Hable con un proveedor en lugar de usar medicamentos sobrantes. Pregúntele a su farmacéutico cómo desechar de forma segura los medicamentos que no use.",
      ),
    },
  ],
  visualAid: "key-points",
  keyPoints: LL(
    [
      "Antibiotics treat bacterial infections, not viruses.",
      "Take antibiotics exactly as prescribed.",
      "Do not share or save antibiotics.",
      "Ask your provider or pharmacist about possible side effects.",
    ],
    [
      "Los antibióticos tratan infecciones por bacterias, no por virus.",
      "Tome los antibióticos exactamente como se los recetaron.",
      "No comparta ni guarde antibióticos.",
      "Pregúntele a su proveedor o farmacéutico sobre los posibles efectos secundarios.",
    ],
  ),
  relatedTerms: ["antibiotic", "infection", "prescription", "side-effect", "dose"],
  references: [R.cdcAntibiotics, R.medlineAntibiotics, R.medlineAntibioticsEs, R.whoAMR],
};

export default article;
