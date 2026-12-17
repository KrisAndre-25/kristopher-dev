import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { useLanguage } from "@/hooks/useLanguage";

type Moment = { image: string; es: string; en: string };

const MOMENTS: Moment[] = [
  { image: "APS2026/speaknosis1.jpeg", es: "Speaknosis en EXPO APS 2026", en: "Speaknosis at APS EXPO 2026" },
  { image: "dmaix/web/equipo.webp", es: "DMAIX: dupla intergeneracional", en: "DMAIX: intergenerational duo" },
  { image: "capturas/speaknosis_img1.jpg", es: "Tests E2E con Playwright", en: "E2E tests with Playwright" },
  { image: "momentos/kanban-trello.webp", es: "Kanban con el cliente", en: "Kanban with the client" },
  { image: "lagartopiedra/1440-1-inicio.webp", es: "Lagartopiedra en producción", en: "Lagartopiedra in production" },
  { image: "studymatch/web/01_panel_principal_propuesta_match.webp", es: "StudyMatch, de punta a punta", en: "StudyMatch, end to end" },
  { image: "APS2026/speaknosis3.jpeg", es: "Transcripción en vivo de charlas", en: "Live talk transcription" },
];

/** Inclinación de cada foto en el montón. */
const PILE_ROTATE = [-6, 4, -3, 7, -8, 3, 0];

/** Dónde cae cada foto al separarse (px desde el centro): arriba y abajo de la frase, nunca encima. */
const SPREAD_DESKTOP = [
  [-500, -175, -7], [-170, -215, 4], [170, -205, -3], [500, -165, 6],
  [-420, 185, 5], [0, 215, -2], [420, 190, -5],
];
// Celular: dos columnas sin superponerse, para que se lea cada pie de foto
const SPREAD_MOBILE = [
  [-80, -335, -3], [80, -335, 3], [-80, -140, 2],
  [80, -140, -2], [-80, 140, -2], [80, 140, 3], [0, 335, -2],
];

/**
 * Momentos en los que crecí: las fotos esperan juntas en un montón y, al pasar
 * el cursor (o al llegar con el scroll en el celular), se separan y dejan ver la
 * frase de detrás. No es una sección del menú: es un respiro antes del contacto.
 */
export function MomentsDemo() {
  const { language } = useLanguage();
  const en = language === "en";
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.35 });
  // En el celular, una vez separadas se quedan así: el bloque es más alto que la pantalla
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    if (inView) setSeen(true);
  }, [inView]);
  const [hover, setHover] = useState(false);
  const [touch, setTouch] = useState(false);
  const [mobile, setMobile] = useState(false);
  // Las fotos de los extremos se acercan al centro en pantallas angostas para no cortarse
  const [scaleX, setScaleX] = useState(1);

  useEffect(() => {
    setTouch(window.matchMedia("(hover: none), (pointer: coarse)").matches);
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    const el = ref.current;
    const ro = new ResizeObserver(() => {
      const w = el?.clientWidth ?? 0;
      const reach = mq.matches ? 80 : 500; // distancia máxima al centro en cada diseño
      const half = mq.matches ? 72 : 125; // media tarjeta más un margen
      setScaleX(Math.min(1, Math.max(0.5, (w / 2 - half) / reach)));
    });
    if (el) ro.observe(el);
    return () => {
      mq.removeEventListener("change", update);
      ro.disconnect();
    };
  }, []);

  const open = touch ? seen : hover;
  const spread = mobile ? SPREAD_MOBILE : SPREAD_DESKTOP;

  return (
    <div
      ref={ref}
      onPointerEnter={(e) => e.pointerType === "mouse" && setHover(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setHover(false)}
      className="relative h-[55rem] w-full overflow-hidden md:h-[46rem]"
    >
      <p className="absolute left-1/2 top-1/2 w-full max-w-md -translate-x-1/2 -translate-y-1/2 px-6 text-center text-2xl font-black text-neutral-500 md:text-4xl">
        {en ? "Moments where I grew into what I do today." : "Momentos en los que crecí como lo que hoy soy."}
      </p>
      {!touch && (
        <p
          className="absolute bottom-6 left-1/2 -translate-x-1/2 text-sm text-neutral-500 transition-opacity duration-300"
          style={{ opacity: open ? 0 : 1 }}
        >
          {en ? "Hover to spread the photos" : "Pasa el cursor para ver las fotos"}
        </p>
      )}
      {MOMENTS.map((m, i) => {
        const [x, y, r] = spread[i];
        const offset = i - (MOMENTS.length - 1) / 2;
        return (
          <motion.figure
            key={m.image}
            initial={false}
            animate={
              open
                ? { x: x * scaleX, y, rotate: r }
                : { x: offset * 5, y: offset * -4, rotate: PILE_ROTATE[i] }
            }
            transition={
              reduce
                ? { duration: 0 }
                : { type: "spring", stiffness: 140, damping: 18, delay: (open ? i : MOMENTS.length - 1 - i) * 0.035 }
            }
            whileHover={open && !reduce ? { scale: 1.06, zIndex: 20 } : undefined}
            className="absolute left-1/2 top-1/2 -ml-16 -mt-[5.75rem] w-32 rounded-md bg-neutral-900 p-2 shadow-2xl md:-ml-28 md:-mt-36 md:w-56 md:p-3"
          >
            <img
              src={m.image}
              alt={en ? m.en : m.es}
              loading="lazy"
              draggable={false}
              className="aspect-square w-full rounded-sm object-cover"
            />
            <figcaption className="mt-2 text-center text-xs font-bold leading-tight text-neutral-300 md:mt-3 md:text-base">
              {en ? m.en : m.es}
            </figcaption>
          </motion.figure>
        );
      })}
    </div>
  );
}
