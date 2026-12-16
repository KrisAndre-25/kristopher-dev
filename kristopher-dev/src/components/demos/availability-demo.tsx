import { useEffect, useRef, useState, type PointerEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Briefcase, CalendarCheck, Laptop, MapPin } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { useUiStrings } from "@/data/ui-strings";
import { useLanguage } from "@/hooks/useLanguage";

const ICONS = [Laptop, MapPin, CalendarCheck, Briefcase];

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
    const id = window.setInterval(() => setTime(fmt()), 15_000);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [locale]);
  return time;
}

/**
 * Disponibilidad: una tarjeta sobria con vida propia — estado en vivo, hora
 * local de Santiago, un foco de luz que sigue al cursor y un filo superior
 * que recorre la tarjeta.
 */
export function AvailabilityDemo() {
  const t = useUiStrings().disponibilidad;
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

  return (
    <div className="mx-auto w-full max-w-5xl px-4">
      <SectionHeading number="06" eyebrow={t.eyebrow} title={t.title} />

      <motion.div
        ref={cardRef}
        onPointerMove={onMove}
        initial={reduced ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="group/card relative mt-2 overflow-hidden rounded-3xl border border-white/10 bg-neutral-950 [--mx:50%] [--my:0px]"
      >
        {/* Filo superior que recorre la tarjeta */}
        <span aria-hidden="true" className="absolute inset-x-0 top-0 h-px overflow-hidden">
          <span className="absolute inset-y-0 -left-1/3 w-1/3 bg-gradient-to-r from-transparent via-sky-400 to-transparent motion-safe:animate-edge-run" />
        </span>
        {/* Foco de luz que sigue al cursor */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover/card:opacity-100"
          style={{
            background:
              "radial-gradient(420px circle at var(--mx) var(--my), rgba(56,189,248,0.10), transparent 70%)",
          }}
        />
        {/* Trama de puntos muy tenue */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent_70%)]"
          style={{ backgroundImage: "radial-gradient(rgba(255,255,255,0.07) 1px, transparent 1px)", backgroundSize: "18px 18px" }}
        />

        {/* Barra de estado */}
        <div className="relative flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-4 sm:px-7">
          <div className="flex items-center gap-2.5">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60 motion-reduce:animate-none" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.8)]" />
            </span>
            <p className="text-sm font-medium text-white">{t.status}</p>
          </div>
          <p className="flex items-center gap-2 font-mono text-xs text-neutral-400">
            <span className="uppercase tracking-[0.18em] text-neutral-500">{t.localTime}</span>
            <span className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 tabular-nums text-white">
              {time}
            </span>
            <span className="text-neutral-500">Santiago</span>
          </p>
        </div>

        {/* Datos */}
        <dl className="relative grid grid-cols-2 lg:grid-cols-4">
          {t.items.map((item, i) => {
            const Icon = ICONS[i % ICONS.length];
            return (
              <motion.div
                key={item.label}
                initial={reduced ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.15 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="group/item relative flex flex-col gap-3 border-white/10 p-4 sm:gap-4 sm:p-7 [&:nth-child(-n+2)]:border-b [&:nth-child(odd)]:border-r lg:[&:nth-child(-n+2)]:border-b-0 lg:[&:not(:last-child)]:border-r"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center sm:h-11 sm:w-11 justify-center rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.06] to-transparent text-sky-400 transition duration-300 group-hover/item:border-sky-400/40 group-hover/item:text-sky-300 group-hover/item:shadow-[0_0_24px_-6px_rgba(56,189,248,0.6)]">
                    <Icon className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
                  </span>
                  <span className="font-mono text-[0.65rem] tabular-nums text-neutral-600">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <div>
                  <dt className="font-mono text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-neutral-500 sm:text-[0.65rem] sm:tracking-[0.2em]">
                    {item.label}
                  </dt>
                  <dd className="mt-1.5 text-sm font-semibold sm:mt-2 sm:text-base leading-snug tracking-tight text-white [text-wrap:balance]">
                    {item.value}
                  </dd>
                </div>
                {/* Subrayado que crece al pasar el cursor */}
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 left-4 right-4 h-px origin-left scale-x-0 bg-gradient-to-r from-sky-400 to-blue-600 transition-transform duration-500 group-hover/item:scale-x-100 sm:left-7 sm:right-7 "
                />
              </motion.div>
            );
          })}
        </dl>
      </motion.div>
    </div>
  );
}
