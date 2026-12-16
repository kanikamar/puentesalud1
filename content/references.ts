import type { Reference } from "@/types/content";

/**
 * Shared registry of authoritative sources. Every URL here points to a public
 * page published by the named organization. Re-check links during each
 * scheduled content review (see README → Content governance).
 */
const ref = (organization: string, title: string, url: string, language: "en" | "es" = "en"): Reference => ({
  organization,
  title,
  url,
  language,
});

export const R = {
  // Cardiovascular
  medlineBP: ref("MedlinePlus (NIH/NLM)", "High Blood Pressure", "https://medlineplus.gov/highbloodpressure.html"),
  medlineBPes: ref("MedlinePlus (NIH/NLM)", "Presión arterial alta", "https://medlineplus.gov/spanish/highbloodpressure.html", "es"),
  nhlbiBP: ref("NIH / NHLBI", "High Blood Pressure", "https://www.nhlbi.nih.gov/health/high-blood-pressure"),
  cdcBP: ref("CDC", "About High Blood Pressure", "https://www.cdc.gov/high-blood-pressure/about/index.html"),
  ahaBPReadings: ref(
    "American Heart Association",
    "Understanding Blood Pressure Readings",
    "https://www.heart.org/en/health-topics/high-blood-pressure/understanding-blood-pressure-readings",
  ),
  // Diabetes
  niddkDiabetes: ref("NIH / NIDDK", "What Is Diabetes?", "https://www.niddk.nih.gov/health-information/diabetes/overview/what-is-diabetes"),
  niddkA1C: ref("NIH / NIDDK", "The A1C Test & Diabetes", "https://www.niddk.nih.gov/health-information/diagnostic-tests/a1c-test"),
  medlineDiabetes2: ref("MedlinePlus (NIH/NLM)", "Type 2 Diabetes", "https://medlineplus.gov/diabetestype2.html"),
  medlineDiabetes2es: ref("MedlinePlus (NIH/NLM)", "Diabetes tipo 2", "https://medlineplus.gov/spanish/diabetestype2.html", "es"),
  cdcPrediabetes: ref("CDC", "About Prediabetes", "https://www.cdc.gov/diabetes/prevention-type-2/prediabetes-prevent-type-2.html"),
  // Nutrition
  myPlate: ref("USDA", "MyPlate", "https://www.myplate.gov/"),
  dietaryGuidelines: ref("USDA & HHS", "Dietary Guidelines for Americans", "https://www.dietaryguidelines.gov/"),
  medlineNutrition: ref("MedlinePlus (NIH/NLM)", "Nutrition", "https://medlineplus.gov/nutrition.html"),
  // Mental health
  nimhDepression: ref("NIH / NIMH", "Depression", "https://www.nimh.nih.gov/health/topics/depression"),
  medlineDepression: ref("MedlinePlus (NIH/NLM)", "Depression", "https://medlineplus.gov/depression.html"),
  medlineDepressionEs: ref("MedlinePlus (NIH/NLM)", "Depresión", "https://medlineplus.gov/spanish/depression.html", "es"),
  lifeline988: ref("988 Suicide & Crisis Lifeline", "988 Lifeline", "https://988lifeline.org/"),
  lifeline988es: ref("988 Suicide & Crisis Lifeline", "Línea 988 de Prevención del Suicidio y Crisis", "https://988lifeline.org/es/home/", "es"),
  whoDepression: ref("WHO", "Depressive disorder (depression) — Fact sheet", "https://www.who.int/news-room/fact-sheets/detail/depression"),
  // Infectious diseases
  cdcHandwashing: ref("CDC", "About Handwashing", "https://www.cdc.gov/clean-hands/about/index.html"),
  medlineHandwashing: ref("MedlinePlus (NIH/NLM)", "Hand Washing", "https://medlineplus.gov/handwashing.html"),
  whoInfluenza: ref("WHO", "Influenza (seasonal) — Fact sheet", "https://www.who.int/news-room/fact-sheets/detail/influenza-(seasonal)"),
  // Reproductive health
  cdcFolicAcid: ref("CDC", "About Folic Acid", "https://www.cdc.gov/folic-acid/about/index.html"),
  medlineFolicAcid: ref("MedlinePlus (NIH/NLM)", "Folic Acid", "https://medlineplus.gov/folicacid.html"),
  medlineFolicAcidEs: ref("MedlinePlus (NIH/NLM)", "Ácido fólico", "https://medlineplus.gov/spanish/folicacid.html", "es"),
  medlinePrenatal: ref("MedlinePlus (NIH/NLM)", "Prenatal Care", "https://medlineplus.gov/prenatalcare.html"),
  // Preventive medicine
  uspstf: ref("U.S. Preventive Services Task Force", "Recommendations", "https://www.uspreventiveservicestaskforce.org/uspstf/recommendation-topics"),
  myHealthfinder: ref("HHS / ODPHP", "MyHealthfinder", "https://odphp.health.gov/myhealthfinder"),
  hcPreventive: ref("HealthCare.gov (CMS)", "Preventive care benefits for adults", "https://www.healthcare.gov/coverage/preventive-care-benefits/"),
  cdcVaccines: ref("CDC", "Vaccines & Immunizations", "https://www.cdc.gov/vaccines/index.html"),
  // Neurological health
  cdcStrokeSigns: ref("CDC", "Signs and Symptoms of Stroke", "https://www.cdc.gov/stroke/signs-symptoms/index.html"),
  nindsStroke: ref("NIH / NINDS", "Stroke", "https://www.ninds.nih.gov/health-information/disorders/stroke"),
  medlineStroke: ref("MedlinePlus (NIH/NLM)", "Stroke", "https://medlineplus.gov/stroke.html"),
  medlineStrokeEs: ref("MedlinePlus (NIH/NLM)", "Accidente cerebrovascular", "https://medlineplus.gov/spanish/stroke.html", "es"),
  // General medicine
  cdcAntibiotics: ref("CDC", "Antibiotic Prescribing and Use", "https://www.cdc.gov/antibiotic-use/index.html"),
  medlineAntibiotics: ref("MedlinePlus (NIH/NLM)", "Antibiotics", "https://medlineplus.gov/antibiotics.html"),
  medlineAntibioticsEs: ref("MedlinePlus (NIH/NLM)", "Antibióticos", "https://medlineplus.gov/spanish/antibiotics.html", "es"),
  whoAMR: ref("WHO", "Antimicrobial resistance — Fact sheet", "https://www.who.int/news-room/fact-sheets/detail/antimicrobial-resistance"),
  fdaMedicines: ref("FDA", "Buying & Using Medicine Safely", "https://www.fda.gov/drugs/resources-you-drugs/buying-using-medicine-safely"),
  medlineDrugInfo: ref("MedlinePlus (NIH/NLM)", "Drugs, Herbs and Supplements", "https://medlineplus.gov/druginformation.html"),
  medlineDrugInfoEs: ref("MedlinePlus (NIH/NLM)", "Medicinas, hierbas y suplementos", "https://medlineplus.gov/spanish/druginformation.html", "es"),
  // Healthcare system
  hcGlossary: ref("HealthCare.gov (CMS)", "Health insurance glossary", "https://www.healthcare.gov/glossary/"),
  hcGlossaryEs: ref("CuidadoDeSalud.gov (CMS)", "Glosario de seguros médicos", "https://www.cuidadodesalud.gov/es/glossary/", "es"),
  hcReferral: ref("HealthCare.gov (CMS)", "Referral — glossary", "https://www.healthcare.gov/glossary/referral/"),
  hhs1557: ref("HHS Office for Civil Rights", "Section 1557 of the Affordable Care Act", "https://www.hhs.gov/civil-rights/for-individuals/section-1557/index.html"),
  hhsLEP: ref("HHS Office for Civil Rights", "Limited English Proficiency (LEP)", "https://www.hhs.gov/civil-rights/for-individuals/special-topics/limited-english-proficiency/index.html"),
  lepGov: ref("U.S. Department of Justice", "LEP.gov — Limited English Proficiency", "https://www.lep.gov/"),
  ahrqQuestions: ref("AHRQ", "Questions To Ask Your Doctor", "https://www.ahrq.gov/questions/index.html"),
  medlineTalking: ref("MedlinePlus (NIH/NLM)", "Talking With Your Doctor", "https://medlineplus.gov/talkingwithyourdoctor.html"),
  medlineTalkingEs: ref("MedlinePlus (NIH/NLM)", "Cómo hablar con su médico", "https://medlineplus.gov/spanish/talkingwithyourdoctor.html", "es"),
  hrsaFindCenter: ref("HRSA", "Find a Health Center", "https://findahealthcenter.hrsa.gov/"),
  two11: ref("211 (United Way)", "211 — Get connected to local help", "https://www.211.org/"),
  medicaidGov: ref("CMS", "Medicaid", "https://www.medicaid.gov/"),
  // Public health / disparities
  hp2030SDOH: ref("HHS / ODPHP — Healthy People 2030", "Social Determinants of Health", "https://odphp.health.gov/healthypeople/priority-areas/social-determinants-health"),
  hp2030HealthLiteracy: ref("HHS / ODPHP — Healthy People 2030", "Health Literacy in Healthy People 2030", "https://odphp.health.gov/healthypeople/priority-areas/health-literacy-healthy-people-2030"),
  ersFoodSecurity: ref(
    "USDA Economic Research Service",
    "Food Security in the U.S. — Key Statistics & Graphics",
    "https://www.ers.usda.gov/topics/food-nutrition-assistance/food-security-in-the-us/key-statistics-graphics",
  ),
  censusLanguage: ref("U.S. Census Bureau", "Language Use", "https://www.census.gov/topics/population/language-use.html"),
  cdcChronic: ref("CDC", "About Chronic Diseases", "https://www.cdc.gov/chronic-disease/about/index.html"),
  ahrqDisparities: ref("AHRQ", "National Healthcare Quality and Disparities Reports", "https://www.ahrq.gov/research/findings/nhqrdr/index.html"),
  nchsDB360: ref(
    "CDC / NCHS",
    "NCHS Data Brief No. 360: Prevalence of Obesity and Severe Obesity Among Adults: United States, 2017–2018",
    "https://www.cdc.gov/nchs/products/databriefs/db360.htm",
  ),
  nchsDB364: ref(
    "CDC / NCHS",
    "NCHS Data Brief No. 364: Hypertension Prevalence Among Adults Aged 18 and Over: United States, 2017–2018",
    "https://www.cdc.gov/nchs/products/databriefs/db364.htm",
  ),
  nhanes: ref("CDC / NCHS", "National Health and Nutrition Examination Survey (NHANES)", "https://www.cdc.gov/nchs/nhanes/index.htm"),
} satisfies Record<string, Reference>;
