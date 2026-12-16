"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  IconHome,
  IconTerminal2,
  IconSparkles,
  IconFolderCode,
  IconCertificate,
  IconRoute,
  IconWorld,
  IconMail,
  IconChevronDown,
  IconBrandGithub,
} from "@tabler/icons-react";
import {
  Navbar,
  NavBody,
  MobileNav,
  MobileNavHeader,
  MobileNavMenu,
  MobileNavToggle,
  NavbarLogo,
} from "@/components/ui/resizable-navbar";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Download } from "lucide-react";
import { useOnePage } from "@/data/onepage";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { scrollToId } from "@/lib/smooth-scroll";
import { LanguageToggle } from "@/components/ui/language-toggle";
import { useContent } from "@/data/useContent";
import { useUiStrings } from "@/data/ui-strings";
import { useLanguage } from "@/hooks/useLanguage";
import { useActiveSection } from "@/hooks/useEnvironment";

// Sin color propio: hereda `currentColor` del enlace que lo envuelve, así el
// estado activo/hover de `FloatingDock` (que sí cambia de color) también
// tiñe el ícono — antes quedaba fijo en neutral-300 sin importar el estado.
const iconClass = "h-full w-full";

function scrollToContact() {
  scrollToId("contacto");
}

type FloatingDockItem = { title: string; icon: ReactNode; href: string };

export function NavbarDemo() {
  const { profile } = useContent();
  const t = useUiStrings();
  const [isOpen, setIsOpen] = useState(false);

  const items: FloatingDockItem[] = [
    { title: t.nav.inicio, href: "#inicio", icon: <IconHome className={iconClass} /> },
    { title: t.nav.stack, href: "#tecnologias", icon: <IconTerminal2 className={iconClass} /> },
    { title: t.nav.habilidades, href: "#habilidades", icon: <IconSparkles className={iconClass} /> },
    { title: t.nav.proyectos, href: "#proyectos", icon: <IconFolderCode className={iconClass} /> },
    { title: t.nav.certificaciones, href: "#certificaciones", icon: <IconCertificate className={iconClass} /> },
    { title: t.nav.trayectoria, href: "#trayectoria", icon: <IconRoute className={iconClass} /> },
    { title: t.nav.disponibilidad, href: "#disponibilidad", icon: <IconWorld className={iconClass} /> },
    { title: t.nav.contacto, href: "#contacto", icon: <IconMail className={iconClass} /> },
  ];

  const activeId = useActiveSection(items.map((item) => item.href.slice(1)));
  const activeHref = `#${activeId}`;
  const cvLabel = useOnePage().hero.cv;

  // Mientras el menú móvil está abierto, los botones flotantes (chat y
  // WhatsApp) se ocultan para no tapar sus opciones.
  useEffect(() => {
    const root = document.documentElement;
    if (isOpen) root.dataset.navOpen = "";
    else delete root.dataset.navOpen;
    return () => {
      delete root.dataset.navOpen;
    };
  }, [isOpen]);

  return (
    <Navbar>
      <NavBody>
        <NavbarLogo>
          <img
            src="/favicon-16x16.png"
            alt=""
            width={20}
            height={20}
            className="h-5 w-5 shrink-0"
            aria-hidden="true"
          />
          <span className="sr-only xl:not-sr-only">{profile.name}</span>
        </NavbarLogo>

        <NavLinks items={items} activeHref={activeHref} />

        <div className="relative z-20 hidden shrink-0 items-center gap-2 lg:flex">
          <ThemeToggle />
          <LanguageToggle />

          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            title="GitHub"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-neutral-200 transition hover:-translate-y-0.5 hover:border-sky-400/60 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
          >
            <IconBrandGithub className="h-[18px] w-[18px]" aria-hidden="true" />
          </a>

          {/* CV: descarga directa. En lg solo ícono + "CV"; en xl el texto completo. */}
          <a
            href={profile.cv}
            download={profile.cvName}
            aria-label={cvLabel}
            title={cvLabel}
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-white/15 px-3.5 text-sm font-semibold text-neutral-200 transition hover:-translate-y-0.5 hover:border-sky-400/60 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span className="xl:hidden">CV</span>
            <span className="hidden xl:inline">{cvLabel}</span>
          </a>

          <button
            type="button"
            onClick={scrollToContact}
            aria-label={t.navbar.contactAria}
            className="inline-block rounded-full bg-white px-4 py-2 text-sm font-semibold text-neutral-950 shadow-[0_2px_20px_-4px_rgba(255,255,255,0.3)] transition duration-200 hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
          >
            {t.navbar.hablemos}
          </button>
        </div>
      </NavBody>

      <MobileNav>
        <MobileNavHeader>
          <NavbarLogo>
          <img
            src="/favicon-16x16.png"
            alt=""
            width={20}
            height={20}
            className="h-5 w-5 shrink-0"
            aria-hidden="true"
          />
          {profile.name}
        </NavbarLogo>
          <div className="relative z-20 flex items-center gap-1">
            <ThemeToggle />
            <MobileNavToggle isOpen={isOpen} onClick={() => setIsOpen((v) => !v)} />
          </div>
        </MobileNavHeader>
        <MobileNavMenu isOpen={isOpen} onClose={() => setIsOpen(false)}>
          {items.map((item) => {
            const isActive = item.href === activeHref;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                aria-current={isActive ? "true" : undefined}
                className={`flex w-full items-center gap-3 rounded-lg px-2 py-2 text-base font-medium transition-colors ${
                  isActive ? "bg-sky-400/10 text-sky-300" : "text-neutral-200 hover:text-white"
                }`}
              >
                <span className="h-4 w-4">{item.icon}</span>
                {item.title}
              </a>
            );
          })}

          <div className="flex w-full items-center justify-between border-t border-white/10 pt-3">
            <span className="text-xs font-medium text-neutral-400">{t.navbar.languageAria}</span>
            <LanguageToggle />
          </div>

          <a
            href={profile.cv}
            download={profile.cvName}
            onClick={() => setIsOpen(false)}
            className="mt-2 flex w-full items-center justify-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-sm font-semibold text-neutral-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            {cvLabel}
          </a>

          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setIsOpen(false)}
            className="flex w-full items-center justify-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-sm font-semibold text-neutral-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
          >
            <IconBrandGithub className="h-4 w-4" aria-hidden="true" />
            GitHub
          </a>

          <button
            type="button"
            onClick={() => {
              setIsOpen(false);
              scrollToContact();
            }}
            aria-label={t.navbar.contactAria}
            className="w-full rounded-full bg-white px-4 py-2.5 text-center text-sm font-semibold text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
          >
            {t.navbar.hablemos}
          </button>
        </MobileNavMenu>
      </MobileNav>
    </Navbar>
  );
}

/** Secciones que van en la barra; el resto entra en "Más". Inicio lo cubre
 *  el logo y Contacto el botón "Hablemos", así la barra respira. */
const PRIMARY = ["#tecnologias", "#habilidades", "#proyectos", "#trayectoria"];
const SECONDARY = ["#certificaciones", "#disponibilidad"];

function NavLinks({ items, activeHref }: { items: FloatingDockItem[]; activeHref: string }) {
  const { language } = useLanguage();
  const primary = items.filter((i) => PRIMARY.includes(i.href));
  const secondary = items.filter((i) => SECONDARY.includes(i.href));
  const moreActive = SECONDARY.includes(activeHref);
  const [open, setOpen] = useState(false);
  const moreRef = useRef<HTMLLIElement>(null);

  // Cierra "Más" al hacer clic fuera o con Escape
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!moreRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const linkClass = (active: boolean) =>
    cn(
      "relative flex h-10 items-center whitespace-nowrap px-3.5 text-sm font-medium tracking-wide transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 xl:px-4",
      active ? "text-white" : "text-neutral-400 hover:text-white",
    );

  const underline = (
    <motion.span
      layoutId="nav-underline"
      aria-hidden="true"
      className="absolute inset-x-3.5 -bottom-0.5 h-[2px] rounded-full bg-blue-400 xl:inset-x-4"
      transition={{ type: "spring", stiffness: 420, damping: 34 }}
    />
  );

  return (
    <nav aria-label={language === "en" ? "Sections" : "Secciones"} className="relative z-20 flex min-w-0 flex-1 justify-center">
      <ul className="flex items-center gap-1 xl:gap-2">
        {primary.map((item) => {
          const isActive = item.href === activeHref;
          return (
            <li key={item.href} className="relative">
              <a href={item.href} aria-current={isActive ? "true" : undefined} className={linkClass(isActive)}>
                {item.title}
                {isActive && underline}
              </a>
            </li>
          );
        })}

        <li ref={moreRef} className="relative">
          <button
            type="button"
            aria-expanded={open}
            aria-haspopup="true"
            onClick={() => setOpen((v) => !v)}
            className={cn(linkClass(moreActive), "gap-1.5")}
          >
            {language === "en" ? "More" : "Más"}
            <IconChevronDown
              className={cn("h-3.5 w-3.5 transition-transform duration-200", open && "rotate-180")}
              aria-hidden="true"
            />
            {moreActive && underline}
          </button>

          {open && (
            <motion.ul
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.18 }}
              className="absolute left-0 top-full mt-3 w-56 rounded-2xl border border-white/10 bg-neutral-950/95 p-1.5 shadow-2xl shadow-black/50 backdrop-blur-xl"
            >
              {secondary.map((item) => {
                const isActive = item.href === activeHref;
                return (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={() => setOpen(false)}
                      aria-current={isActive ? "true" : undefined}
                      className={cn(
                        "flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm transition-colors",
                        isActive ? "bg-blue-500/10 text-white" : "text-neutral-300 hover:bg-white/5 hover:text-white",
                      )}
                    >
                      <span className="h-4 w-4 text-blue-400" aria-hidden="true">
                        {item.icon}
                      </span>
                      {item.title}
                    </a>
                  </li>
                );
              })}
            </motion.ul>
          )}
        </li>
      </ul>
    </nav>
  );
}
