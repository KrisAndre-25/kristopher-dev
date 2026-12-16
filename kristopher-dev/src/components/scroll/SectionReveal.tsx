import type { ReactNode } from "react";
import { motion } from "framer-motion";

/** Aparición suave de cada sección al entrar en pantalla (una vez).
 *  Con reduced-motion, el MotionConfig de App la deja estática. */
export function SectionReveal({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
