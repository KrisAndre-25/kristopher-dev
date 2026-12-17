import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { IconBrandGmail, IconBrandLinkedin, IconBrandWhatsapp } from "@tabler/icons-react";
import { useContent } from "@/data/useContent";

type Channel = { label: string; href: string; icon: ReactNode; accent: string; external?: boolean };

const ICON = "h-full w-full";

/** Contacto: solo los íconos de cada red, grandes y sin marco. El CV y GitHub van en el inicio. */
export function ContactDemo() {
  const { profile, mailtoUrl, whatsappUrl } = useContent();
  const reduce = useReducedMotion();

  const channels: Channel[] = [
    { label: "Gmail", href: mailtoUrl, accent: "#ea4335", icon: <IconBrandGmail className={ICON} stroke={1.4} /> },
    { label: "WhatsApp", href: whatsappUrl, external: true, accent: "#25D366", icon: <IconBrandWhatsapp className={ICON} stroke={1.4} /> },
    { label: "LinkedIn", href: profile.linkedin, external: true, accent: "#3b8ff0", icon: <IconBrandLinkedin className={ICON} stroke={1.4} /> },
  ];

  return (
    <ul className="mx-auto flex w-full max-w-6xl flex-wrap items-center gap-10 sm:gap-14 md:gap-20">
      {channels.map((c, i) => (
        <motion.li
          key={c.label}
          initial={reduce ? false : { opacity: 0, y: 20, scale: 0.9 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, ease: [0.215, 0.61, 0.355, 1], delay: i * 0.08 }}
        >
          <a
            href={c.href}
            {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            aria-label={c.label}
            title={c.label}
            className="group relative block h-20 w-20 rounded-full transition-transform duration-300 hover:-translate-y-1.5 hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-sky-400 motion-reduce:hover:translate-y-0 sm:h-24 sm:w-24 md:h-28 md:w-28"
            style={{ color: c.accent }}
          >
            {/* Brillo del color de la red al pasar el cursor */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-50"
              style={{ background: c.accent }}
            />
            <span aria-hidden="true" className="relative block h-full w-full">
              {c.icon}
            </span>
          </a>
        </motion.li>
      ))}
    </ul>
  );
}
