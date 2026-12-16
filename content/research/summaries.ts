import type { ResearchSummary } from "@/types/content";
import { L, LL } from "../helpers";

const base = { publishedAt: "2026-12-11", lastReviewedAt: "2026-12-16", reviewStatus: "sample-pending-review" as const };

export const researchSummaries: ResearchSummary[] = [
  {
    ...base,
    slug: "diabetes-prevention-program",
    topic: "chronic-disease",
    title: L(
      "Can lifestyle changes prevent type 2 diabetes? The Diabetes Prevention Program",
      "¿Pueden los cambios en el estilo de vida prevenir la diabetes tipo 2? El Programa de Prevención de la Diabetes",
    ),
    plainSummary: L(
      "A large U.S. clinical trial tested whether a structured lifestyle program or the medicine metformin could lower the chance that adults with elevated blood sugar would develop type 2 diabetes.",
      "Un gran ensayo clínico en EE. UU. evaluó si un programa estructurado de estilo de vida o el medicamento metformina podían reducir la probabilidad de que adultos con glucosa elevada desarrollaran diabetes tipo 2.",
    ),
    researchQuestion: L(
      "Compared with placebo, does an intensive lifestyle intervention or metformin reduce the incidence of type 2 diabetes in adults at high risk?",
      "En comparación con un placebo, ¿una intervención intensiva en el estilo de vida o la metformina reducen la aparición de diabetes tipo 2 en adultos con alto riesgo?",
    ),
    studyDesign: L(
      "Randomized controlled trial at 27 U.S. centers. 3,234 adults with elevated fasting and post-load glucose (and without diabetes) were randomly assigned to placebo, metformin, or a lifestyle program aiming for at least 7% weight loss and 150 minutes of physical activity per week. Average follow-up was 2.8 years.",
      "Ensayo controlado aleatorizado en 27 centros de EE. UU. Se asignó al azar a 3,234 adultos con glucosa elevada en ayunas y después de una carga de glucosa (y sin diabetes) a un placebo, a metformina o a un programa de estilo de vida con la meta de perder al menos 7 % del peso y hacer 150 minutos de actividad física por semana. El seguimiento promedio fue de 2.8 años.",
    ),
    findings: LL(
      [
        "The lifestyle program reduced the incidence of type 2 diabetes by 58% compared with placebo.",
        "Metformin reduced the incidence by 31% compared with placebo.",
        "The lifestyle program was significantly more effective than metformin in this study population.",
      ],
      [
        "El programa de estilo de vida redujo la aparición de diabetes tipo 2 en un 58 % en comparación con el placebo.",
        "La metformina redujo la aparición en un 31 % en comparación con el placebo.",
        "En esta población de estudio, el programa de estilo de vida fue significativamente más eficaz que la metformina.",
      ],
    ),
    limitations: LL(
      [
        "Participants were volunteers who met specific eligibility criteria, which may limit how well results apply to everyone.",
        "The lifestyle program was intensive and individually delivered; real-world programs may differ in cost and reach.",
        "The main results cover about three years; longer-term effects were studied separately in follow-up research.",
      ],
      [
        "Los participantes eran voluntarios que cumplían criterios específicos, lo que puede limitar cuánto se aplican los resultados a todas las personas.",
        "El programa de estilo de vida era intensivo e individual; los programas en la vida real pueden variar en costo y alcance.",
        "Los resultados principales abarcan unos tres años; los efectos a largo plazo se estudiaron por separado en investigaciones de seguimiento.",
      ],
    ),
    implications: LL(
      [
        "Identifying prediabetes creates an opportunity for prevention.",
        "This trial helped inform the CDC-recognized National Diabetes Prevention Program lifestyle change programs.",
        "Access, cost, and language availability affect who can benefit from prevention programs.",
      ],
      [
        "Detectar la prediabetes crea una oportunidad para la prevención.",
        "Este ensayo ayudó a dar forma a los programas de cambio de estilo de vida del Programa Nacional de Prevención de la Diabetes reconocido por los CDC.",
        "El acceso, el costo y la disponibilidad en otros idiomas influyen en quién puede beneficiarse de los programas de prevención.",
      ],
    ),
    causalityNote: L(
      "Because participants were randomly assigned, differences between groups can be attributed to the interventions with reasonable confidence — for people similar to those in the trial. It does not show that every individual will have the same result.",
      "Como los participantes se asignaron al azar, las diferencias entre los grupos pueden atribuirse a las intervenciones con razonable confianza, para personas similares a las del ensayo. No demuestra que todas las personas vayan a tener el mismo resultado.",
    ),
    citation: {
      organization: "New England Journal of Medicine",
      authors: "Knowler WC, Barrett-Connor E, Fowler SE, et al.; Diabetes Prevention Program Research Group",
      title: "Reduction in the incidence of type 2 diabetes with lifestyle intervention or metformin",
      journal: "N Engl J Med. 2002;346(6):393–403",
      year: 2002,
      doi: "10.1056/NEJMoa012512",
      url: "https://doi.org/10.1056/NEJMoa012512",
      language: "en",
    },
  },
  {
    ...base,
    slug: "oregon-health-insurance-experiment",
    topic: "healthcare-access",
    title: L(
      "What happens when people gain health insurance? The Oregon Health Insurance Experiment",
      "¿Qué pasa cuando las personas obtienen seguro médico? El Experimento del Seguro Médico de Oregón",
    ),
    plainSummary: L(
      "In 2008, Oregon used a lottery to offer Medicaid to a limited number of low-income adults. Researchers compared people selected by the lottery with those who were not.",
      "En 2008, Oregón usó una lotería para ofrecer Medicaid a un número limitado de adultos de bajos ingresos. Los investigadores compararon a las personas seleccionadas en la lotería con las que no lo fueron.",
    ),
    researchQuestion: L(
      "What are the effects of Medicaid coverage on health care use, physical and mental health, and financial strain among low-income, uninsured adults?",
      "¿Qué efectos tiene la cobertura de Medicaid en el uso de servicios de salud, la salud física y mental y las dificultades económicas de adultos de bajos ingresos sin seguro?",
    ),
    studyDesign: L(
      "Randomized natural experiment using Oregon’s 2008 Medicaid lottery. About two years after the lottery, researchers conducted in-person interviews, physical measurements, and blood tests with roughly 12,000 adults in the Portland area.",
      "Experimento natural aleatorizado basado en la lotería de Medicaid de Oregón de 2008. Unos dos años después de la lotería, los investigadores hicieron entrevistas en persona, mediciones físicas y análisis de sangre a cerca de 12,000 adultos del área de Portland.",
    ),
    findings: LL(
      [
        "Medicaid coverage increased the use of health care services, including preventive care.",
        "Coverage increased the diagnosis of diabetes and the use of diabetes medicine.",
        "Coverage lowered rates of depression and reduced financial strain from medical bills.",
        "The study did not find statistically significant improvements in measured blood pressure, cholesterol, or A1C over about two years.",
      ],
      [
        "La cobertura de Medicaid aumentó el uso de servicios de salud, incluida la atención preventiva.",
        "La cobertura aumentó el diagnóstico de diabetes y el uso de medicamentos para la diabetes.",
        "La cobertura redujo las tasas de depresión y las dificultades económicas por facturas médicas.",
        "El estudio no encontró mejoras estadísticamente significativas en la presión arterial, el colesterol o la A1C medidos en unos dos años.",
      ],
    ),
    limitations: LL(
      [
        "The study covered one state and one metropolitan area, and a specific low-income adult population.",
        "Two years may be too short to detect changes in some physical health outcomes.",
        "Not everyone selected in the lottery enrolled, which researchers accounted for statistically but which reduces precision.",
      ],
      [
        "El estudio abarcó un estado, un área metropolitana y una población específica de adultos de bajos ingresos.",
        "Dos años pueden ser muy poco tiempo para detectar cambios en algunos resultados de salud física.",
        "No todas las personas seleccionadas en la lotería se inscribieron; los investigadores lo tomaron en cuenta en el análisis, pero esto reduce la precisión.",
      ],
    ),
    implications: LL(
      [
        "Health insurance can improve access to care, mental health, and financial security.",
        "“No significant effect found” is not the same as “no effect” — it may reflect study length or size.",
        "Coverage is one factor among many that shape health outcomes.",
      ],
      [
        "El seguro médico puede mejorar el acceso a la atención, la salud mental y la seguridad económica.",
        "“No se encontró un efecto significativo” no es lo mismo que “no hay efecto”; puede deberse a la duración o al tamaño del estudio.",
        "La cobertura es uno de muchos factores que influyen en la salud.",
      ],
    ),
    causalityNote: L(
      "Because the lottery assigned the opportunity for coverage at random, this study can estimate causal effects of Medicaid for this population. Results may differ in other states, time periods, or groups.",
      "Como la lotería asignó al azar la oportunidad de tener cobertura, este estudio puede estimar efectos causales de Medicaid en esta población. Los resultados pueden ser distintos en otros estados, épocas o grupos.",
    ),
    citation: {
      organization: "New England Journal of Medicine",
      authors: "Baicker K, Taubman SL, Allen HL, et al.; Oregon Health Study Group",
      title: "The Oregon Experiment — Effects of Medicaid on Clinical Outcomes",
      journal: "N Engl J Med. 2013;368(18):1713–1722",
      year: 2013,
      doi: "10.1056/NEJMsa1212321",
      url: "https://doi.org/10.1056/NEJMsa1212321",
      language: "en",
    },
  },
  {
    ...base,
    slug: "medical-interpreters-and-quality-of-care",
    topic: "language-barriers",
    title: L(
      "Do professional medical interpreters improve care? A systematic review",
      "¿Mejoran la atención los intérpretes médicos profesionales? Una revisión sistemática",
    ),
    plainSummary: L(
      "A researcher gathered and evaluated published studies on how interpreter services affect the quality of care for patients with limited English proficiency (LEP).",
      "Un investigador reunió y evaluó estudios publicados sobre cómo los servicios de interpretación afectan la calidad de la atención de pacientes con dominio limitado del inglés.",
    ),
    researchQuestion: L(
      "What is the impact of medical interpreter services on the quality of health care for patients with limited English proficiency?",
      "¿Qué impacto tienen los servicios de interpretación médica en la calidad de la atención de pacientes con dominio limitado del inglés?",
    ),
    studyDesign: L(
      "Systematic review of published studies on interpreter use, patient satisfaction, comprehension, errors, and clinical care. Most included studies were observational.",
      "Revisión sistemática de estudios publicados sobre el uso de intérpretes, la satisfacción de los pacientes, la comprensión, los errores y la atención clínica. La mayoría de los estudios incluidos eran observacionales.",
    ),
    findings: LL(
      [
        "Across the reviewed studies, LEP patients who needed but did not get interpreters tended to have lower comprehension and lower-quality care.",
        "Use of trained professional interpreters was associated with better clinical care than use of untrained (ad hoc) interpreters, such as family members.",
        "Ad hoc interpreters were more likely to make errors with potential clinical consequences.",
      ],
      [
        "En los estudios revisados, los pacientes con dominio limitado del inglés que necesitaban intérprete pero no lo recibieron tendieron a tener menor comprensión y una atención de menor calidad.",
        "El uso de intérpretes profesionales capacitados se asoció con una mejor atención clínica que el uso de intérpretes sin capacitación (improvisados), como familiares.",
        "Los intérpretes improvisados tuvieron más probabilidad de cometer errores con posibles consecuencias clínicas.",
      ],
    ),
    limitations: LL(
      [
        "Most included studies were observational, so they show associations rather than proof of cause and effect.",
        "Studies varied in size, setting, and quality, and many are now more than two decades old.",
        "Interpreter technology (video and phone) has changed since many of the studies were done.",
      ],
      [
        "La mayoría de los estudios incluidos eran observacionales, por lo que muestran asociaciones y no prueban causa y efecto.",
        "Los estudios variaron en tamaño, entorno y calidad, y muchos tienen ya más de dos décadas.",
        "La tecnología de interpretación (video y teléfono) ha cambiado desde que se hicieron muchos de estos estudios.",
      ],
    ),
    implications: LL(
      [
        "Access to qualified interpreters is an important part of high-quality care for LEP patients.",
        "Relying on family members or children to interpret carries risks.",
        "More rigorous, up-to-date research would strengthen the evidence base.",
      ],
      [
        "El acceso a intérpretes calificados es una parte importante de una atención de calidad para pacientes con dominio limitado del inglés.",
        "Depender de familiares o niños para interpretar conlleva riesgos.",
        "Investigaciones más rigurosas y actualizadas fortalecerían la evidencia.",
      ],
    ),
    causalityNote: L(
      "This review mostly summarizes observational studies. It shows consistent associations between professional interpretation and better care, but it cannot prove that interpreters alone caused the differences — other factors may also play a role.",
      "Esta revisión resume sobre todo estudios observacionales. Muestra asociaciones consistentes entre la interpretación profesional y una mejor atención, pero no puede demostrar que los intérpretes por sí solos causaron las diferencias; otros factores también pueden influir.",
    ),
    citation: {
      organization: "Medical Care Research and Review",
      authors: "Flores G",
      title: "The impact of medical interpreter services on the quality of health care: a systematic review",
      journal: "Med Care Res Rev. 2005;62(3):255–299",
      year: 2005,
      doi: "10.1177/1077558705275416",
      url: "https://doi.org/10.1177/1077558705275416",
      language: "en",
    },
  },
];
