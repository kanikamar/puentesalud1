import type { LocalizedText } from "@/types/content";
import type { PolicySlug } from "@/lib/navigation";
import { L } from "./helpers";

export interface PolicySection {
  heading: LocalizedText;
  body: LocalizedText[];
}

export const policies: Record<PolicySlug, { updated: string; sections: PolicySection[] }> = {
  disclaimer: {
    updated: "2026-12-16",
    sections: [
      {
        heading: L("Educational purpose", "Propósito educativo"),
        body: [
          L(
            "Puente Salud provides general health information for educational purposes only. It is not medical advice, and it does not diagnose, treat, or recommend treatment for any individual.",
            "Puente Salud ofrece información general de salud solo con fines educativos. No es consejo médico y no diagnostica, trata ni recomienda tratamientos para ninguna persona.",
          ),
          L(
            "Always talk with a qualified healthcare professional about your own health, symptoms, medicines, or treatment. Never delay or ignore professional medical advice because of something you read on this site.",
            "Hable siempre con un profesional de salud calificado sobre su propia salud, síntomas, medicamentos o tratamiento. Nunca retrase ni ignore el consejo médico profesional por algo que haya leído en este sitio.",
          ),
        ],
      },
      {
        heading: L("Emergencies", "Emergencias"),
        body: [
          L(
            "If you think you have a medical emergency, call 911 (in the United States) or go to the nearest emergency room. For a mental health crisis, call or text 988.",
            "Si cree que tiene una emergencia médica, llame al 911 (en Estados Unidos) o vaya a la sala de emergencias más cercana. En una crisis de salud mental, llame o envíe un mensaje de texto al 988.",
          ),
        ],
      },
      {
        heading: L("Content status and sources", "Estado del contenido y fuentes"),
        body: [
          L(
            "Each page shows its publication date, last-reviewed date, and review status. Content labeled “sample · pending medical & linguistic review” has not yet been reviewed by a clinician or a medical translator. All claims link to their original sources, which should be considered the authoritative version.",
            "Cada página muestra su fecha de publicación, su fecha de última revisión y su estado de revisión. El contenido marcado como “muestra · pendiente de revisión médica y lingüística” todavía no ha sido revisado por un profesional clínico ni por un traductor médico. Todas las afirmaciones enlazan a sus fuentes originales, que deben considerarse la versión autorizada.",
          ),
          L(
            "Translations are written to preserve meaning, but they are not a substitute for a qualified medical interpreter during care.",
            "Las traducciones buscan conservar el significado, pero no sustituyen a un intérprete médico calificado durante la atención.",
          ),
        ],
      },
      {
        heading: L("External links", "Enlaces externos"),
        body: [
          L(
            "We link to external organizations for reference. We are not responsible for their content, and a link does not mean endorsement of any product or service.",
            "Enlazamos a organizaciones externas como referencia. No somos responsables de su contenido, y un enlace no significa que respaldemos ningún producto o servicio.",
          ),
        ],
      },
    ],
  },
  privacy: {
    updated: "2026-12-16",
    sections: [
      {
        heading: L("What we collect", "Qué información recopilamos"),
        body: [
          L(
            "Puente Salud does not offer user accounts and does not ask for or collect personal medical information. Searches and filters run in your browser or on our server only to show results; we do not store them with your identity.",
            "Puente Salud no ofrece cuentas de usuario y no solicita ni recopila información médica personal. Las búsquedas y los filtros se procesan en su navegador o en nuestro servidor solo para mostrar resultados; no los guardamos junto con su identidad.",
          ),
          L(
            "We store one cookie, “NEXT_LOCALE,” to remember your language choice (English or Spanish). It contains no personal information.",
            "Guardamos una sola cookie, “NEXT_LOCALE”, para recordar el idioma que eligió (inglés o español). No contiene información personal.",
          ),
        ],
      },
      {
        heading: L("Hosting and logs", "Alojamiento y registros"),
        body: [
          L(
            "Like most websites, our hosting provider may keep standard technical logs (such as IP address and browser type) for security and reliability. We do not use advertising trackers.",
            "Como la mayoría de los sitios web, nuestro proveedor de alojamiento puede guardar registros técnicos estándar (como la dirección IP y el tipo de navegador) por motivos de seguridad y confiabilidad. No usamos rastreadores publicitarios.",
          ),
        ],
      },
      {
        heading: L("Changes", "Cambios"),
        body: [
          L(
            "If future features (such as community submissions) require collecting information, this policy will be updated before those features launch.",
            "Si funciones futuras (como los envíos de la comunidad) requieren recopilar información, esta política se actualizará antes de lanzarlas.",
          ),
        ],
      },
    ],
  },
  accessibility: {
    updated: "2026-12-16",
    sections: [
      {
        heading: L("Our commitment", "Nuestro compromiso"),
        body: [
          L(
            "Accessibility is central to our mission. We aim to meet the Web Content Accessibility Guidelines (WCAG) 2.2 at Level AA wherever feasible.",
            "La accesibilidad es parte central de nuestra misión. Buscamos cumplir las Pautas de Accesibilidad para el Contenido Web (WCAG) 2.2 en el nivel AA siempre que sea posible.",
          ),
        ],
      },
      {
        heading: L("What we do", "Lo que hacemos"),
        body: [
          L(
            "We use semantic HTML, visible keyboard focus, a “skip to main content” link, sufficient color contrast, text alternatives for images and charts, data tables for every chart, readable font sizes, and plain language. Pages declare their language so screen readers pronounce English and Spanish correctly.",
            "Usamos HTML semántico, foco visible del teclado, un enlace para “saltar al contenido principal”, contraste de color suficiente, alternativas de texto para imágenes y gráficos, tablas de datos para cada gráfico, tamaños de letra legibles y lenguaje sencillo. Las páginas indican su idioma para que los lectores de pantalla pronuncien correctamente el inglés y el español.",
          ),
          L(
            "The site respects your device’s “reduce motion” setting and works on phones, tablets, and computers.",
            "El sitio respeta la configuración de “reducir movimiento” de su dispositivo y funciona en teléfonos, tabletas y computadoras.",
          ),
        ],
      },
      {
        heading: L("Known limitations", "Limitaciones conocidas"),
        body: [
          L(
            "Interactive charts are hidden from screen readers in favor of the equivalent data table. Some external sites we link to may not meet the same accessibility standards.",
            "Los gráficos interactivos se ocultan a los lectores de pantalla y en su lugar se ofrece la tabla de datos equivalente. Algunos sitios externos a los que enlazamos pueden no cumplir los mismos estándares de accesibilidad.",
          ),
        ],
      },
      {
        heading: L("Feedback", "Comentarios"),
        body: [
          L(
            "If you find a barrier on this site, please tell us. A contact channel will be listed here when the organization’s official channels are established.",
            "Si encuentra una barrera en este sitio, por favor díganoslo. Aquí se publicará un canal de contacto cuando se establezcan los canales oficiales de la organización.",
          ),
        ],
      },
    ],
  },
};
