"use client";
import React, { useEffect, useId, useRef, useState, createContext, useContext } from "react";
import { IconArrowNarrowLeft, IconArrowNarrowRight, IconX } from "@tabler/icons-react";
import { cn } from "@/lib/utils";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { useOutsideClick } from "@/hooks/use-outside-click";

/*
 * Apple Cards Carousel (Aceternity UI), adaptado al portafolio:
 * - Sin Next.js: `next/image` se reemplaza por <img> en BlurImage.
 * - El sitio es oscuro fijo (no usa la clase `dark`), así que los pares
 *   claro/oscuro quedan en su versión oscura.
 * - `fit: "contain"` muestra la imagen completa sobre un fondo desenfocado
 *   de sí misma, para capturas horizontales en tarjetas verticales.
 * - Escape y clic fuera solo cierran cuando la tarjeta está abierta (en el
 *   original, cualquier clic en la página desplazaba el carrusel).
 * - Etiquetas accesibles en flechas, cierre y diálogo.
 * - El panel abierto se monta en un portal a <body> (si no, la barra de
 *   navegación queda por encima por el transform de la tarjeta).
 */

interface CarouselProps {
  items: React.ReactElement[];
  initialScroll?: number;
  /** Etiqueta accesible de la flecha izquierda. */
  prevLabel?: string;
  /** Etiqueta accesible de la flecha derecha. */
  nextLabel?: string;
}

type Card = {
  src: string;
  title: string;
  category: string;
  content: React.ReactNode;
  /** Texto alternativo de la imagen (por defecto, el título). */
  alt?: string;
  /** "cover" (original) recorta; "contain" muestra la imagen completa;
   *  "logo" centra el logo en una placa clara del mismo tamaño en todas las tarjetas. */
  fit?: "cover" | "contain" | "logo";
  /** Color de la empresa en modo "logo" (brillo, filo e ícono). */
  accent?: string;
  /** Ícono de la empresa/rubro, junto a la categoría. */
  icon?: React.ReactNode;
  /** Sitio publicado: muestra "Ir al sitio" en la tarjeta. */
  href?: string;
  hrefLabel?: string;
  /** "cover": el logo trae fondo propio y llena su cuadro; "contain" (por defecto) va sobre blanco. */
  logoFit?: "cover" | "contain";
  /** Tecnologías principales (se muestran 3 en la tarjeta). */
  tags?: readonly string[];
  /** Número de la tarjeta, p. ej. "04". */
  index?: string;
  /** Descripción breve (2 líneas) bajo el título. */
  description?: string;
};

/** Alias de compatibilidad con código anterior del proyecto. */
export type CardData = Card;

export const CarouselContext = createContext<{
  onCardClose: (index: number) => void;
  currentIndex: number;
}>({
  onCardClose: () => {},
  currentIndex: 0,
});

export const Carousel = ({
  items,
  initialScroll = 0,
  prevLabel = "Previous",
  nextLabel = "Next",
}: CarouselProps) => {
  const carouselRef = React.useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = React.useState(false);
  const [canScrollRight, setCanScrollRight] = React.useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (carouselRef.current) {
      carouselRef.current.scrollLeft = initialScroll;
      checkScrollability();
    }
  }, [initialScroll]);

  const checkScrollability = () => {
    if (carouselRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = carouselRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 1);
    }
  };

  const scrollLeft = () => {
    if (carouselRef.current) {
      carouselRef.current.scrollBy({ left: -300, behavior: "smooth" });
    }
  };

  const scrollRight = () => {
    if (carouselRef.current) {
      carouselRef.current.scrollBy({ left: 300, behavior: "smooth" });
    }
  };

  const handleCardClose = (index: number) => {
    if (carouselRef.current) {
      const cardWidth = isMobile() ? 256 : 384; // w-64 / md:w-96
      const gap = 16; // gap-4
      const scrollPosition = (cardWidth + gap) * (index + 1);
      carouselRef.current.scrollTo({
        left: scrollPosition,
        behavior: "smooth",
      });
      setCurrentIndex(index);
    }
  };

  const isMobile = () => {
    return window && window.innerWidth < 768;
  };

  return (
    <CarouselContext.Provider value={{ onCardClose: handleCardClose, currentIndex }}>
      <div className="relative w-full">
        <div
          className="flex w-full overflow-x-scroll overscroll-x-auto scroll-smooth py-10 [scrollbar-width:none] md:py-20"
          ref={carouselRef}
          onScroll={checkScrollability}
        >
          <div className={cn("absolute right-0 z-[1000] h-auto w-[5%] overflow-hidden bg-gradient-to-l")}></div>

          <div
            className={cn(
              "flex flex-row justify-start gap-4 pl-4",
              "mx-auto max-w-7xl", // remove max-w-4xl if you want the carousel to span the full width of its container
            )}
          >
            {items.map((item, index) => (
              <motion.div
                initial={{
                  opacity: 0,
                  y: 20,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                  transition: {
                    duration: 0.5,
                    delay: 0.2 * index,
                    ease: "easeOut",
                  },
                }}
                key={"card" + index}
                className="rounded-3xl last:pr-[5%] md:last:pr-[33%]"
              >
                {item}
              </motion.div>
            ))}
          </div>
        </div>
        <div className="mr-10 flex justify-end gap-2">
          <button
            type="button"
            aria-label={prevLabel}
            className="relative z-40 flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 disabled:opacity-50"
            onClick={scrollLeft}
            disabled={!canScrollLeft}
          >
            <IconArrowNarrowLeft className="h-6 w-6 text-gray-500" />
          </button>
          <button
            type="button"
            aria-label={nextLabel}
            className="relative z-40 flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 disabled:opacity-50"
            onClick={scrollRight}
            disabled={!canScrollRight}
          >
            <IconArrowNarrowRight className="h-6 w-6 text-gray-500" />
          </button>
        </div>
      </div>
    </CarouselContext.Provider>
  );
};

export const Card = ({
  card,
  index,
  layout = false,
  closeLabel = "Close",
  detailLabel = "Ver detalle",
}: {
  card: Card;
  index: number;
  layout?: boolean;
  /** Texto de la pista "ver detalle" en la tarjeta. */
  detailLabel?: string;
  /** Etiqueta accesible del botón de cierre. */
  closeLabel?: string;
}) => {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const { onCardClose } = useContext(CarouselContext);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        handleClose();
      }
    }

    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  useOutsideClick(containerRef, () => {
    if (open) handleClose();
  });

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    onCardClose(index);
  };

  const alt = card.alt ?? card.title;

  // El panel abierto va en un portal a <body>: dentro de la tarjeta animada
  // (transform) quedaría atrapado bajo la barra de navegación.
  const overlay = (
      <AnimatePresence>
        {open && (
          <div className="fixed inset-0 z-[200] h-screen overflow-auto">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 h-full w-full bg-black/80 backdrop-blur-lg"
            />
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              ref={containerRef}
              layoutId={layout ? `card-${card.title}` : undefined}
              role="dialog"
              aria-modal="true"
              aria-labelledby={titleId}
              className="relative z-[60] mx-auto my-10 h-fit max-w-5xl rounded-3xl border border-white/10 bg-neutral-900 p-4 font-sans md:p-10"
            >
              <button
                ref={closeRef}
                type="button"
                aria-label={closeLabel}
                className="sticky top-4 right-0 ml-auto flex h-8 w-8 items-center justify-center rounded-full bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
                onClick={handleClose}
              >
                <IconX className="h-6 w-6 text-neutral-900" />
              </button>
              <motion.p
                layoutId={layout ? `category-${card.title}` : undefined}
                className="text-base font-medium text-white"
              >
                {card.category}
              </motion.p>
              <motion.p
                id={titleId}
                layoutId={layout ? `title-${card.title}` : undefined}
                className="mt-4 text-2xl font-semibold text-white md:text-5xl"
              >
                {card.title}
              </motion.p>
              <div className="py-10">{card.content}</div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
  );

  const accent = card.accent ?? "#3b82f6";

  // Tarjeta de proyecto (modo "logo"): color e ícono propios de cada empresa,
  // logo EN EL FLUJO debajo del título (un título largo lo empuja, nunca lo
  // tapa) y, si el proyecto está publicado, botón "Ir al sitio" visible en la
  // tarjeta sin abrir el detalle.
  const projectFront = (
    <div className="relative">
      <motion.button
        type="button"
        layoutId={layout ? `card-${card.title}` : undefined}
        onClick={handleOpen}
        aria-label={`${card.title}: ${card.category}`}
        className="group relative z-10 flex h-[29rem] w-64 flex-col overflow-hidden rounded-[1.75rem] border border-white/[0.09] bg-gradient-to-b from-neutral-900/90 to-neutral-950 text-left shadow-[0_18px_40px_-28px_rgba(0,0,0,0.9)] transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-white/20 hover:shadow-[0_30px_60px_-30px_var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-400 motion-reduce:hover:translate-y-0 md:h-[31rem] md:w-96"
        style={{ ["--accent" as string]: accent }}
      >
        {/* ── Vitrina: logo sobre el color de la empresa ── */}
        <div className="relative m-2.5 flex h-[42%] shrink-0 md:h-[47%] items-center justify-center overflow-hidden rounded-[1.35rem] ring-1 ring-inset ring-white/10">
          <span
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              backgroundImage: `radial-gradient(90% 80% at 50% 110%, ${accent}55, transparent 70%), radial-gradient(60% 50% at 15% 0%, ${accent}26, transparent 70%), linear-gradient(180deg, #0b0b0f, #050507)`,
            }}
          />
          {/* Trama fina de puntos: textura sin ruido visual */}
          <span
            aria-hidden="true"
            className="absolute inset-0 opacity-[0.35] [mask-image:radial-gradient(70%_70%_at_50%_50%,black,transparent)]"
            style={{ backgroundImage: "radial-gradient(rgba(255,255,255,0.18) 1px, transparent 1px)", backgroundSize: "14px 14px" }}
          />
          <span className="absolute left-3 top-3 z-10 font-mono text-[0.65rem] tracking-[0.2em] text-white/60">
            {card.index}
          </span>
          {card.icon && (
            <span
              aria-hidden="true"
              className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full backdrop-blur-sm"
              style={{ color: accent, backgroundColor: `${accent}1f`, boxShadow: `inset 0 0 0 1px ${accent}55` }}
            >
              {card.icon}
            </span>
          )}
          <div
            className={cn(
              "relative z-10 flex aspect-square w-[48%] items-center justify-center overflow-hidden rounded-[1.4rem] shadow-[0_20px_40px_-15px_rgba(0,0,0,0.8)] ring-1 transition-transform duration-500 group-hover:scale-[1.05] motion-reduce:group-hover:scale-100",
              card.logoFit === "cover" ? "bg-black ring-white/15" : "bg-[#fff] ring-black/5",
            )}
          >
            <BlurImage
              src={card.src}
              alt={alt}
              className={card.logoFit === "cover" ? "h-full w-full object-cover" : "h-[70%] w-[74%] object-contain"}
            />
          </div>
        </div>

        {/* ── Contenido ── */}
        <div className="flex min-h-0 flex-1 flex-col px-5 pb-5 pt-2 md:px-6">
          <motion.p
            layoutId={layout ? `category-${card.title}` : undefined}
            className="line-clamp-1 shrink-0 font-mono text-[0.65rem] font-medium uppercase tracking-[0.14em]"
            style={{ color: accent }}
          >
            {card.category}
          </motion.p>
          <motion.p
            layoutId={layout ? `title-${card.title}` : undefined}
            className="mt-2 line-clamp-2 shrink-0 font-sans text-lg font-semibold md:text-2xl leading-snug tracking-tight text-white [text-wrap:balance]"
          >
            {card.title}
          </motion.p>
          {card.description && (
            <p className="mt-2 line-clamp-2 shrink-0 text-[0.8rem] leading-relaxed text-neutral-400 md:text-sm">{card.description}</p>
          )}
          {card.tags && card.tags.length > 0 && (
            <ul className="mt-3 flex shrink-0 flex-nowrap gap-1.5 overflow-hidden" aria-label="Tecnologías">
              {/* 2 etiquetas en móvil, 3 desde md: siempre en una sola fila */}
              {card.tags.slice(0, 3).map((tag, i) => (
                <li
                  key={tag}
                  className={cn(
                    "shrink-0 whitespace-nowrap rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 text-[0.7rem] text-neutral-300",
                    i === 2 && "hidden md:block",
                  )}
                >
                  {tag}
                </li>
              ))}
              {card.tags.length > 2 && (
                <li className="shrink-0 px-1 py-0.5 text-[0.7rem] text-neutral-500 md:hidden">+{card.tags.length - 2}</li>
              )}
              {card.tags.length > 3 && (
                <li className="hidden shrink-0 px-1 py-0.5 text-[0.7rem] text-neutral-500 md:block">+{card.tags.length - 3}</li>
              )}
            </ul>
          )}
          <span className="mt-auto flex items-center justify-end gap-1.5 pt-4 text-xs font-medium text-neutral-400 transition-colors group-hover:text-white">
            {detailLabel}
            <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">→</span>
          </span>
        </div>
      </motion.button>

      {card.href && (
        <a
          href={card.href}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute bottom-4 left-5 z-20 inline-flex min-h-10 items-center gap-1.5 rounded-full bg-[#fff] px-4 text-xs font-semibold text-[#0a0a0a] shadow-lg transition hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 md:left-6"
        >
          {card.hrefLabel ?? "Ir al sitio"}
          <span aria-hidden="true">↗</span>
          <span className="sr-only"> · {card.title}</span>
        </a>
      )}
    </div>
  );

  return (
    <>
      {typeof document !== "undefined" ? createPortal(overlay, document.body) : null}
      {card.fit === "logo" ? (
        projectFront
      ) : (
      <motion.button
        type="button"
        layoutId={layout ? `card-${card.title}` : undefined}
        onClick={handleOpen}
        className="relative z-10 flex h-80 w-56 flex-col items-start justify-start overflow-hidden rounded-3xl bg-neutral-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-400 md:h-[40rem] md:w-96"
      >
        <div className="pointer-events-none absolute inset-x-0 top-0 z-30 h-full bg-gradient-to-b from-black/50 via-transparent to-transparent" />
        <div className="relative z-40 p-8">
          <motion.p
            layoutId={layout ? `category-${card.category}` : undefined}
            className="text-left font-sans text-sm font-medium text-white md:text-base"
          >
            {card.category}
          </motion.p>
          <motion.p
            layoutId={layout ? `title-${card.title}` : undefined}
            className="mt-2 max-w-xs text-left font-sans text-xl font-semibold [text-wrap:balance] text-white md:text-3xl"
          >
            {card.title}
          </motion.p>
        </div>
        {card.fit === "contain" ? (
          <>
            {/* Fondo: la misma imagen desenfocada llena la tarjeta */}
            {/* <img> simple: BlurImage añade blur-0 al cargar y, con
                tailwind-merge v3 sobre Tailwind v3, esa clase anula blur-2xl. */}
            <img
              src={card.src}
              alt=""
              aria-hidden="true"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 z-10 h-full w-full scale-125 object-cover opacity-40 blur-2xl"
            />
            {/* Frente: la imagen completa, sin recortes */}
            <BlurImage
              src={card.src}
              alt={alt}
              className="absolute inset-x-0 bottom-0 z-20 h-[62%] object-contain object-bottom px-4 pb-6 drop-shadow-2xl"
            />
          </>
        ) : (
          <BlurImage src={card.src} alt={alt} className="absolute inset-0 z-10 object-cover" />
        )}
      </motion.button>
      )}
    </>
  );
};


export const BlurImage = ({
  height,
  width,
  src,
  className,
  alt,
  ...rest
}: React.ImgHTMLAttributes<HTMLImageElement>) => {
  const [isLoading, setLoading] = useState(true);
  return (
    <img
      className={cn("h-full w-full transition duration-300", isLoading ? "blur-sm" : "blur-0", className)}
      onLoad={() => setLoading(false)}
      src={src}
      width={width}
      height={height}
      loading="lazy"
      decoding="async"
      alt={alt !== undefined ? alt : "Background of a beautiful view"}
      {...rest}
    />
  );
};
