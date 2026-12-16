import { BackgroundBeams } from "@/components/ui/background-beams";
import { Download, Mail } from "lucide-react";
import { IconBrandGithub } from "@tabler/icons-react";
import { useUiStrings } from "@/data/ui-strings";
import { useContent } from "@/data/useContent";
import { useOnePage } from "@/data/onepage";
import { scrollToId } from "@/lib/smooth-scroll";

export function HeroDemo() {
  const t = useUiStrings();
  const { profile } = useContent();
  const h = useOnePage().hero;

  return (
    <div className="relative flex min-h-[65vh] w-full flex-col items-center justify-center overflow-hidden bg-neutral-950 px-4 py-16 antialiased sm:min-h-[75vh]">
      <div className="relative z-10 mx-auto max-w-2xl text-center">
        <h1 className="bg-gradient-to-b from-white to-neutral-500 bg-clip-text text-3xl font-bold text-transparent sm:text-5xl md:text-6xl">
          {t.hero.welcomeTitle}
        </h1>
        <p className="mx-auto mt-4 max-w-lg text-base text-neutral-300 sm:text-lg">
          {t.hero.subtitle}
        </p>
        {/* Acciones clave a un clic */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href={profile.cv}
            download={profile.cvName}
            className="inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-neutral-950 shadow-[0_8px_30px_-8px_rgba(56,189,248,0.55)] transition hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            {h.cv}
          </a>
          <button
            type="button"
            onClick={() => scrollToId("contacto")}
            className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/15 px-6 text-sm font-semibold text-white transition hover:border-sky-400/60 hover:text-sky-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            {h.contact}
          </button>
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
      <BackgroundBeams />
    </div>
  );
}
