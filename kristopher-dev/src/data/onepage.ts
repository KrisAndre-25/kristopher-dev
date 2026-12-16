import { useLanguage } from "@/hooks/useLanguage";

/** Textos nuevos que no estaban en ui-strings: botones del inicio y la
 *  tarjeta de Lagartopiedra en Proyectos. */
const es = {
  hero: { cv: "Descargar CV", contact: "Contactar" },
  projects: {
    visit: "Ir al sitio",
    code: "Ver código",
    detail: "Ver detalle",
    dmaixShots: [
      "DMAIX: inicio con el panel de salud de planta",
      "DMAIX: funciones diseñadas para el piso de planta",
      "DMAIX: fundamentos Lean, Six Sigma y Kanban",
      "DMAIX: equipo que construyó la plataforma",
    ],
    lagartopiedra: {
      category: "Contrato por proyecto · HTML → React",
      title: "Lagartopiedra",
      blurb:
        "Sitio del centro de eventos Lagartopiedra (Pirque): pasé un HTML estático a una app en React y TypeScript con componentes reutilizables, animaciones con scroll y cotización por WhatsApp o correo.",
      features: [
        "Arquitectura por capas: brand, layout, media, sections y ui.",
        "Galería por categorías con visor y fotos AVIF/WebP en varios anchos.",
        "Formulario de cotización validado (WhatsApp, correo o Web3Forms).",
        "ESLint con reglas de accesibilidad y capturas automáticas de 360 a 1920 px.",
      ],
      linkLabel: "Visitar lagartopiedra.cl",
      shots: ["Inicio de Lagartopiedra", "Sección de eventos", "Galería por categorías", "Formulario de cotización"],
    },  },
};

const en: typeof es = {
  hero: { cv: "Download CV", contact: "Get in touch" },
  projects: {
    visit: "Visit site",
    code: "View code",
    detail: "View details",
    dmaixShots: [
      "DMAIX: home with the plant health panel",
      "DMAIX: features designed for the plant floor",
      "DMAIX: Lean, Six Sigma and Kanban foundations",
      "DMAIX: the team that built the platform",
    ],
    lagartopiedra: {
      category: "Project contract · HTML → React",
      title: "Lagartopiedra",
      blurb:
        "Website for the Lagartopiedra event venue (Pirque): I turned a static HTML page into a React and TypeScript app with reusable components, scroll animations and quotes via WhatsApp or email.",
      features: [
        "Layered architecture: brand, layout, media, sections and ui.",
        "Category gallery with lightbox and AVIF/WebP photos in several widths.",
        "Validated quote form (WhatsApp, email or Web3Forms).",
        "ESLint with accessibility rules and automated screenshots from 360 to 1920 px.",
      ],
      linkLabel: "Visit lagartopiedra.cl",
      shots: ["Lagartopiedra home", "Events section", "Category gallery", "Quote form"],
    },  },
};

export function useOnePage() {
  const { language } = useLanguage();
  return language === "en" ? en : es;
}
