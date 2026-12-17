import { BackgroundBeams } from "@/components/ui/background-beams";
import { AsciiPhoto } from "@/components/ui/ascii-photo";
import { ArrowLink } from "@/components/ui/arrow-button";
import { useUiStrings } from "@/data/ui-strings";
import { useContent } from "@/data/useContent";
import { useOnePage } from "@/data/onepage";

/**
 * Primer pantallazo: quién soy, qué hago y dos acciones (CV y GitHub).
 * Alto = viewport menos la barra (que es sticky y ocupa su propio espacio),
 * así el título y la cenefa nunca quedan bajo el menú ni obligan a hacer scroll.
 */
export function HeroDemo() {
  const t = useUiStrings();
  const { profile } = useContent();
  const h = useOnePage().hero;
  const [firstName, ...rest] = t.hero.welcomeTitle.split(" ");
  const lastName = rest.join(" ");
  const [roleMain, roleRest] = t.hero.subtitle.split(" · ");

  return (
    <div className="flex min-h-[calc(100svh-var(--nav-h))] flex-col">
      <div className="relative flex flex-1 flex-col justify-center overflow-hidden bg-neutral-950 px-6 py-10 antialiased">
        <div className="relative z-10 mx-auto w-full max-w-6xl">
          {/* Retrato animado solo desde tablet: en móvil el Home queda en texto, simple y legible */}
          <div className="pointer-events-none absolute right-[-2rem] top-1/2 hidden w-[min(46vw,80svh,38rem)] -translate-y-1/2 md:block">
            <AsciiPhoto
              src={profile.photo}
              alt={`Retrato de ${profile.fullName}`}
              width={608}
              height={608}
              className="!h-auto !w-full [mask-image:radial-gradient(closest-side,#000_58%,transparent_92%)]"
            />
          </div>
          <div className="hero-intro relative">
          {/* Nombre en dos líneas, a escala de cartel: se adapta al ancho y al alto de la pantalla */}
          <h1 className="font-black uppercase leading-[0.92] tracking-[-0.03em] text-[clamp(2.9rem,min(14.2vw,11svh),8.5rem)] md:text-[clamp(3.5rem,min(8.4vw,16svh),8.5rem)]">
            <span className="sr-only">{t.hero.welcomeTitle}</span>
            <span aria-hidden="true" className="block text-white">{firstName}</span>
            <span
              aria-hidden="true"
              className="block bg-gradient-to-r from-sky-300 via-blue-400 to-blue-600 bg-clip-text pb-[0.08em] text-transparent"
            >
              {lastName}
            </span>
          </h1>
          {/* Lo que soy, también grande: dos líneas como el nombre */}
          <p className="mt-5 text-[clamp(1.55rem,min(7.6vw,5svh),3.4rem)] font-semibold md:text-[clamp(1.9rem,min(4vw,7svh),3.75rem)] leading-[1.08] tracking-tight sm:mt-7">
            <span className="block text-neutral-100">{roleMain}</span>
            {roleRest && <span className="block whitespace-nowrap text-sky-400">{roleRest}</span>}
          </p>
          {/* En móvil un botón bajo otro (ancho completo); desde 640 px, lado a lado y del mismo ancho */}
          <div className="mt-7 grid w-full max-w-md grid-cols-1 gap-3 sm:mt-10 sm:grid-cols-2 sm:gap-4">
            <ArrowLink href={profile.cv} download={profile.cvName} className="w-full">
              {h.cv}
            </ArrowLink>
            <ArrowLink href={profile.github} target="_blank" rel="noopener noreferrer" variant="outline" className="w-full">
              GitHub
            </ArrowLink>
          </div>
          </div>
        </div>
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-60">
          <BackgroundBeams />
        </div>
      </div>
    </div>
  );
}
