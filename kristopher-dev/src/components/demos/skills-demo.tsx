import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { SectionHeading } from "@/components/SectionHeading";
import { useUiStrings } from "@/data/ui-strings";
import { cn } from "@/lib/utils";

/** Las partes entre ** se destacan: es lo que el lector debe llevarse. */
function Marked({ text, strong }: { text: string; strong: string }) {
  return (
    <>
      {text.split("**").map((part, i) =>
        i % 2 ? (
          <strong key={i} className={strong}>
            {part}
          </strong>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </>
  );
}

const isTouch = () => typeof window !== "undefined" && window.matchMedia("(hover: none), (pointer: coarse)").matches;

/**
 * Habilidades como índice tipográfico: a la izquierda "qué hago" en grande; a la derecha, fijo, el porqué en
 * letra liviana. Se elige con el cursor (o el teclado); en el celular manda la que cruza el centro al bajar.
 */
export function SkillsDemo() {
  const h = useUiStrings().habilidades;
  const skills = h.transferable;
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const listRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const list = listRef.current;
    if (!list || !isTouch()) return;
    const items = [...list.querySelectorAll<HTMLLIElement>("[data-skill]")];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.skill));
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [skills.length]);

  const current = skills[active] ?? skills[0];

  return (
    <div className="mx-auto max-w-6xl">
      <SectionHeading number="03" icon="psychology" eyebrow={h.eyebrow} title={h.title} />
      <div className="grid gap-10 md:grid-cols-[1.1fr_1fr] md:gap-16">
        <ol ref={listRef} className="relative">
          {skills.map((skill, i) => {
            const on = i === active;
            return (
              <li key={skill.title} data-skill={i} className="relative">
                {on && (
                  <motion.span
                    layoutId="skill-bar"
                    aria-hidden="true"
                    transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 38 }}
                    className="absolute inset-y-2 left-0 w-[3px] rounded-full bg-blue-500"
                  />
                )}
                <button
                  type="button"
                  aria-current={on ? "true" : undefined}
                  onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                  className={cn(
                    "block w-full py-3.5 pl-6 text-left text-3xl font-bold leading-tight tracking-tight transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 md:py-4 lg:text-[2.6rem]",
                    on ? "text-white" : "text-neutral-500 hover:text-neutral-300",
                  )}
                >
                  {skill.title}
                </button>
                {/* En el celular el porqué va bajo cada una, y se ilumina la activa */}
                <p
                  className={cn(
                    "-mt-1 pb-4 pl-6 text-xl font-light leading-relaxed transition-colors duration-300 md:hidden",
                    on ? "text-neutral-200" : "text-neutral-500",
                  )}
                >
                  <Marked text={skill.description} strong={cn("font-semibold", on ? "text-sky-300" : "text-neutral-400")} />
                </p>
              </li>
            );
          })}
        </ol>

        {/* Escritorio: el porqué de la elegida, grande y fijo mientras recorres la lista */}
        <div className="hidden md:block">
          <div className="sticky top-[calc(var(--nav-h)+48px)] min-h-[16rem] border-l border-white/10 pl-10">
            <AnimatePresence mode="wait" initial={false}>
              <motion.p
                key={active}
                aria-live="polite"
                initial={reduce ? false : { opacity: 0, y: 14, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={reduce ? undefined : { opacity: 0, y: -10, filter: "blur(6px)" }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="text-[clamp(2.5rem,4.6vw,4.25rem)] font-light leading-[1.12] tracking-tight text-neutral-200 [text-wrap:balance]"
              >
                <Marked text={current.description} strong="font-semibold text-sky-300" />
              </motion.p>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
