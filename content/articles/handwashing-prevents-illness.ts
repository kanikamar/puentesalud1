import type { Article } from "@/types/content";
import { L, LL } from "../helpers";
import { R } from "../references";

const article: Article = {
  slug: "handwashing-prevents-illness",
  category: "infectious-diseases",
  publishedAt: "2026-12-06",
  lastReviewedAt: "2026-12-16",
  reviewStatus: "sample-pending-review",
  readingMinutes: 3,
  languages: ["en", "es"],
  title: L("How Handwashing Prevents Illness", "Cómo lavarse las manos previene enfermedades"),
  summary: L(
    "Five simple steps, recommended by the CDC, that help stop the spread of germs at home, school, and work.",
    "Cinco pasos sencillos, recomendados por los CDC, que ayudan a detener la propagación de microbios en casa, la escuela y el trabajo.",
  ),
  plainLanguage: LL(
    [
      "Germs can spread from hands to food, surfaces, and other people. Washing your hands with soap and clean running water is one of the most important ways to prevent getting sick and spreading germs.",
      "Wash your hands at key times: before, during, and after preparing food; before eating; after using the toilet or changing diapers; after blowing your nose, coughing, or sneezing; and after touching garbage or animals.",
      "If soap and water are not available, you can use a hand sanitizer that contains at least 60% alcohol.",
    ],
    [
      "Los microbios pueden pasar de las manos a los alimentos, a las superficies y a otras personas. Lavarse las manos con jabón y agua limpia corriente es una de las formas más importantes de evitar enfermarse y propagar microbios.",
      "Lávese las manos en momentos clave: antes, durante y después de preparar alimentos; antes de comer; después de ir al baño o cambiar pañales; después de sonarse la nariz, toser o estornudar; y después de tocar basura o animales.",
      "Si no tiene agua y jabón, puede usar un desinfectante de manos que contenga al menos 60 % de alcohol.",
    ],
  ),
  clinicalDefinition: L(
    "Hand hygiene is the practice of cleaning hands to remove or kill microorganisms, through handwashing with soap and water or use of an alcohol-based hand rub. It is a core measure for preventing the transmission of infectious diseases.",
    "La higiene de las manos es la práctica de limpiarse las manos para eliminar o matar microorganismos, ya sea lavándolas con agua y jabón o usando un desinfectante a base de alcohol. Es una medida fundamental para prevenir la transmisión de enfermedades infecciosas.",
  ),
  whyItMatters: LL(
    [
      "Many common illnesses, such as some diarrheal and respiratory infections, spread through unwashed hands.",
      "Handwashing is low-cost and can be practiced by people of all ages.",
      "Teaching children to wash their hands helps protect families and schools.",
    ],
    [
      "Muchas enfermedades comunes, como algunas infecciones diarreicas y respiratorias, se transmiten por las manos sin lavar.",
      "Lavarse las manos cuesta poco y lo pueden hacer personas de todas las edades.",
      "Enseñar a los niños a lavarse las manos ayuda a proteger a las familias y las escuelas.",
    ],
  ),
  misconceptions: [
    {
      myth: L("“You need hot water to kill germs.”", "“Se necesita agua caliente para matar los microbios.”"),
      fact: L(
        "The CDC says clean running water can be warm or cold. Soap, scrubbing, and time are what matter.",
        "Los CDC indican que el agua limpia corriente puede ser tibia o fría. Lo importante es el jabón, frotar bien y el tiempo.",
      ),
    },
    {
      myth: L("“Hand sanitizer always works as well as soap and water.”", "“El desinfectante de manos siempre funciona igual que el agua y el jabón.”"),
      fact: L(
        "Sanitizers do not remove all types of germs and may not work well when hands are visibly dirty or greasy. Soap and water are best when available.",
        "Los desinfectantes no eliminan todos los tipos de microbios y pueden no funcionar bien cuando las manos están visiblemente sucias o grasosas. Lo mejor es usar agua y jabón cuando sea posible.",
      ),
    },
  ],
  visualAid: "handwashing-steps",
  keyPoints: LL(
    ["Wet, lather, scrub for at least 20 seconds, rinse, and dry.", "Clean water can be warm or cold.", "Use sanitizer with at least 60% alcohol if soap and water are not available."],
    ["Mojar, enjabonar, frotar al menos 20 segundos, enjuagar y secar.", "El agua limpia puede ser tibia o fría.", "Use un desinfectante con al menos 60 % de alcohol si no tiene agua y jabón."],
  ),
  relatedTerms: ["infection", "vaccine", "fever"],
  references: [R.cdcHandwashing, R.medlineHandwashing],
};

export default article;
