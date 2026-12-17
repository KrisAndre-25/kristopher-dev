import { useEffect, useRef, useState, type PointerEvent } from "react";
import { SectionHeading } from "@/components/SectionHeading";
import { useContent } from "@/data/useContent";
import { useUiStrings } from "@/data/ui-strings";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Level } from "@/data/content";

/**
 * Qué se muestra de cada grupo de `stackGroups` (mismo orden en ES y EN).
 * `null` = el grupo completo; un grupo sin entrada no se muestra.
 * El chat con IA sigue usando el stack completo.
 */
const FEATURED: Record<number, readonly string[] | null> = {
  0: ["React", "TypeScript", "JavaScript", "Tailwind CSS"],
  1: ["Java", "Node.js", "Spring Boot"],
  3: ["Playwright", "Docker", "Terraform", "JUnit 5"],
  4: null,
  5: ["Trello", "Figma"],
};

type Tool = { name: string; level: Level; note: string };

/** Igual que en Lagarto Rock: sin mouse no hay hover, así que manda el scroll. */
const isTouch = () => typeof window !== "undefined" && window.matchMedia("(hover: none), (pointer: coarse)").matches;

/**
 * Fila de un área, como ServiceRow de lagartopiedra.cl: con mouse se rellena de azul desde el borde por donde
 * entra el cursor; en el celular se enciende sola la fila que cruza el centro de la pantalla al ir bajando.
 */
function StackRow({ title, items }: { title: string; items: Tool[] }) {
  const ref = useRef<HTMLLIElement>(null);
  const [active, setActive] = useState(false);
  const [fromTop, setFromTop] = useState(false);

  useEffect(() => {
    const row = ref.current;
    if (!row || !isTouch()) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        // Al entrar bajando el azul sube desde abajo; al salir se va hacia arriba
        setFromTop(!entry.isIntersecting && entry.boundingClientRect.top < (entry.rootBounds?.top ?? 0));
        setActive(entry.isIntersecting);
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    observer.observe(row);
    return () => observer.disconnect();
  }, []);

  const enter = (e: PointerEvent<HTMLLIElement>) => {
    if (e.pointerType !== "mouse") return;
    const box = e.currentTarget.getBoundingClientRect();
    setFromTop(e.clientY < box.top + box.height / 2);
    setActive(true);
  };
  const leave = (e: PointerEvent<HTMLLIElement>) => {
    if (e.pointerType !== "mouse") return;
    const box = e.currentTarget.getBoundingClientRect();
    setFromTop(e.clientY < box.top + box.height / 2);
    setActive(false);
  };

  return (
    <li
      ref={ref}
      onPointerEnter={enter}
      onPointerLeave={leave}
      data-active={active}
      className={cn(
        "relative grid items-center gap-5 border-b border-white/10 px-1 py-7 transition-[translate,padding,box-shadow] duration-300 ease-out md:grid-cols-[0.7fr_1.6fr] md:gap-10 md:py-9",
        active && "z-10 -translate-y-2 px-5 shadow-[0_22px_50px_-10px_rgba(37,99,235,0.5)] md:px-7 motion-reduce:translate-y-0",
      )}
    >
      {/* Relleno que entra desde arriba o desde abajo */}
      <span
        aria-hidden="true"
        className={cn(
          "absolute inset-0 bg-gradient-to-r from-blue-700 to-blue-600 transition-transform duration-[400ms] ease-out motion-reduce:transition-none",
          fromTop ? "origin-top" : "origin-bottom",
          active ? "scale-y-100" : "scale-y-0",
        )}
      />
      <h3
        className={cn(
          "relative text-2xl font-bold uppercase tracking-tight transition-colors duration-300 md:text-3xl",
          active ? "text-[#fff]" : "text-sky-400",
        )}
      >
        {title}
      </h3>
      <ul className="relative grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2 md:gap-y-5">
        {items.map((tool, i) => {
          return (
            <li
              key={tool.name}
              className={cn(
                "flex items-center gap-3.5 transition-transform duration-500 ease-out motion-reduce:transition-none",
                active && "translate-x-2",
              )}
              // Al encenderse, las herramientas se adelantan una tras otra
              style={{ transitionDelay: active ? `${i * 60}ms` : "0ms" }}
            >
              <span
                className={cn(
                  "text-2xl font-semibold tracking-tight transition-colors duration-300 md:text-[1.7rem]",
                  active ? "text-[#fff]" : "text-neutral-100",
                )}
              >
                {tool.name}
              </span>
            </li>
          );
        })}
      </ul>
      {/* Flecha que entra al encenderse, como en Lagarto Rock */}
      <ArrowRight
        aria-hidden="true"
        className={cn(
          "absolute right-5 top-7 h-7 w-7 text-[#fff] transition-[opacity,translate] duration-300 md:top-1/2 md:-translate-y-1/2",
          active ? "opacity-100" : "-translate-x-4 opacity-0",
        )}
      />
    </li>
  );
}

/** Stack técnico en filas, a partir de la sección Lagarto Rock de lagartopiedra.cl. */
export function StackDemo() {
  const { stackGroups } = useContent();
  const t = useUiStrings();

  const rows = stackGroups.flatMap((g, i) => {
    if (!(i in FEATURED)) return [];
    const pick = FEATURED[i];
    const items = pick
      ? pick.flatMap((n) => g.items.filter((it) => it.name === n))
      : g.items;
    return [{ title: g.group, items }];
  });

  return (
    <div className="mx-auto w-full max-w-6xl">
      <SectionHeading number="02" icon="terminal" eyebrow={t.stackSection.eyebrow} />
      <ul className="border-t border-white/10">
        {rows.map((r) => (
          <StackRow key={r.title} title={r.title} items={r.items} />
        ))}
      </ul>
    </div>
  );
}
