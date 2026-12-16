import { Mail, Download, ArrowUpRight } from "lucide-react";
import { IconBrandLinkedin } from "@tabler/icons-react";
import { useContent } from "@/data/useContent";
import { useUiStrings } from "@/data/ui-strings";
import { useLanguage } from "@/hooks/useLanguage";

/**
 * Bloque de contacto compacto: disponibilidad, un canal principal (correo) y
 * dos secundarios (LinkedIn y CV). WhatsApp vive en el botón flotante.
 */
export function CardDemo() {
  const { profile, mailtoUrl } = useContent();
  const t = useUiStrings();
  const en = useLanguage().language === "en";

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

      <a
        href={mailtoUrl}
        className="group mt-6 flex items-center gap-3 rounded-xl bg-white px-4 py-3.5 text-neutral-950 transition hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
      >
        <Mail className="h-5 w-5 shrink-0" aria-hidden="true" />
        <span className="min-w-0 flex-1">
          <span className="block text-sm font-semibold">{en ? "Send an email" : "Escribir un correo"}</span>
          <span className="block truncate text-xs text-neutral-600">{profile.email}</span>
        </span>
        <ArrowUpRight className="h-4 w-4 shrink-0 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
      </a>

      <div className="mt-3 grid grid-cols-2 gap-3">
        <a
          href={profile.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-11 items-center justify-center gap-2 rounded-xl border border-white/10 px-3 text-sm font-medium text-neutral-200 transition hover:border-sky-400/50 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
        >
          <IconBrandLinkedin className="h-4 w-4" aria-hidden="true" /> LinkedIn
        </a>
        <a
          href={profile.cv}
          download={profile.cvName}
          className="flex min-h-11 items-center justify-center gap-2 rounded-xl border border-white/10 px-3 text-sm font-medium text-neutral-200 transition hover:border-sky-400/50 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
        >
          <Download className="h-4 w-4" aria-hidden="true" /> {t.contacto.card.descargarCv}
        </a>
      </div>

      <p className="mt-5 border-t border-white/10 pt-4 text-xs text-neutral-500">{profile.location}</p>
    </div>
  );
}
