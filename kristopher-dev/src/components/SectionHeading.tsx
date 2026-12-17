import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { MIcon } from "@/components/ui/m-icon";

export function SectionHeading({
  number,
  icon,
  eyebrow,
  title,
  className,
}: {
  number?: string;
  /** Nombre de un ícono de Google Material Symbols (debe estar en icon_names de index.html). */
  icon?: string;
  eyebrow: ReactNode;
  title?: ReactNode;
  className?: string;
}) {
  return (
    <div data-heading className={cn("mx-auto mb-10 w-full max-w-6xl bg-transparent text-left md:mb-12", className)}>
      {/* El ícono reemplaza al número: mismo tamaño y mismo espacio en todas las secciones */}
      {/* El ícono reemplaza al número: mismo tamaño y mismo espacio en todas las secciones */}
      <h2 className="flex items-center gap-[0.4em] text-4xl font-extrabold uppercase tracking-tight text-white md:text-5xl lg:text-6xl">
        {icon ? (
          <MIcon
            name={icon}
            className="shrink-0 !text-[1.05em] text-sky-400 [font-variation-settings:'FILL'_1,'wght'_500,'GRAD'_0,'opsz'_48]"
          />
        ) : (
          number && <span className="shrink-0 font-mono text-teal-400">{number}.</span>
        )}
        <span className="min-w-0">{eyebrow}</span>
      </h2>
      {title && (
        <p className="mt-4 max-w-3xl text-xl font-medium leading-snug text-sky-300 sm:text-2xl md:text-3xl">
          {title}
        </p>
      )}
    </div>
  );
}
