"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";

export interface TimelineEntry {
  title: string;
  content: ReactNode;
}

/**
 * Separa el período en el año (grande) y el resto (etiqueta corta).
 * "Marzo 2026 — Mayo 2026" → { year: "2026", note: "Marzo — Mayo" }
 * "2024 — 2026"            → { year: "2024 — 26", note: "" }
 * "En curso"               → { year: "", note: "En curso" }
 */
function splitPeriod(title: string) {
  const years = [...new Set(title.match(/\d{4}/g) ?? [])];
  if (years.length === 0) return { year: title, note: "" };
  const year = years.length > 1 ? `${years[0]} — ${years[years.length - 1].slice(2)}` : years[0];
  const note = title
    .replace(/\d{4}/g, "")
    .replace(/\s*·\s*/g, " ")
    .replace(/^[\s—–-]+|[\s—–-]+$/g, "")
    .replace(/\s+[—–-]\s+[—–-]?\s*/g, " — ")
    .replace(/\s{2,}/g, " ")
    .trim();
  return { year, note };
}

function PeriodLabel({ title, className }: { title: string; className?: string }) {
  const { year, note } = splitPeriod(title);
  return (
    <span className={className}>
      {note && (
        <span className="block font-mono text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-sky-400/90">
          {note}
        </span>
      )}
      {year && (
        <span className="mt-1 block font-sans text-3xl font-semibold leading-none tracking-tight text-white tabular-nums md:text-5xl">
          {year}
        </span>
      )}
      {!year && !note && title}
    </span>
  );
}

function TimelineItem({ item, reduced }: { item: TimelineEntry; reduced: boolean | null }) {
  const itemRef = useRef<HTMLDivElement>(null);
  // 0 → 1 mientras el inicio del hito cruza el centro de la pantalla.
  const { scrollYProgress } = useScroll({ target: itemRef, offset: ["start 62%", "start 42%"] });
  const full = useMotionValue(1);
  const p = reduced ? full : scrollYProgress;
  const fill = useTransform(p, [0, 1], [0, 1]);
  const glow = useTransform(p, [0, 1], [0, 1]);
  const labelOpacity = useTransform(p, [0, 1], [0.35, 1]);
  const labelX = useTransform(p, [0, 1], [-6, 0]);

  return (
    <div ref={itemRef} className="flex justify-start pt-12 md:gap-10 md:pt-28">
      <div className="sticky top-28 z-40 flex max-w-xs flex-col items-center self-start md:w-full md:flex-row lg:max-w-sm">
        {/* Punto del hito */}
        <div className="absolute left-[18px] top-1 flex h-7 w-7 items-center justify-center md:top-2">
          <motion.span
            aria-hidden="true"
            style={{ opacity: glow }}
            className="absolute -inset-2 rounded-full bg-blue-500/25 blur-md"
          />
          <span className="absolute inset-0 rounded-full border border-white/15 bg-neutral-950 ring-4 ring-neutral-950" />
          <motion.span
            aria-hidden="true"
            style={{ scale: fill, opacity: fill }}
            className="absolute inset-[5px] rounded-full bg-gradient-to-br from-sky-300 to-blue-600 shadow-[0_0_14px_rgba(56,189,248,0.7)]"
          />
          <span className="relative h-1.5 w-1.5 rounded-full bg-white/70" />
        </div>
        <motion.div style={{ opacity: labelOpacity, x: labelX }} className="hidden md:block md:pl-20">
          <PeriodLabel title={item.title} />
        </motion.div>
      </div>

      <div className="relative w-full pl-16 pr-4 md:pl-4">
        <motion.div style={{ opacity: labelOpacity }} className="mb-4 block md:hidden">
          <PeriodLabel title={item.title} />
        </motion.div>
        {item.content}
      </div>
    </div>
  );
}

export const Timeline = ({ data }: { data: TimelineEntry[] }) => {
  const ref = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => setHeight(el.getBoundingClientRect().height);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start 45%", "end 55%"] });
  // El scroll pasa por un resorte: la pelota se desliza con inercia en vez de
  // saltar con cada evento de la rueda o del trackpad.
  const smooth = useSpring(scrollYProgress, { stiffness: 110, damping: 26, mass: 0.35, restDelta: 0.0005 });
  const headY = useTransform(smooth, (v) => v * height);
  const headOpacity = useTransform(smooth, [0, 0.02, 0.98, 1], [0, 1, 1, 0]);

  return (
    <div ref={containerRef} className="relative w-full font-sans md:px-10">
      <div ref={ref} className="relative mx-auto max-w-6xl pb-20">
        {data.map((item, index) => (
          <TimelineItem key={index} item={item} reduced={reduced} />
        ))}

        {/* Riel + haz de progreso */}
        <div
          aria-hidden="true"
          style={{ height }}
          className="absolute left-8 top-0 w-px bg-white/10 [mask-image:linear-gradient(to_bottom,transparent_0%,black_6%,black_94%,transparent_100%)]"
        >
          {/* scaleY en vez de height: se anima en la GPU, sin recalcular el layout */}
          <motion.div
            style={{ scaleY: reduced ? 1 : smooth }}
            className="absolute inset-0 w-px origin-top bg-gradient-to-b from-transparent via-blue-500 to-sky-300 shadow-[0_0_10px_rgba(56,189,248,0.6)] will-change-transform"
          />
        </div>
        {/* Cabeza luminosa que recorre la línea */}
        {!reduced && (
          <motion.span
            aria-hidden="true"
            style={{ y: headY, opacity: headOpacity }}
            className="pointer-events-none absolute left-8 top-0 z-30 h-0 w-0 will-change-transform"
          >
            {/* Estela */}
            <span className="absolute -top-14 left-1/2 h-14 w-[3px] -translate-x-1/2 rounded-full bg-gradient-to-b from-transparent via-sky-400/40 to-sky-200/90 blur-[1px]" />
            {/* Halo */}
            <span className="absolute left-1/2 top-0 h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky-400/25 blur-md" />
            {/* Núcleo */}
            <span className="absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_35%_35%,#fff,#bae6fd_45%,#38bdf8_100%)] shadow-[0_0_10px_2px_rgba(56,189,248,0.9),0_0_24px_6px_rgba(37,99,235,0.45)]" />
          </motion.span>
        )}
      </div>
    </div>
  );
};
