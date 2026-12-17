import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * Palabra destacada al estilo "Cover" de Aceternity, pero siempre activa:
 * recuadro oscuro, haces de luz que lo cruzan y puntos que laten en las esquinas.
 * Sin hover ni partículas (tsparticles), para que funcione igual en móvil y pese poco.
 */
export function Cover({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [box, setBox] = useState({ w: 0, beams: [] as number[] });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => {
      const h = el.clientHeight;
      const n = Math.max(2, Math.floor(h / 14));
      setBox({ w: el.clientWidth, beams: Array.from({ length: n }, (_, i) => ((i + 1) * h) / (n + 1)) });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <span
      ref={ref}
      className="relative ml-[0.04em] inline-block rounded-sm bg-neutral-900 px-[0.22em] py-[0.04em] align-baseline ring-1 ring-white/10"
    >
      {box.w > 0 &&
        box.beams.map((top, i) => <Beam key={i} width={box.w} top={top} duration={1.6 + ((i * 0.7) % 1.6)} delay={(i * 0.45) % 1.8} />)}
      <span className={cn("relative z-20 font-bold text-white", className)}>{children}</span>
      <Dot className="-left-[3px] -top-[3px]" delay={0} />
      <Dot className="-right-[3px] -top-[3px]" delay={0.4} />
      <Dot className="-bottom-[3px] -left-[3px]" delay={0.8} />
      <Dot className="-bottom-[3px] -right-[3px]" delay={1.2} />
    </span>
  );
}

function Beam({ width, top, duration, delay }: { width: number; top: number; duration: number; delay: number }) {
  const id = useId();
  const reduce = useReducedMotion();
  return (
    <svg
      aria-hidden="true"
      width={width}
      height="1"
      viewBox={`0 0 ${width} 1`}
      fill="none"
      className="pointer-events-none absolute inset-x-0 w-full"
      style={{ top }}
    >
      <path d={`M0 0.5H${width}`} stroke={`url(#beam-${id})`} />
      <defs>
        <motion.linearGradient
          id={`beam-${id}`}
          gradientUnits="userSpaceOnUse"
          initial={{ x1: "0%", x2: "-5%", y1: 0, y2: 0 }}
          animate={reduce ? undefined : { x1: "110%", x2: "105%", y1: 0, y2: 0 }}
          transition={{ duration, ease: "linear", repeat: Infinity, delay, repeatDelay: 1 }}
        >
          <stop stopColor="#2EB9DF" stopOpacity="0" />
          <stop stopColor="#3b82f6" />
          <stop offset="1" stopColor="#3b82f6" stopOpacity="0" />
        </motion.linearGradient>
      </defs>
    </svg>
  );
}

function Dot({ className, delay }: { className?: string; delay: number }) {
  return (
    <span
      aria-hidden="true"
      style={{ animationDelay: `${delay}s` }}
      className={cn("pointer-events-none absolute h-1.5 w-1.5 animate-pulse rounded-full bg-sky-300 opacity-60 motion-reduce:animate-none", className)}
    />
  );
}
