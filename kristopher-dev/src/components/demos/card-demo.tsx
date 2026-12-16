import { Mail, Download } from "lucide-react";
import { IconBrandGithub, IconBrandLinkedin } from "@tabler/icons-react";
import { useContent } from "@/data/useContent";
import { useUiStrings } from "@/data/ui-strings";

/**
 * Bloque de contacto compacto junto al formulario (que ya es el canal de
 * correo): disponibilidad, LinkedIn, GitHub, CV y el correo como enlace de texto.
 * WhatsApp vive en el botón flotante.
 */
export function CardDemo() {
  const { profile, mailtoUrl } = useContent();
  const t = useUiStrings();

  return (
    <div className="w-full max-w-md rounded-2xl border border-white/10 bg-neutral-950 p-6 sm:p-7">
      <div className="flex items-center gap-2">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60 motion-reduce:animate-none" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
        </span>
        <p className="font-mono text-[0.7rem] uppercase tracking-widest text-neutral-300">{profile.availability}</p>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-neutral-400">{t.contacto.card.incorporacion}</p>

      <div className="mt-6 grid grid-cols-3 gap-2 sm:gap-3">
        <a
          href={profile.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-11 items-center justify-center gap-1.5 rounded-xl border border-white/10 px-2 text-[0.8rem] sm:gap-2 sm:px-3 sm:text-sm font-medium text-neutral-200 transition hover:border-sky-400/50 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
        >
          <IconBrandLinkedin className="h-4 w-4 shrink-0" aria-hidden="true" /> LinkedIn
        </a>
        <a
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-11 items-center justify-center gap-1.5 rounded-xl border border-white/10 px-2 text-[0.8rem] sm:gap-2 sm:px-3 sm:text-sm font-medium text-neutral-200 transition hover:border-sky-400/50 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
        >
          <IconBrandGithub className="h-4 w-4 shrink-0" aria-hidden="true" /> GitHub
        </a>
        <a
          href={profile.cv}
          download={profile.cvName}
          className="flex min-h-11 items-center justify-center gap-1.5 rounded-xl border border-white/10 px-2 text-[0.8rem] sm:gap-2 sm:px-3 sm:text-sm font-medium text-neutral-200 transition hover:border-sky-400/50 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
        >
          <Download className="h-4 w-4 shrink-0" aria-hidden="true" /> CV
        </a>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t border-white/10 pt-4 text-xs text-neutral-500">
        <span>{profile.location}</span>
        <a
          href={mailtoUrl}
          className="inline-flex items-center gap-1.5 text-neutral-400 underline-offset-4 transition hover:text-white hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
        >
          <Mail className="h-3.5 w-3.5" aria-hidden="true" />
          {profile.email}
        </a>
      </div>
    </div>
  );
}
