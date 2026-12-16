import type { Article } from "@/types/content";
import { L, LL } from "../helpers";
import { R } from "../references";

const article: Article = {
  slug: "building-a-balanced-plate",
  category: "nutrition",
  featured: true,
  publishedAt: "2026-12-10",
  lastReviewedAt: "2026-12-16",
  reviewStatus: "sample-pending-review",
  readingMinutes: 4,
  languages: ["en", "es"],
  title: L("Building a Balanced Plate", "Cómo armar un plato balanceado"),
  summary: L(
    "A simple way to plan meals using the USDA MyPlate model — with room for the foods and traditions you already enjoy.",
    "Una forma sencilla de planear las comidas con el modelo MyPlate (MiPlato) del USDA, con espacio para los alimentos y las tradiciones que ya disfruta.",
  ),
  plainLanguage: LL(
    [
      "MyPlate is a visual guide from the U.S. Department of Agriculture (USDA). It shows the five food groups: fruits, vegetables, grains, protein foods, and dairy.",
      "A simple tip from MyPlate is to make half your plate fruits and vegetables. The other half is shared between grains and protein foods. MyPlate also suggests making at least half of your grains whole grains.",
      "Fresh, frozen, canned, and dried fruits and vegetables can all count toward your food groups. Healthy eating can include the foods of every culture.",
    ],
    [
      "MyPlate (MiPlato) es una guía visual del Departamento de Agricultura de EE. UU. (USDA). Muestra los cinco grupos de alimentos: frutas, verduras, granos, proteínas y lácteos.",
      "Un consejo sencillo de MyPlate es llenar la mitad del plato con frutas y verduras. La otra mitad se reparte entre granos y proteínas. MyPlate también sugiere que al menos la mitad de los granos sean integrales.",
      "Las frutas y verduras frescas, congeladas, enlatadas y secas pueden contar dentro de sus grupos de alimentos. Una alimentación saludable puede incluir las comidas de cualquier cultura.",
    ],
  ),
  clinicalDefinition: L(
    "A healthy dietary pattern is the combination of foods and beverages a person eats over time that meets nutrient needs within calorie limits. Federal guidance, summarized by MyPlate, emphasizes vegetables, fruits, whole grains, a variety of protein foods, and dairy or fortified alternatives, while limiting added sugars, saturated fat, and sodium.",
    "Un patrón de alimentación saludable es la combinación de alimentos y bebidas que una persona consume a lo largo del tiempo y que cubre sus necesidades de nutrientes dentro de sus límites de calorías. Las recomendaciones federales, resumidas en MyPlate, dan prioridad a las verduras, las frutas, los granos integrales, una variedad de proteínas y los lácteos o sus alternativas fortificadas, y recomiendan limitar los azúcares añadidos, las grasas saturadas y el sodio.",
  ),
  whyItMatters: LL(
    [
      "Eating patterns over a lifetime affect the risk of chronic conditions such as heart disease and type 2 diabetes.",
      "A visual guide is easy to remember and works for many kinds of meals.",
      "Small, realistic changes are easier to keep over time than strict rules.",
    ],
    [
      "Los hábitos de alimentación a lo largo de la vida influyen en el riesgo de enfermedades crónicas como las enfermedades del corazón y la diabetes tipo 2.",
      "Una guía visual es fácil de recordar y funciona con muchos tipos de comidas.",
      "Los cambios pequeños y realistas son más fáciles de mantener que las reglas estrictas.",
    ],
  ),
  misconceptions: [
    {
      myth: L(
        "“Eating healthy means giving up my family’s traditional foods.”",
        "“Comer saludable significa dejar las comidas tradicionales de mi familia.”",
      ),
      fact: L(
        "Many traditional dishes already include vegetables, beans, and whole grains. You can adjust portions and ingredients instead of giving them up.",
        "Muchos platillos tradicionales ya incluyen verduras, frijoles y granos integrales. Puede ajustar las porciones y los ingredientes en lugar de dejarlos.",
      ),
    },
    {
      myth: L("“Frozen and canned vegetables are not nutritious.”", "“Las verduras congeladas y enlatadas no son nutritivas.”"),
      fact: L(
        "MyPlate counts fresh, frozen, and canned vegetables. For canned foods, look for options labeled “low sodium” or “no salt added.”",
        "MyPlate cuenta las verduras frescas, congeladas y enlatadas. En los productos enlatados, busque opciones con la etiqueta “bajo en sodio” o “sin sal añadida”.",
      ),
    },
  ],
  visualAid: "healthy-plate",
  keyPoints: LL(
    [
      "Make half your plate fruits and vegetables.",
      "Make at least half your grains whole grains.",
      "Vary your protein foods, including beans, fish, poultry, eggs, and nuts.",
      "Fresh, frozen, and canned produce all count.",
    ],
    [
      "Llene la mitad del plato con frutas y verduras.",
      "Procure que al menos la mitad de sus granos sean integrales.",
      "Varíe sus proteínas: frijoles, pescado, pollo, huevos y nueces.",
      "Las frutas y verduras frescas, congeladas y enlatadas cuentan.",
    ],
  ),
  relatedTerms: ["sodium", "cholesterol", "blood-glucose"],
  references: [R.myPlate, R.dietaryGuidelines, R.medlineNutrition],
};

export default article;
