import { BackgroundBeams } from "@/components/ui/background-beams";
import { Download } from "lucide-react";
import { IconBrandGithub } from "@tabler/icons-react";
import { useUiStrings } from "@/data/ui-strings";
import { useContent } from "@/data/useContent";
import { useOnePage } from "@/data/onepage";
import { ScrollVelocityDemo } from "./scroll-velocity-demo";

/**
 * Primer pantallazo: quién soy, qué hago y dos acciones (CV y GitHub).
 * Alto = viewport menos la barra (que es sticky y ocupa su propio espacio),
 * así el título y la cenefa nunca quedan bajo el menú ni obligan a hacer scroll.
 */
export function HeroDemo() {
  const t = useUiStrings();
  const { profile } = useContent();
  const h = useOnePage().hero;

  return (
    <div className="flex h-[calc(100svh-var(--nav-h))] min-h-[30rem] flex-col">
      <div className="relative flex flex-1 flex-col items-center justify-center overflow-hidden bg-neutral-950 px-4 antialiased">
        <div className="relative z-10 mx-auto max-w-3xl text-center">
          <h1 className="bg-gradient-to-b from-white to-neutral-400 bg-clip-text text-4xl font-bold tracking-tight text-transparent sm:text-6xl lg:text-7xl">
            {t.hero.welcomeTitle}
          </h1>
          <p className="mt-4 font-mono text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-sky-400 [text-wrap:balance] sm:mt-5 sm:text-sm sm:tracking-[0.22em]">
            {t.hero.subtitle}
          </p>
          <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-neutral-400 sm:mt-5 sm:max-w-xl sm:text-lg">
            {t.hero.pitch}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:mt-10">
            <a
              href={profile.cv}
              download={profile.cvName}
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-neutral-950 shadow-[0_8px_30px_-8px_rgba(56,189,248,0.55)] transition hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              {h.cv}
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/15 px-6 text-sm font-semibold text-white transition hover:border-sky-400/60 hover:text-sky-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
            >
              <IconBrandGithub className="h-4 w-4" aria-hidden="true" />
              GitHub
            </a>
          </div>
        </div>
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-60">
          <BackgroundBeams />
        </div>
      </div>
      <ScrollVelocityDemo />
    </div>
  );
}
