import { lazy, Suspense, useEffect, useState, type ReactNode } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { A11yProvider, useA11y } from "./hooks/useA11y";
import { NavbarDemo } from "./components/demos/navbar-demo";
import { HeroDemo } from "./components/demos/hero-demo";
import { ScrollVelocityDemo } from "./components/demos/scroll-velocity-demo";
import { SectionHeading } from "./components/SectionHeading";
import { LoaderComponent } from "./components/ui/loader";
import { ScrollProgress } from "./components/scroll/ScrollProgress";
import { SectionReveal } from "./components/scroll/SectionReveal";
import { useUiStrings } from "./data/ui-strings";
import { useLanguage } from "./hooks/useLanguage";

// Todo lo que vive debajo del hero se carga bajo demanda para aligerar
// el bundle inicial (three.js/cobe, gsap y frameworks de animacion pesados
// quedan fuera del chunk critico de arranque).
const HeroScrollDemo = lazy(() =>
  import("./components/demos/hero-scroll-demo").then((m) => ({ default: m.HeroScrollDemo })),
);
const AboutDemo = lazy(() =>
  import("./components/demos/about-demo").then((m) => ({ default: m.AboutDemo })),
);
const SkillsDemo = lazy(() =>
  import("./components/demos/skills-demo").then((m) => ({ default: m.SkillsDemo })),
);
const ProjectCardsDemo = lazy(() =>
  import("./components/demos/project-cards-demo").then((m) => ({ default: m.ProjectCardsDemo })),
);
const CertificationsDemo = lazy(() =>
  import("./components/demos/certifications-demo").then((m) => ({ default: m.CertificationsDemo })),
);
const TimelineDemo = lazy(() =>
  import("./components/sections/timeline-section").then((m) => ({ default: m.TimelineDemo })),
);
const GlobeDemo = lazy(() =>
  import("./components/demos/globe-demo").then((m) => ({ default: m.GlobeDemo })),
);
const CardDemo = lazy(() =>
  import("./components/demos/card-demo").then((m) => ({ default: m.CardDemo })),
);
const ContactFormDemo = lazy(() =>
  import("./components/demos/contact-form-demo").then((m) => ({ default: m.ContactFormDemo })),
);
const ContactExtrasDemo = lazy(() =>
  import("./components/demos/contact-extras-demo").then((m) => ({ default: m.ContactExtrasDemo })),
);
const AiChatDemo = lazy(() =>
  import("./components/demos/ai-chat-demo").then((m) => ({ default: m.AiChatDemo })),
);
const SiteFooter = lazy(() =>
  import("./components/demos/site-footer").then((m) => ({ default: m.SiteFooter })),
);

/** Aplica a todas las animaciones de Framer Motion la preferencia de
 *  movimiento (sistema operativo + panel de accesibilidad del sitio). */
function MotionPreference({ children }: { children: ReactNode }) {
  const { motionEnabled } = useA11y();
  return <MotionConfig reducedMotion={motionEnabled ? "never" : "always"}>{children}</MotionConfig>;
}

export default function App() {
  const t = useUiStrings();
  const { language } = useLanguage();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1400);
    return () => clearTimeout(timer);
  }, []);

  return (
    <A11yProvider>
      <MotionPreference>
      <AnimatePresence>
        {loading && (
          <motion.div
            key="loader"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-[500] flex items-center justify-center bg-neutral-950"
          >
            <LoaderComponent />
          </motion.div>
        )}
      </AnimatePresence>

      <a
        className="fixed left-1/2 top-[-100px] z-[300] -translate-x-1/2 rounded-full border border-sky-400/40 bg-neutral-950 px-5 py-2.5 font-mono text-sm text-white transition-[top] duration-300 focus:top-3"
        href="#contenido"
      >
        {language === "en" ? "Skip to content" : "Saltar al contenido"}
      </a>

      <div className="min-h-screen bg-neutral-950 text-neutral-100 antialiased">
        <ScrollProgress />
        <NavbarDemo />

        <main id="contenido">
          <section id="inicio" className="w-full">
            <HeroDemo />
          </section>

          <ScrollVelocityDemo />

          <section id="tecnologias" className="px-4 py-20 sm:py-24">
            <Suspense fallback={null}>
              <HeroScrollDemo />
            </Suspense>
          </section>

          <section id="perfil" className="px-4 py-20 sm:py-24">
            <SectionReveal>
            <Suspense fallback={null}>
              <AboutDemo />
            </Suspense>            </SectionReveal>
          </section>

          <section id="habilidades" className="py-20 sm:py-24">
            <SectionReveal>
            <Suspense fallback={null}>
              <SkillsDemo />
            </Suspense>            </SectionReveal>
          </section>

          <section id="proyectos" className="px-4 py-20 sm:py-24">
            <SectionReveal>
            <SectionHeading number="03" eyebrow={t.proyectos.eyebrow} title={t.proyectos.title} />
            <Suspense fallback={null}>
              <ProjectCardsDemo />
            </Suspense>            </SectionReveal>
          </section>

          <section id="certificaciones" className="px-4 py-20 sm:py-24">
            <SectionReveal>
            <Suspense fallback={null}>
              <CertificationsDemo />
            </Suspense>            </SectionReveal>
          </section>

          <section id="trayectoria" className="px-4 py-20 sm:py-24">
            <SectionReveal>
            <SectionHeading number="05" eyebrow={t.trayectoria.eyebrow} title={t.trayectoria.title} />
            <Suspense fallback={null}>
              <TimelineDemo />
            </Suspense>            </SectionReveal>
          </section>

          <section id="disponibilidad" className="py-20 sm:py-24">
            <SectionReveal>
            <Suspense fallback={null}>
              <GlobeDemo />
            </Suspense>            </SectionReveal>
          </section>

          <section id="contacto" className="px-4 py-20 sm:py-24">
            <SectionReveal>
            <SectionHeading
              number="07"
              eyebrow={t.contacto.eyebrow}
              title={
                <>
                  {t.contacto.titlePrefix}
                  <span className="text-white">{t.contacto.highlight}</span>
                </>
              }
            />
            <div className="mx-auto grid max-w-4xl grid-cols-1 items-start gap-8 lg:grid-cols-2">
              <div className="flex flex-col items-center">
                <Suspense fallback={null}>
                  <CardDemo />
                  <ContactExtrasDemo />
                </Suspense>
              </div>
              <div className="flex justify-center">
                <Suspense fallback={null}>
                  <ContactFormDemo />
                </Suspense>
              </div>
            </div>            </SectionReveal>
          </section>
        </main>

        <Suspense fallback={<div className="h-64 border-t border-white/10" />}>
          <SiteFooter />
        </Suspense>
      </div>

      <Suspense fallback={null}>
        <AiChatDemo />
      </Suspense>
      </MotionPreference>
    </A11yProvider>
  );
}
