import { lazy, Suspense, useEffect, useState, type ReactNode } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { A11yProvider, useA11y } from "./hooks/useA11y";
import { NavbarDemo } from "./components/demos/navbar-demo";
import { HeroDemo } from "./components/demos/hero-demo";
import { SectionHeading } from "./components/SectionHeading";
import { LoaderComponent } from "./components/ui/loader";
import { ScrollProgress } from "./components/scroll/ScrollProgress";
import { SectionReveal } from "./components/scroll/SectionReveal";
import { useUiStrings } from "./data/ui-strings";
import { installAnchorScroll } from "./lib/smooth-scroll";
import { useLanguage } from "./hooks/useLanguage";

// Todo lo que vive debajo del hero se carga bajo demanda para aligerar
// el bundle inicial (las secciones con animaciones y galerías quedan fuera
// del chunk crítico de arranque).
const StackDemo = lazy(() =>
  import("./components/demos/stack-demo").then((m) => ({ default: m.StackDemo })),
);
const ProfileStatement = lazy(() =>
  import("./components/demos/profile-statement").then((m) => ({ default: m.ProfileStatement })),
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
const MomentsDemo = lazy(() =>
  import("./components/demos/moments-demo").then((m) => ({ default: m.MomentsDemo })),
);
const ContactDemo = lazy(() =>
  import("./components/demos/contact-demo").then((m) => ({ default: m.ContactDemo })),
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

  // Los enlaces de la barra llevan al contenido de cada sección, completo si cabe
  useEffect(() => installAnchorScroll(), []);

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


          <section id="perfil" className="px-6 py-20 sm:py-24">
            <SectionReveal>
              <Suspense fallback={null}>
                <ProfileStatement />
              </Suspense>
            </SectionReveal>
          </section>

          <section id="tecnologias" className="px-6 py-20 sm:py-24">
            <Suspense fallback={null}>
              <StackDemo />
            </Suspense>
          </section>


          <section id="habilidades" className="px-6 py-20 sm:py-24">
            <SectionReveal>
            <Suspense fallback={null}>
              <SkillsDemo />
            </Suspense>            </SectionReveal>
          </section>

          <section id="proyectos" className="px-6 py-20 sm:py-24">
            <SectionReveal>
            <SectionHeading number="04" icon="rocket_launch" eyebrow={t.proyectos.eyebrow} title={t.proyectos.title} />
            <Suspense fallback={null}>
              <ProjectCardsDemo />
            </Suspense>            </SectionReveal>
          </section>

          <section id="certificaciones" className="px-6 py-20 sm:py-24">
            <SectionReveal>
            <Suspense fallback={null}>
              <CertificationsDemo />
            </Suspense>            </SectionReveal>
          </section>

          {/* Momentos: fotos para arrastrar, sin título ni lugar en el menú */}
          <div aria-label="Momentos" role="group">
            <Suspense fallback={null}>
              <MomentsDemo />
            </Suspense>
          </div>

          <section id="contacto" className="px-6 py-20 sm:py-24">
            <SectionReveal>
            <SectionHeading
              number="06"
              icon="mail"
              eyebrow={t.contacto.eyebrow}
              title={
                <>
                  {t.contacto.titlePrefix}
                  <span className="text-white">{t.contacto.highlight}</span>
                </>
              }
            />
            <Suspense fallback={null}>
              <ContactDemo />
            </Suspense>            </SectionReveal>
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
