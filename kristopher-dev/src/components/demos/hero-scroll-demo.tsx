import { ContainerScroll } from "@/components/ui/container-scroll-animation";
import { techIcon } from "@/lib/tech-icons";
import { useContent } from "@/data/useContent";
import { useUiStrings } from "@/data/ui-strings";

const LEVEL_DOTS = { solido: 3, practico: 2, aprendiendo: 1 } as const;

/**
 * Stack técnico dentro de la "tablet" que se endereza con el scroll.
 * Antes la tablet tenía alto fijo y cortaba la mitad de las tecnologías;
 * ahora crece con el contenido y todo se ve, agrupado por área, con íconos
 * monocromos (azul) y el nivel en 3 puntos para una lectura rápida y formal.
 */
export function HeroScrollDemo() {
  const { stackGroups, levelLabel } = useContent();
  const t = useUiStrings();

  return (
    <div className="flex flex-col overflow-hidden">
      <ContainerScroll
        titleComponent={
          <div className="mx-auto mb-4 max-w-3xl px-4 text-center">
            <h2 className="text-4xl font-extrabold uppercase tracking-tight text-white md:text-5xl lg:text-6xl">
              <span className="font-mono text-teal-400">01. </span>
              {t.stackSection.eyebrow}
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base font-medium text-sky-300 sm:text-lg">
              {t.stackSection.title}
            </p>
          </div>
        }
      >
        <div className="grid w-full grid-cols-1 gap-px overflow-hidden rounded-2xl bg-white/[0.06] sm:grid-cols-2 lg:grid-cols-3">
          {stackGroups.map((g) => (
            <section key={g.group} className="bg-neutral-950 p-4 sm:p-5">
              <h3 className="mb-3 flex items-center justify-between font-mono text-[0.65rem] uppercase tracking-[0.2em] text-neutral-400">
                {g.group}
                <span className="text-neutral-600">{String(g.items.length).padStart(2, "0")}</span>
              </h3>
              <ul className="grid grid-cols-2 gap-x-1 gap-y-0.5 sm:grid-cols-1 sm:gap-y-1">
                {g.items.map((tech) => {
                  const { icon: Icon } = techIcon(tech.name);
                  const dots = LEVEL_DOTS[tech.level];
                  return (
                    <li
                      key={tech.name}
                      title={tech.note}
                      className="flex min-w-0 items-center gap-2 rounded-lg px-1.5 py-1.5 transition-colors hover:bg-white/[0.04] sm:gap-3 sm:px-2"
                    >
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border sm:h-7 sm:w-7 border-blue-400/20 bg-blue-500/10 text-blue-300">
                        <Icon className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                      </span>
                      <span className="min-w-0 flex-1 text-[0.8rem] leading-tight text-neutral-100 sm:truncate sm:text-sm">{tech.name}</span>
                      <span className="flex shrink-0 items-center gap-0.5 sm:gap-1" aria-label={levelLabel[tech.level]} title={levelLabel[tech.level]}>
                        {[0, 1, 2].map((i) => (
                          <span
                            key={i}
                            aria-hidden="true"
                            className={`h-1 w-1 rounded-full sm:h-1.5 sm:w-1.5 ${i < dots ? "bg-blue-400" : "bg-white/10"}`}
                          />
                        ))}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </div>
        <p className="mt-3 flex flex-wrap items-center justify-center gap-4 px-2 pb-1 font-mono text-[0.65rem] uppercase tracking-widest text-neutral-500">
          {(["solido", "practico", "aprendiendo"] as const).map((lvl) => (
            <span key={lvl} className="inline-flex items-center gap-1.5">
              <span className="flex gap-0.5" aria-hidden="true">
                {[0, 1, 2].map((i) => (
                  <span key={i} className={`h-1.5 w-1.5 rounded-full ${i < LEVEL_DOTS[lvl] ? "bg-blue-400" : "bg-white/10"}`} />
                ))}
              </span>
              {levelLabel[lvl]}
            </span>
          ))}
        </p>
      </ContainerScroll>
    </div>
  );
}
