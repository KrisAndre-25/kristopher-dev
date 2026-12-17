import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowLink } from "@/components/ui/arrow-button";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Code2, Factory, GraduationCap, PartyPopper, Sparkles, Stethoscope, X, type LucideIcon } from "lucide-react";
import { useContent } from "@/data/useContent";
import { useUiStrings } from "@/data/ui-strings";
import { useOnePage } from "@/data/onepage";
import { studymatchImages } from "@/data/studymatch-shots";
import { useLanguage } from "@/hooks/useLanguage";

type Img = { src: string; alt: string };
type Icon = LucideIcon;
type TimelineItem = { heading: string; period?: string; subtitle?: string; bullets?: readonly string[]; note?: string };

interface Entry {
  id: string;
  /** Experiencia laboral o proyecto propio. */
  kind: "work" | "project";
  icon: Icon;
  /** Logo o foto del lugar; sin logo se usa el ícono. */
  logo?: string;
  /** El logo no es cuadrado: se muestra completo, sin recortarlo en círculo. */
  logoContain?: boolean;
  /** Color de la empresa: brillo del ícono. */
  accent: string;
  title: string;
  role: string;
  period?: string;
  summary: string;
  /** Como máximo 3 logros, cortos. */
  points: readonly string[];
  tags: readonly string[];
  images: Img[];
  link?: { href: string; label: string };
  note?: string;
}

const LABELS = {
  es: {
    oincRole: "AI Engineer · agencia de diseño",
    oincSummary: "Agencia de diseño para la que trabajo. Desde O.inc presto servicios a Parés & Álvarez: automaticé con IA el flujo de diseño y trabajé con el cliente en dailies.",
    pyaRole: "Cliente · proyecto vía O.inc",
    pyaSummary: "Ingeniería y proyectos. Para ellos rediseñamos desde O.inc el Sistema Integral de Proyectos, su plataforma de gestión.",
    featured: "Proyecto destacado", work: "Experiencia", project: "Proyecto", open: "Ver detalle", close: "Cerrar", list: "Experiencia y proyectos" },
  en: {
    oincRole: "AI Engineer · design agency",
    oincSummary: "The design agency I work for. Through O.inc I serve Parés & Álvarez: I automated the design workflow with AI and worked with the client in dailies.",
    pyaRole: "Client · project through O.inc",
    pyaSummary: "Engineering and projects. From O.inc we redesigned their Integrated Project System, the platform they manage projects with.",
    featured: "Featured project", work: "Experience", project: "Project", open: "View details", close: "Close", list: "Experience and projects" },
};

const ease = [0.22, 1, 0.36, 1] as const;

/** Mosaico de experiencias y proyectos: cada ícono abre su detalle en un modal. */
export function ProjectCardsDemo() {
  const { project, profile, experience } = useContent();
  const t = useUiStrings();
  const op = useOnePage().projects;
  const { language } = useLanguage();
  const L = LABELS[language === "en" ? "en" : "es"];
  const tl = t.trayectoriaTimeline;
  const items = tl.items as readonly TimelineItem[];
  const oinc = items.find((i) => i.heading.includes("O.inc"));
  const lagarto = items.find((i) => i.heading.includes("Lagartopiedra"));
  const sk = experience[0];
  const dmaix = t.proyectos.dmaix;
  const lp = op.lagartopiedra;

  const entries: Entry[] = [
    {
      id: "oinc",
      logo: "LOGOS/oinc.jpg",
      kind: "work",
      icon: Sparkles,
      accent: "#22e000",
      title: "O.inc",
      role: L.oincRole,
      period: oinc?.period,
      summary: L.oincSummary,
      // Lo que hice en la agencia: automatización, benchmark y forma de trabajo con el cliente
      points: [0, 2, 3].flatMap((i) => (oinc?.bullets?.[i] ? [oinc.bullets[i]] : [])),
      tags: ["Claude Code", "Figma", "Playwright", "Trello"],
      images: [],
    },
    {
      id: "pya",
      logo: "LOGOS/pya.png",
      kind: "work",
      icon: Sparkles,
      accent: "#e3262b",
      title: "Parés & Álvarez",
      role: L.pyaRole,
      period: oinc?.period,
      summary: L.pyaSummary,
      // El rediseño que entregamos desde O.inc para P&A, con sus métricas
      points: oinc?.bullets?.[1] ? [oinc.bullets[1]] : [],
      tags: ["Figma", "Design system", "UX"],
      images: [],
      note: oinc?.note,
    },
    {
      id: "speaknosis",
      logo: "LOGOS/speaknosis_logo.svg",
      kind: "work",
      icon: Stethoscope,
      accent: "#22d3ee",
      title: sk.org.replace(" Chile SpA", ""),
      role: sk.role,
      period: sk.period,
      summary: sk.context,
      points: sk.points.slice(0, 3),
      tags: sk.tools,
      images: [
        { src: "APS2026/speaknosis1.jpeg", alt: tl.images.aps1Alt },
        { src: "capturas/speaknosis_img1.jpg", alt: tl.images.speaknosisImg1Alt },
      ],
    },
    {
      id: "lagartopiedra",
      logo: "lagartopiedra/logo.webp",
      kind: "work",
      icon: PartyPopper,
      accent: "#f59e0b",
      title: lp.title,
      role: lagarto?.heading.split(" — ")[0] ?? lp.category,
      period: lagarto?.period,
      summary: lp.blurb,
      points: (lagarto?.bullets ?? lp.features).slice(0, 3),
      tags: ["React 19", "TypeScript", "Vite", "Tailwind CSS", "GSAP"],
      images: ["1440-1-inicio", "1440-4-eventos"].map((f, i) => ({ src: `lagartopiedra/${f}.webp`, alt: lp.shots[i] })),
      link: { href: "https://lagartopiedra.cl", label: lp.linkLabel },
    },
    {
      id: "dmaix",
      logo: "LOGOS/web/dmaix.webp",
      kind: "project",
      icon: Factory,
      accent: "#10b981",
      title: dmaix.title,
      role: dmaix.category,
      summary: dmaix.blurb,
      points: dmaix.cards.flatMap((c) => ("body" in c ? [`${c.title}: ${c.body}`] : [])).slice(0, 3),
      tags: dmaix.stack,
      images: ["inicio", "piso-de-planta", "lean-six-sigma", "equipo"].map((f, i) => ({ src: `dmaix/web/${f}.webp`, alt: op.dmaixShots[i] })),
      link: { href: dmaix.link, label: dmaix.linkLabel },
    },
    {
      id: "studymatch",
      logo: "LOGOS/web/studymatch.webp",
      logoContain: true,
      kind: "project",
      icon: GraduationCap,
      accent: "#60a5fa",
      title: project.name,
      role: project.kind,
      summary: project.summary,
      points: project.challenges.map((c) => c.title).slice(0, 3),
      tags: project.stack,
      images: studymatchImages(tl.images.studymatchShots).slice(0, 2),
      note: project.isPrivate ? project.privateNote : undefined,
    },
    {
      id: "portfolio",
      logo: "ka-logo.png",
      logoContain: true,
      kind: "project",
      icon: Code2,
      accent: "#94a3b8",
      title: t.proyectos.portfolioTitle,
      role: t.proyectos.portfolioCategory,
      summary: t.proyectos.portfolioDetail,
      points: t.proyectos.portfolioFeatures.slice(0, 3),
      tags: ["React", "TypeScript", "Tailwind CSS", "Framer Motion", "Claude Code"],
      images: [],
      link: { href: profile.githubRepo, label: t.proyectos.githubLinkLabel },
    },
  ];

  const [openId, setOpenId] = useState<string | null>(null);
  const open = entries.find((e) => e.id === openId) ?? null;

  return (
    <div className="mx-auto w-full max-w-6xl">
      {/* Una fila de logos a todo el ancho; en móvil, solo los logos en tres columnas */}
      <ul className="grid grid-cols-4 gap-x-3 gap-y-8 sm:gap-x-6 lg:grid-cols-7 lg:gap-4">
        {entries.map((e, i) => (
          <PlaceIcon key={e.id} entry={e} index={i} kindLabel={L[e.kind]} openLabel={L.open} onOpen={() => setOpenId(e.id)} />
        ))}
      </ul>
      {(() => {
        const featured = entries.find((e) => e.id === "dmaix");
        return featured ? <Featured entry={featured} label={L.featured} /> : null;
      })()}
      {/* En el body: así ningún contenedor animado lo recorta y queda sobre los botones flotantes */}
      {createPortal(
        <AnimatePresence>
          {open && <Modal key={open.id} entry={open} kindLabel={L[open.kind]} closeLabel={L.close} onClose={() => setOpenId(null)} />}
        </AnimatePresence>,
        document.body,
      )}
    </div>
  );
}

/** Píldora con el ícono y el tipo (Experiencia / Proyecto), teñida con el color de la empresa. */
function Pill({ icon: Icon, accent, label }: { icon: Icon; accent: string; label: string }) {
  return (
    <span
      className="inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm font-semibold"
      style={{
        color: accent,
        borderColor: `color-mix(in srgb, ${accent} 35%, transparent)`,
        background: `color-mix(in srgb, ${accent} 12%, transparent)`,
      }}
    >
      <Icon className="h-4 w-4" strokeWidth={2} aria-hidden={true} />
      {label}
    </span>
  );
}

/** Logo redondo del lugar (o su ícono si no hay logo). */
function Avatar({ entry, size }: { entry: Entry; size: "lg" | "xl" }) {
  const Icon = entry.icon;
  const box = size === "xl" ? "h-[4.25rem] w-[4.25rem] sm:h-24 sm:w-24 lg:h-[6.5rem] lg:w-[6.5rem]" : "h-14 w-14";
  return entry.logo ? (
    <img
      src={entry.logo}
      alt=""
      loading="lazy"
      decoding="async"
      className={`${box} relative shrink-0 ${entry.logoContain ? "object-contain" : "rounded-full object-cover shadow-[0_18px_40px_-20px_rgba(0,0,0,0.8)]"}`}
    />
  ) : (
    <span
      className={`${box} relative flex shrink-0 items-center justify-center rounded-full`}
      style={{ color: entry.accent, background: `color-mix(in srgb, ${entry.accent} 16%, transparent)` }}
    >
      <Icon className={size === "xl" ? "h-1/2 w-1/2" : "h-7 w-7"} strokeWidth={1.75} aria-hidden={true} />
    </span>
  );
}

/** Logo grande de un lugar, sin marco; debajo, en escritorio, qué es. Al apretarlo se abre el detalle. */
function PlaceIcon({
  entry,
  index,
  kindLabel,
  openLabel,
  onOpen,
}: {
  entry: Entry;
  index: number;
  kindLabel: string;
  openLabel: string;
  onOpen: () => void;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.li
      initial={reduce ? false : { opacity: 0, y: 18, scale: 0.92 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.55, ease, delay: index * 0.07 }}
      className="flex justify-center"
    >
      <motion.button
        type="button"
        layoutId={reduce ? undefined : `tile-${entry.id}`}
        onClick={onOpen}
        aria-haspopup="dialog"
        aria-label={`${entry.title}, ${kindLabel}: ${openLabel}`}
        className="group flex w-full flex-col items-center gap-4 rounded-3xl p-2 text-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-400"
        style={{ ["--accent" as string]: entry.accent }}
      >
        <span className="relative transition-transform duration-500 ease-out group-hover:-translate-y-1.5 group-hover:scale-105 motion-reduce:group-hover:translate-y-0">
          {/* Halo del color de la empresa al pasar el cursor */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-60"
            style={{ background: entry.accent }}
          />
          <Avatar entry={entry} size="xl" />
        </span>
        <span className="hidden md:block">
          <span className="block text-xl font-bold tracking-tight text-white">{entry.title}</span>
          <span className="mt-1 block text-base text-neutral-400">{kindLabel}</span>
        </span>
      </motion.button>
    </motion.li>
  );
}

const SLIDE_MS = 4000;

/**
 * Un proyecto abierto, en breve: qué es, el enlace y sus capturas pasando solas. Al pasar el cursor se pausa;
 * las barras de abajo muestran el avance y llevan a cada captura.
 */
function Featured({ entry, label }: { entry: Entry; label: string }) {
  const reduce = useReducedMotion();
  const shots = entry.images;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);

  // Solo avanza cuando se ve y nadie la está mirando con el cursor
  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(!!e?.isIntersecting), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (reduce || paused || !inView || shots.length < 2) return;
    const id = window.setTimeout(() => setIndex((i) => (i + 1) % shots.length), SLIDE_MS);
    return () => window.clearTimeout(id);
  }, [index, paused, inView, reduce, shots.length]);

  const running = !reduce && !paused && inView;
  const shot = shots[index];

  return (
    <article
      className="mt-16 grid items-center gap-8 border-t border-white/10 pt-12 md:mt-20 md:grid-cols-[1fr_1.2fr] md:gap-14 md:pt-16"
      style={{ ["--accent" as string]: entry.accent }}
    >
      <div>
        <p className="text-2xl font-semibold tracking-tight md:text-3xl" style={{ color: entry.accent }}>
          {label}
        </p>
        {/* El nombre del proyecto llamativo: degradado en movimiento lento */}
        <h3 className="gradient-pan mt-1 bg-[linear-gradient(100deg,#7dd3fc_0%,#3b82f6_30%,#2dd4bf_55%,#3b82f6_75%,#7dd3fc_100%)] bg-[length:200%_100%] bg-clip-text pb-[0.06em] text-[clamp(4.5rem,11vw,8.5rem)] font-black leading-[0.95] tracking-[-0.04em] text-transparent">
          {entry.title}
        </h3>
        <p className="mt-4 max-w-md text-xl leading-relaxed text-neutral-300 md:text-2xl">{entry.summary}</p>
        {/* El pie de cada captura cambia con ella */}
        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={index}
            initial={reduce ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.3 }}
            className="mt-6 text-base text-neutral-500"
          >
            {shot?.alt}
          </motion.p>
        </AnimatePresence>
        {entry.link && (
          <div className="mt-8">
            <FeaturedLink href={entry.link.href} label={entry.link.label} />
          </div>
        )}
      </div>

      {shots.length > 0 && (
        <div
          ref={boxRef}
          onPointerEnter={(e) => e.pointerType === "mouse" && setPaused(true)}
          onPointerLeave={(e) => e.pointerType === "mouse" && setPaused(false)}
          className="group relative"
        >
          <div className="reveal-clip relative aspect-[16/10] overflow-hidden rounded-2xl border border-white/10 bg-neutral-900">
            <AnimatePresence initial={false}>
              <motion.img
                key={shot.src}
                src={shot.src}
                alt={shot.alt}
                decoding="async"
                initial={reduce ? false : { opacity: 0, scale: 1.06 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduce ? undefined : { opacity: 0 }}
                transition={{ opacity: { duration: 0.7 }, scale: { duration: SLIDE_MS / 1000 + 0.7, ease: "linear" } }}
                className="absolute inset-0 h-full w-full object-cover object-top"
              />
            </AnimatePresence>
            <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
          </div>
          {/* Barras de avance: también llevan a cada captura */}
          <div className="mt-4 flex gap-2" role="group" aria-label={label}>
            {shots.map((s, i) => (
              <button
                key={s.src}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={s.alt}
                aria-current={i === index ? "true" : undefined}
                className="group/bar relative h-6 flex-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
              >
                <span className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 overflow-hidden rounded-full bg-white/15 transition-colors group-hover/bar:bg-white/30">
                  <span
                    key={i === index ? `on-${index}` : `off-${i}`}
                    className="absolute inset-y-0 left-0 rounded-full"
                    style={{
                      background: entry.accent,
                      width: i < index ? "100%" : "0%",
                      // La barra actual se llena en lo que dura la captura y se congela si se pausa
                      animation: i === index && !reduce ? `featured-bar ${SLIDE_MS}ms linear forwards` : undefined,
                      animationPlayState: running ? "running" : "paused",
                    }}
                  />
                </span>
              </button>
            ))}
          </div>
        </div>
      )}
    </article>
  );
}

/** Enlace llamativo del proyecto destacado. */
function FeaturedLink({ href, label }: { href: string; label: string }) {
  return (
    <ArrowLink href={href} target="_blank" rel="noopener noreferrer">
      {label}
    </ArrowLink>
  );
}

function Modal({
  entry,
  kindLabel,
  closeLabel,
  onClose,
}: {
  entry: Entry;
  kindLabel: string;
  closeLabel: string;
  onClose: () => void;
}) {
  const reduce = useReducedMotion();
  const closeRef = useRef<HTMLButtonElement>(null);
  const Icon = entry.icon;
  const titleId = `modal-${entry.id}`;

  // Escape cierra, el foco entra al modal, y la página de fondo no se mueve
  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    closeRef.current?.focus({ preventScroll: true });
    const root = document.documentElement;
    const overflow = root.style.overflow;
    root.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      root.style.overflow = overflow;
      prev?.focus({ preventScroll: true });
    };
  }, [onClose]);

  const item = (i: number) =>
    reduce
      ? {}
      : { initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.45, ease, delay: 0.15 + i * 0.06 } };

  return (
    <div className="fixed inset-0 z-[300] flex items-end justify-center sm:items-center sm:p-6">
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 bg-black/70 backdrop-blur-md"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      />
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        layoutId={reduce ? undefined : `tile-${entry.id}`}
        transition={{ type: "spring", stiffness: 260, damping: 30 }}
        className="relative flex max-h-[92svh] w-full max-w-3xl flex-col overflow-hidden rounded-t-3xl border border-white/10 bg-neutral-950 shadow-2xl sm:rounded-3xl"
        style={{ ["--accent" as string]: entry.accent }}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full opacity-25 blur-3xl"
          style={{ background: entry.accent }}
        />
        <div className="relative overflow-y-auto overscroll-contain p-7 md:p-10">
          <div className="flex items-start justify-between gap-4">
            <span className="flex items-center gap-3">
              <Avatar entry={entry} size="lg" />
              <Pill icon={Icon} accent={entry.accent} label={kindLabel} />
            </span>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label={closeLabel}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-neutral-300 transition hover:rotate-90 hover:border-white/30 hover:text-white focus-visible:outline-2 focus-visible:outline-sky-400"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <motion.p {...item(0)} className="mt-6 min-h-5 text-sm font-semibold uppercase tracking-[0.18em] text-neutral-500">
            {entry.period}
          </motion.p>
          <motion.h3 {...item(1)} id={titleId} className="mt-2 text-3xl font-bold tracking-tight text-white md:text-4xl">
            {entry.title}
          </motion.h3>
          <motion.p {...item(1)} className="mt-1 text-lg text-neutral-400">
            {entry.role}
          </motion.p>
          <motion.p {...item(2)} className="mt-6 text-lg leading-relaxed text-neutral-200 md:text-xl">
            {entry.summary}
          </motion.p>

          {entry.points.length > 0 && (
            <motion.ul {...item(3)} className="mt-6 space-y-3">
              {entry.points.map((p) => (
                <li key={p} className="flex gap-3 text-base leading-relaxed text-neutral-300 md:text-lg">
                  <span aria-hidden="true" className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: entry.accent }} />
                  {p}
                </li>
              ))}
            </motion.ul>
          )}

          {entry.images.length > 0 && (
            <motion.ul {...item(4)} className="mt-7 grid grid-cols-2 gap-3">
              {entry.images.slice(0, 2).map((img) => (
                <li key={img.src} className="relative overflow-hidden rounded-2xl border border-white/10">
                  <img src={img.src} alt={img.alt} loading="lazy" decoding="async" className="aspect-video w-full object-cover object-top" />
                  <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                </li>
              ))}
            </motion.ul>
          )}

          <motion.ul {...item(5)} className="mt-7 flex flex-wrap gap-2">
            {entry.tags.map((tag) => (
              <li key={tag} className="rounded-full border border-white/10 bg-neutral-900 px-3 py-1 font-mono text-sm text-sky-300">
                {tag}
              </li>
            ))}
          </motion.ul>

          {entry.note && (
            <motion.p {...item(6)} className="mt-6 text-base italic text-neutral-400">
              {entry.note}
            </motion.p>
          )}

          {entry.link && (
            <motion.a
              {...item(6)}
              href={entry.link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-base font-semibold text-neutral-950 transition hover:bg-sky-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
            >
              {entry.link.label}
              <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
            </motion.a>
          )}
        </div>
      </motion.div>
    </div>
  );
}
