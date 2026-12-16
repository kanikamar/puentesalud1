import type { NavigationGuide } from "@/types/content";
import { L, LL } from "../helpers";
import { R } from "../references";

const base = { publishedAt: "2026-12-09", lastReviewedAt: "2026-12-16", reviewStatus: "sample-pending-review" as const };

export const guides: NavigationGuide[] = [
  {
    ...base,
    slug: "preparing-for-an-appointment",
    icon: "clipboard-list",
    title: L("Preparing for a Medical Appointment", "Cómo prepararse para una cita médica"),
    summary: L(
      "What to bring, what to write down, and how to make the most of a short visit.",
      "Qué llevar, qué anotar y cómo aprovechar al máximo una consulta corta.",
    ),
    steps: [
      {
        title: L("Confirm the details", "Confirme los detalles"),
        body: L(
          "Call ahead to confirm the date, time, and address. Ask if you need to arrive early, fast (not eat), or bring anything. If you need an interpreter, ask for one now.",
          "Llame antes para confirmar la fecha, la hora y la dirección. Pregunte si debe llegar temprano, estar en ayunas o llevar algo. Si necesita un intérprete, pídalo en ese momento.",
        ),
      },
      {
        title: L("Gather your documents", "Reúna sus documentos"),
        body: L(
          "Bring a photo ID if you have one, your insurance card (if you have insurance), and any referral forms.",
          "Lleve una identificación con foto si la tiene, su tarjeta del seguro (si tiene seguro) y cualquier formulario de referido.",
        ),
      },
      {
        title: L("List your medicines", "Haga una lista de sus medicamentos"),
        body: L(
          "Write down every medicine you take, including vitamins, supplements, and herbal or home remedies, with the dose. Or bring the bottles.",
          "Anote todos los medicamentos que toma, incluidos vitaminas, suplementos y remedios caseros o de hierbas, con la dosis. O lleve los frascos.",
        ),
      },
      {
        title: L("Describe your symptoms", "Describa sus síntomas"),
        body: L(
          "Write down what you feel, when it started, how often it happens, and what makes it better or worse.",
          "Anote lo que siente, cuándo empezó, con qué frecuencia ocurre y qué lo mejora o lo empeora.",
        ),
      },
      {
        title: L("Bring your top questions", "Lleve sus preguntas más importantes"),
        body: L(
          "Write your two or three most important questions at the top of your list so they get answered first.",
          "Escriba sus dos o tres preguntas más importantes al principio de la lista para que se respondan primero.",
        ),
      },
      {
        title: L("Before you leave", "Antes de irse"),
        body: L(
          "Repeat the plan back in your own words. Ask for written instructions and what to do if you have problems later.",
          "Repita el plan con sus propias palabras. Pida las instrucciones por escrito y qué hacer si tiene problemas después.",
        ),
      },
    ],
    terms: ["medical-history", "symptom", "dose", "interpreter", "primary-care-provider"],
    tips: LL(
      ["It is OK to bring a trusted adult with you for support.", "You can ask the provider to slow down or explain again."],
      ["Puede ir acompañado de un adulto de confianza para que le apoye.", "Puede pedirle al proveedor que hable más despacio o que le explique otra vez."],
    ),
    references: [R.medlineTalking, R.medlineTalkingEs, R.ahrqQuestions],
  },
  {
    ...base,
    slug: "health-insurance-terms",
    icon: "shield",
    title: L("Understanding Health Insurance Terms", "Cómo entender los términos del seguro médico"),
    summary: L(
      "Premium, deductible, copay, coinsurance, and network — explained in plain language.",
      "Prima, deducible, copago, coseguro y red, explicados en lenguaje sencillo.",
    ),
    steps: [
      {
        title: L("Premium: the monthly payment", "Prima: el pago mensual"),
        body: L(
          "The amount you pay every month to have insurance, even if you do not see a doctor.",
          "La cantidad que paga cada mes para tener seguro, aunque no vaya al médico.",
        ),
      },
      {
        title: L("Deductible: what you pay first", "Deducible: lo que paga primero"),
        body: L(
          "The amount you pay for covered services before your plan starts to pay. Many preventive services may be covered before you meet it.",
          "La cantidad que paga por servicios cubiertos antes de que su plan empiece a pagar. Muchos servicios preventivos pueden estar cubiertos antes de alcanzarlo.",
        ),
      },
      {
        title: L("Copay and coinsurance: your share", "Copago y coseguro: su parte"),
        body: L(
          "A copay is a fixed amount for a service. Coinsurance is a percentage of the cost. Your plan documents list these.",
          "El copago es una cantidad fija por un servicio. El coseguro es un porcentaje del costo. Los documentos de su plan indican estas cantidades.",
        ),
      },
      {
        title: L("Out-of-pocket maximum: your yearly limit", "Máximo de gastos de bolsillo: su límite anual"),
        body: L(
          "The most you pay for covered services in a plan year. After you reach it, the plan pays 100% of covered services.",
          "Lo máximo que paga por servicios cubiertos en un año del plan. Después de alcanzarlo, el plan paga el 100 % de los servicios cubiertos.",
        ),
      },
      {
        title: L("Network: where you get care", "Red: dónde recibe atención"),
        body: L(
          "In-network providers have a contract with your plan and usually cost less. Check your plan’s directory before you book.",
          "Los proveedores dentro de la red tienen contrato con su plan y por lo general cuestan menos. Revise el directorio de su plan antes de hacer una cita.",
        ),
      },
    ],
    terms: ["health-insurance", "premium", "deductible", "copay", "in-network"],
    tips: LL(
      [
        "Ask for the plan’s “Summary of Benefits and Coverage” (SBC) — every plan must provide one, and it uses standard terms.",
        "If you have questions about Medicaid or CHIP eligibility, contact your state Medicaid agency.",
      ],
      [
        "Pida el “Resumen de beneficios y cobertura” (SBC) del plan; todos los planes deben ofrecerlo y usa términos estándar.",
        "Si tiene preguntas sobre si califica para Medicaid o CHIP, comuníquese con la agencia de Medicaid de su estado.",
      ],
    ),
    references: [R.hcGlossary, R.hcGlossaryEs, R.medicaidGov],
  },
  {
    ...base,
    slug: "requesting-an-interpreter",
    icon: "languages",
    title: L("Requesting a Professional Medical Interpreter", "Cómo pedir un intérprete médico profesional"),
    summary: L(
      "You can ask for a qualified interpreter at no cost at most healthcare facilities. Here is how.",
      "En la mayoría de los centros de salud puede pedir un intérprete calificado sin costo. Así se hace.",
    ),
    steps: [
      {
        title: L("Know your rights", "Conozca sus derechos"),
        body: L(
          "Under federal civil-rights law, healthcare organizations that receive federal funding (for example, from Medicare or Medicaid) generally must provide language assistance, such as qualified interpreters, free of charge.",
          "Según las leyes federales de derechos civiles, las organizaciones de salud que reciben fondos federales (por ejemplo, de Medicare o Medicaid) por lo general deben ofrecer asistencia lingüística, como intérpretes calificados, de forma gratuita.",
        ),
      },
      {
        title: L("Ask when you schedule", "Pídalo al hacer la cita"),
        body: L(
          "Say: “I need a Spanish interpreter for my appointment.” Ask that your language preference be noted in your record.",
          "Diga: “Necesito un intérprete de español para mi cita” (“I need a Spanish interpreter for my appointment”). Pida que anoten su idioma preferido en su expediente.",
        ),
      },
      {
        title: L("Ask again when you arrive", "Vuelva a pedirlo al llegar"),
        body: L(
          "Interpreters may be in person, by video, or by phone. If no one offers, ask the front desk or your nurse.",
          "Los intérpretes pueden estar en persona, por video o por teléfono. Si nadie se lo ofrece, pídalo en la recepción o a su enfermera.",
        ),
      },
      {
        title: L("Avoid using children as interpreters", "Evite usar a niños como intérpretes"),
        body: L(
          "Family members, and especially children, may not know medical words and may feel pressure. You have the right to a qualified interpreter.",
          "Los familiares, y en especial los niños, pueden no conocer las palabras médicas y pueden sentirse presionados. Usted tiene derecho a un intérprete calificado.",
        ),
      },
      {
        title: L("Ask for translated documents", "Pida documentos traducidos"),
        body: L(
          "Ask whether important documents — such as consent forms and discharge instructions — are available in Spanish.",
          "Pregunte si los documentos importantes, como los formularios de consentimiento y las instrucciones al salir del hospital, están disponibles en español.",
        ),
      },
      {
        title: L("If you are denied", "Si se lo niegan"),
        body: L(
          "Ask to speak with the patient advocate or the facility’s language-access coordinator. You may also file a complaint with the HHS Office for Civil Rights.",
          "Pida hablar con el defensor del paciente o con el coordinador de acceso lingüístico del centro. También puede presentar una queja ante la Oficina de Derechos Civiles del HHS.",
        ),
      },
    ],
    terms: ["interpreter", "informed-consent", "medical-history"],
    tips: LL(
      ["Ask the interpreter to interpret everything said in the room.", "If you do not understand, say so — the interpreter can ask the provider to explain."],
      ["Pídale al intérprete que interprete todo lo que se diga en la sala.", "Si no entiende, dígalo; el intérprete puede pedirle al proveedor que lo explique."],
    ),
    references: [R.hhs1557, R.hhsLEP, R.lepGov],
  },
  {
    ...base,
    slug: "understanding-referrals",
    icon: "arrow-right-left",
    title: L("Understanding Referrals", "Cómo entender los referidos"),
    summary: L(
      "When you need a referral to see a specialist, and how to keep it from getting lost.",
      "Cuándo necesita un referido para ver a un especialista y cómo evitar que se pierda.",
    ),
    steps: [
      {
        title: L("Check whether your plan requires one", "Verifique si su plan lo exige"),
        body: L(
          "Some plans (often HMOs) require a referral from your primary care provider before you see a specialist. Call the number on your insurance card to ask.",
          "Algunos planes (a menudo los HMO) exigen un referido de su proveedor de atención primaria antes de ver a un especialista. Llame al número de su tarjeta del seguro para preguntar.",
        ),
      },
      {
        title: L("Ask your primary care provider", "Pídaselo a su proveedor de atención primaria"),
        body: L(
          "Ask why you need the specialist, what kind of specialist, and whether the referral is urgent.",
          "Pregunte por qué necesita al especialista, qué tipo de especialista y si el referido es urgente.",
        ),
      },
      {
        title: L("Get the details", "Obtenga los detalles"),
        body: L(
          "Write down the specialist’s name, phone number, and whether they are in your plan’s network. Ask if the office will send the referral or if you must schedule.",
          "Anote el nombre del especialista, su número de teléfono y si está dentro de la red de su plan. Pregunte si la oficina enviará el referido o si usted debe hacer la cita.",
        ),
      },
      {
        title: L("Follow up", "Haga seguimiento"),
        body: L(
          "If you do not hear from the specialist within the expected time, call both offices. Referrals can expire, so check the dates.",
          "Si el especialista no se comunica con usted en el tiempo esperado, llame a ambas oficinas. Los referidos pueden vencer, así que revise las fechas.",
        ),
      },
    ],
    terms: ["referral", "specialist", "primary-care-provider", "in-network"],
    references: [R.hcReferral, R.hcGlossaryEs],
  },
  {
    ...base,
    slug: "understanding-prescriptions",
    icon: "pill",
    title: L("Understanding Prescriptions", "Cómo entender las recetas médicas"),
    summary: L(
      "How to read a prescription label, take medicine safely, and ask your pharmacist for help.",
      "Cómo leer la etiqueta de una receta, tomar los medicamentos de forma segura y pedir ayuda al farmacéutico.",
    ),
    steps: [
      {
        title: L("Ask about each new medicine", "Pregunte por cada medicamento nuevo"),
        body: L(
          "Ask: What is it for? How and when do I take it? For how long? What side effects should I watch for?",
          "Pregunte: ¿Para qué es? ¿Cómo y cuándo lo tomo? ¿Por cuánto tiempo? ¿Qué efectos secundarios debo vigilar?",
        ),
      },
      {
        title: L("Request a label in Spanish", "Pida la etiqueta en español"),
        body: L(
          "Many pharmacies can print labels and information sheets in Spanish. Ask when you drop off or pick up your prescription.",
          "Muchas farmacias pueden imprimir etiquetas y hojas de información en español. Pregunte al dejar o recoger su receta.",
        ),
      },
      {
        title: L("Read the label carefully", "Lea la etiqueta con cuidado"),
        body: L(
          "Check your name, the medicine name, the dose, and how often to take it. Be careful: the English word “once” means one time, not eleven.",
          "Revise su nombre, el nombre del medicamento, la dosis y la frecuencia. Cuidado: en inglés, “once” significa “una vez”, no el número once.",
        ),
      },
      {
        title: L("Measure correctly", "Mida correctamente"),
        body: L(
          "Use the measuring cup or syringe that comes with liquid medicines — not a kitchen spoon.",
          "Use el vasito o la jeringa que vienen con los medicamentos líquidos, no una cuchara de cocina.",
        ),
      },
      {
        title: L("Keep an up-to-date list", "Mantenga una lista actualizada"),
        body: L(
          "Keep a list of all your medicines and share it at every visit. Ask before combining medicines, supplements, or herbal remedies.",
          "Mantenga una lista de todos sus medicamentos y compártala en cada consulta. Pregunte antes de combinar medicamentos, suplementos o remedios de hierbas.",
        ),
      },
    ],
    terms: ["prescription", "dose", "side-effect", "generic-drug", "pharmacist"],
    tips: LL(
      ["Ask whether a generic version is available — it may cost less.", "Do not stop a medicine without talking to your provider."],
      ["Pregunte si hay una versión genérica; puede costar menos.", "No deje un medicamento sin hablar con su proveedor."],
    ),
    references: [R.fdaMedicines, R.medlineDrugInfo, R.medlineDrugInfoEs],
  },
  {
    ...base,
    slug: "questions-for-your-provider",
    icon: "message-circle-question",
    title: L("Preparing Questions for Your Healthcare Provider", "Cómo preparar preguntas para su proveedor de salud"),
    summary: L(
      "Simple questions that help you understand a diagnosis, test, or treatment.",
      "Preguntas sencillas que le ayudan a entender un diagnóstico, una prueba o un tratamiento.",
    ),
    steps: [
      {
        title: L("About a diagnosis", "Sobre un diagnóstico"),
        body: L(
          "What is my main problem? What caused it? Is it short-term or long-term? Where can I learn more?",
          "¿Cuál es mi problema principal? ¿Qué lo causó? ¿Es de corto o de largo plazo? ¿Dónde puedo aprender más?",
        ),
      },
      {
        title: L("About a test", "Sobre una prueba"),
        body: L(
          "Why do I need this test? How do I prepare? When and how will I get the results?",
          "¿Por qué necesito esta prueba? ¿Cómo me preparo? ¿Cuándo y cómo recibiré los resultados?",
        ),
      },
      {
        title: L("About a treatment", "Sobre un tratamiento"),
        body: L(
          "What are my options? What are the benefits and risks of each? What happens if I wait?",
          "¿Cuáles son mis opciones? ¿Cuáles son los beneficios y riesgos de cada una? ¿Qué pasa si espero?",
        ),
      },
      {
        title: L("Check your understanding", "Confirme que entendió"),
        body: L(
          "Use the “teach-back” method: explain the plan in your own words and ask, “Did I understand correctly?”",
          "Use el método de “repetir lo aprendido”: explique el plan con sus propias palabras y pregunte: “¿Entendí bien?”",
        ),
      },
    ],
    terms: ["diagnosis", "informed-consent", "screening"],
    references: [R.ahrqQuestions, R.medlineTalking, R.medlineTalkingEs],
  },
  {
    ...base,
    slug: "understanding-preventive-screenings",
    icon: "shield-check",
    title: L("Understanding Preventive Screenings", "Cómo entender las pruebas preventivas"),
    summary: L(
      "How to find out which screenings and vaccines are recommended for you.",
      "Cómo saber qué pruebas de detección y vacunas se recomiendan para usted.",
    ),
    steps: [
      {
        title: L("Use a trusted tool", "Use una herramienta confiable"),
        body: L(
          "MyHealthfinder, from the U.S. Department of Health and Human Services, suggests screenings and vaccines based on your age and sex.",
          "MyHealthfinder, del Departamento de Salud y Servicios Humanos de EE. UU., sugiere pruebas de detección y vacunas según su edad y sexo.",
        ),
      },
      {
        title: L("Share your family history", "Comparta sus antecedentes familiares"),
        body: L(
          "Tell your provider about conditions in your parents, brothers, and sisters. Family history can change which screenings are recommended.",
          "Hable con su proveedor sobre las condiciones de salud de sus padres y hermanos. Los antecedentes familiares pueden cambiar las pruebas recomendadas.",
        ),
      },
      {
        title: L("Check your coverage", "Revise su cobertura"),
        body: L(
          "Most health plans must cover many preventive services without a copay when you use an in-network provider. Ask your plan which services are covered.",
          "La mayoría de los planes de salud deben cubrir muchos servicios preventivos sin copago cuando usa un proveedor de la red. Pregúntele a su plan qué servicios están cubiertos.",
        ),
      },
      {
        title: L("Ask about results", "Pregunte por los resultados"),
        body: L(
          "Ask when you will get results and what the next step is if a result is abnormal. Do not assume “no news is good news.”",
          "Pregunte cuándo recibirá los resultados y cuál es el siguiente paso si un resultado es anormal. No suponga que “si no le llaman, todo está bien”.",
        ),
      },
    ],
    terms: ["screening", "mammogram", "vaccine", "medical-history", "in-network"],
    references: [R.myHealthfinder, R.hcPreventive, R.uspstf],
  },
  {
    ...base,
    slug: "community-health-resources",
    icon: "map-pin",
    title: L("Accessing Community Health Resources", "Cómo acceder a recursos de salud en la comunidad"),
    summary: L(
      "Low-cost clinics, community health centers, and local help lines — including options if you are uninsured.",
      "Clínicas de bajo costo, centros de salud comunitarios y líneas de ayuda locales, incluidas opciones si no tiene seguro.",
    ),
    steps: [
      {
        title: L("Find a community health center", "Busque un centro de salud comunitario"),
        body: L(
          "HRSA-funded health centers provide care on a sliding fee scale based on income, whether or not you have insurance. Use the HRSA “Find a Health Center” tool.",
          "Los centros de salud financiados por la HRSA ofrecen atención con tarifas según sus ingresos (escala móvil), tenga o no seguro. Use la herramienta “Find a Health Center” de la HRSA.",
        ),
      },
      {
        title: L("Call or text 211", "Llame o envíe un mensaje al 211"),
        body: L(
          "211 connects people with local services such as food, housing, transportation, and health programs. Help is available in Spanish in many areas.",
          "El 211 conecta a las personas con servicios locales como alimentos, vivienda, transporte y programas de salud. En muchas áreas hay ayuda en español.",
        ),
      },
      {
        title: L("Check public coverage", "Infórmese sobre la cobertura pública"),
        body: L(
          "Medicaid and the Children’s Health Insurance Program (CHIP) provide coverage to eligible people. Rules vary by state.",
          "Medicaid y el Programa de Seguro Médico para Niños (CHIP) ofrecen cobertura a las personas que califican. Las reglas varían según el estado.",
        ),
      },
      {
        title: L("Know where to go", "Sepa a dónde ir"),
        body: L(
          "For emergencies, call 911 or go to an emergency room. For mental health crises, call or text 988. For non-urgent care, contact a clinic or your primary care provider.",
          "En una emergencia, llame al 911 o vaya a una sala de emergencias. En una crisis de salud mental, llame o envíe un mensaje al 988. Para atención que no es urgente, comuníquese con una clínica o con su proveedor de atención primaria.",
        ),
      },
    ],
    terms: ["health-insurance", "primary-care-provider", "emergency-room"],
    references: [R.hrsaFindCenter, R.two11, R.medicaidGov, R.lifeline988],
  },
];
