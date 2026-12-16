import type { Disparity } from "@/types/content";
import { L } from "../helpers";
import { R } from "../references";

export const disparities: Disparity[] = [
  {
    id: "food-insecurity",
    title: L("Food insecurity", "Inseguridad alimentaria"),
    body: L(
      "Food insecurity means not having reliable access to enough food for an active, healthy life. It is measured each year by the USDA. Food insecurity is associated with poorer health, but many factors — such as income, housing, and local food access — are involved together.",
      "La inseguridad alimentaria significa no tener acceso confiable a suficientes alimentos para una vida activa y saludable. El USDA la mide cada año. La inseguridad alimentaria se asocia con una peor salud, pero intervienen muchos factores a la vez, como los ingresos, la vivienda y el acceso local a alimentos.",
    ),
    references: [R.ersFoodSecurity, R.hp2030SDOH],
  },
  {
    id: "chronic-disease",
    title: L("Chronic disease", "Enfermedades crónicas"),
    body: L(
      "Chronic diseases such as heart disease, diabetes, and hypertension are leading causes of illness and death in the United States. Their burden is not shared equally across communities, reflecting differences in access to care, living conditions, and other social factors.",
      "Las enfermedades crónicas como las del corazón, la diabetes y la hipertensión son causas principales de enfermedad y muerte en Estados Unidos. Su carga no se reparte por igual entre las comunidades, lo que refleja diferencias en el acceso a la atención, las condiciones de vida y otros factores sociales.",
    ),
    references: [R.cdcChronic, R.nhanes],
  },
  {
    id: "healthcare-access",
    title: L("Healthcare accessibility", "Acceso a la atención médica"),
    body: L(
      "Access to care depends on insurance coverage, cost, transportation, clinic hours, and the availability of providers nearby. The Agency for Healthcare Research and Quality tracks differences in access and quality across populations each year.",
      "El acceso a la atención depende de la cobertura de seguro, el costo, el transporte, el horario de las clínicas y la disponibilidad de proveedores cercanos. La Agencia para la Investigación y la Calidad de la Atención Médica (AHRQ) da seguimiento cada año a las diferencias en acceso y calidad entre poblaciones.",
    ),
    references: [R.ahrqDisparities, R.hrsaFindCenter],
  },
  {
    id: "language-barriers",
    title: L("Language barriers", "Barreras de idioma"),
    body: L(
      "The U.S. Census Bureau collects data on languages spoken at home and English-speaking ability. People with limited English proficiency can face barriers to understanding health information and communicating with providers. Federal law generally requires language assistance in federally funded healthcare programs.",
      "La Oficina del Censo de EE. UU. recopila datos sobre los idiomas que se hablan en casa y la capacidad de hablar inglés. Las personas con dominio limitado del inglés pueden enfrentar barreras para entender la información de salud y comunicarse con sus proveedores. La ley federal por lo general exige asistencia lingüística en los programas de salud que reciben fondos federales.",
    ),
    references: [R.censusLanguage, R.hhsLEP, R.hp2030HealthLiteracy],
  },
  {
    id: "socioeconomic",
    title: L("Socioeconomic disparities", "Desigualdades socioeconómicas"),
    body: L(
      "Income, education, and employment are closely linked with health. These factors influence where people live, what food and care they can afford, and the stress they experience. Associations between income and health do not mean that one single factor explains the differences.",
      "Los ingresos, la educación y el empleo están estrechamente relacionados con la salud. Estos factores influyen en dónde vive la gente, qué alimentos y atención puede pagar y el estrés que vive. Las asociaciones entre ingresos y salud no significan que un solo factor explique las diferencias.",
    ),
    references: [R.hp2030SDOH, R.ahrqDisparities],
  },
  {
    id: "social-determinants",
    title: L("Social determinants of health", "Determinantes sociales de la salud"),
    body: L(
      "Healthy People 2030 defines social determinants of health as the conditions in the environments where people are born, live, learn, work, play, worship, and age that affect health. It groups them into five domains: economic stability, education access and quality, health care access and quality, neighborhood and built environment, and social and community context.",
      "Healthy People 2030 define los determinantes sociales de la salud como las condiciones de los entornos donde las personas nacen, viven, aprenden, trabajan, juegan, practican su fe y envejecen, que afectan su salud. Los agrupa en cinco áreas: estabilidad económica, acceso a la educación y su calidad, acceso a la atención médica y su calidad, vecindario y entorno construido, y contexto social y comunitario.",
    ),
    references: [R.hp2030SDOH],
  },
];
