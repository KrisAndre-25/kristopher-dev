import { useEffect, useRef, useState, type PointerEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Briefcase, CalendarCheck, Download, Laptop, MapPin } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { useUiStrings } from "@/data/ui-strings";
import { useContent } from "@/data/useContent";
import { useOnePage } from "@/data/onepage";
import { useLanguage } from "@/hooks/useLanguage";
import { scrollToId } from "@/lib/smooth-scroll";

const ICONS = [Laptop, MapPin, CalendarCheck, Briefcase];
const ease = [0.22, 1, 0.36, 1] as const;

/** Hora local de Santiago, actualizada cada 15 s. */
function useSantiagoTime(locale: string) {
  const fmt = () =>
    new Intl.DateTimeFormat(locale, {
      timeZone: "America/Santiago",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).format(new Date());
  const [time, setTime] = useState(fmt);
  useEffect(() => {
    setTime(fmt());
    const id = window.setInterval(() => setTime(fmt()), 15_000);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [locale]);
  return time;
}

/**
 * Disponibilidad: una declaración grande a la izquierda (estado, titular y
 * acciones) y la ficha formal a la derecha. Borde con degradado, foco de luz
 * que sigue al cursor y entrada escalonada.
 */
export function AvailabilityDemo() {
  const t = useUiStrings();
  const a = t.disponibilidad;
  const { profile } = useContent();
  const cvLabel = useOnePage().hero.cv;
  const { language } = useLanguage();
  const reduced = useReducedMotion();
  const time = useSantiagoTime(language === "en" ? "en-US" : "es-CL");
  const cardRef = useRef<HTMLDivElement>(null);

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  const rise = (delay: number) =>
    reduced
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.4 },
          transition: { duration: 0.6, delay, ease },
        };

  return (
    <div className="mx-auto w-full max-w-6xl px-4">
      <SectionHeading number="06" eyebrow={a.eyebrow} title={a.title} />

      {/* Borde de 1 px con degradado azul */}
      <div className="mt-2 rounded-[2rem] bg-gradient-to-br from-sky-400/50 via-white/10 to-blue-600/50 p-px shadow-[0_40px_120px_-60px_rgba(37,99,235,0.6)]">
        <div
          ref={cardRef}
          onPointerMove={onMove}
          className="group/card relative overflow-hidden rounded-[calc(2rem-1px)] bg-neutral-950 [--mx:30%] [--my:20%]"
        >
          {/* Luz de marca fija + foco que sigue al cursor + retícula tenue */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover/card:opacity-100"
            style={{ background: "radial-gradient(480px circle at var(--mx) var(--my), rgba(56,189,248,0.09), transparent 70%)" }}
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.35] [mask-image:radial-gradient(80%_70%_at_20%_10%,black,transparent)]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)",
              backgroundSize: "44px 44px",
            }}
          />

          <div className="relative grid lg:grid-cols-[1.15fr_1fr]">
            {/* ── Declaración ── */}
            <div className="flex flex-col justify-between gap-10 p-7 sm:p-10 lg:p-12">
              <div>
                <motion.p
                  {...rise(0)}
                  className="inline-flex items-center gap-2.5 rounded-full border border-emerald-400/30 bg-emerald-400/[0.07] px-3.5 py-1.5 text-xs font-semibold text-emerald-300"
                >
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60 motion-reduce:animate-none" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                  </span>
                  {a.status}
                </motion.p>

                <motion.h3
                  {...rise(0.08)}
                  className="mt-6 text-4xl font-bold leading-[1.05] tracking-tight text-white [text-wrap:balance] sm:text-5xl lg:text-6xl"
                >
                  {a.headlineA}
                  <span className="bg-gradient-to-r from-sky-300 via-blue-400 to-blue-600 bg-clip-text text-transparent">
                    {a.headlineB}
                  </span>
                </motion.h3>

                <motion.p {...rise(0.16)} className="mt-5 max-w-md text-base leading-relaxed text-neutral-400">
                  {a.subtitle}
                </motion.p>
              </div>

              <motion.div {...rise(0.24)} className="flex flex-col gap-6">
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => scrollToId("contacto")}
                    className="group/cta inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-neutral-950 transition hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
                  >
                    {t.navbar.hablemos}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover/cta:translate-x-0.5" aria-hidden="true" />
                  </button>
                  <a
                    href={profile.cv}
                    download={profile.cvName}
                    className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/15 px-6 text-sm font-semibold text-white transition hover:border-sky-400/60 hover:text-sky-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    {cvLabel}
                  </a>
                </div>
                <p className="flex flex-wrap items-center gap-2 font-mono text-xs text-neutral-500">
                  <span className="uppercase tracking-[0.18em]">{a.localTime}</span>
                  <span className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 tabular-nums text-white">{time}</span>
                  <span>Santiago, Chile</span>
                </p>
              </motion.div>
            </div>

            {/* ── Ficha ── */}
            <dl className="flex flex-col border-t border-white/10 lg:border-l lg:border-t-0">
              {a.items.map((item, i) => {
                const Icon = ICONS[i % ICONS.length];
                return (
                  <motion.div
                    key={item.label}
                    {...rise(0.12 + i * 0.07)}
                    className="group/row relative flex flex-1 items-center gap-5 border-b border-white/10 px-7 py-6 transition-colors last:border-b-0 hover:bg-white/[0.025] sm:px-10 lg:py-7"
                  >
                    {/* Barra de acento al pasar el cursor */}
                    <span
                      aria-hidden="true"
                      className="absolute inset-y-0 left-0 w-0.5 origin-top scale-y-0 bg-gradient-to-b from-sky-300 to-blue-600 transition-transform duration-500 group-hover/row:scale-y-100"
                    />
                    <span className="w-6 shrink-0 font-mono text-xs tabular-nums text-neutral-600">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div className="min-w-0 flex-1">
                      <dt className="font-mono text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-neutral-500">
                        {item.label}
                      </dt>
                      <dd className="mt-1.5 text-lg font-semibold leading-snug tracking-tight text-white sm:text-xl">
                        {item.value}
                      </dd>
                    </div>
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/10 text-neutral-400 transition duration-300 group-hover/row:border-sky-400/40 group-hover/row:text-sky-300 group-hover/row:shadow-[0_0_24px_-6px_rgba(56,189,248,0.6)]">
                      <Icon className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
                    </span>
                  </motion.div>
                );
              })}
            </dl>
          </div>
        </div>
      </div>
    </div>
  );
}
