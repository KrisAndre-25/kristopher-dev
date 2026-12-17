import { Fragment } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useUiStrings } from "@/data/ui-strings";
import { SectionHeading } from "@/components/SectionHeading";
import { Cover } from "@/components/ui/cover";

/** Resumen de lo que hago en texto grande: texto regular y las partes entre ** en negrita dentro de un Cover. */
export function ProfileStatement() {
  const p = useUiStrings().perfil;
  const reduce = useReducedMotion();

  return (
    <div className="mx-auto w-full max-w-6xl">
      <SectionHeading number="01" icon="bolt" eyebrow={p.eyebrow} />
      <motion.p
        initial={reduce ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="text-[clamp(1.45rem,3.6vw,2.75rem)] font-normal leading-[1.35] tracking-tight text-neutral-300 [text-wrap:pretty]"
      >
        {p.statement.split("**").map((part, i) =>
          i % 2 ? (
<Cover key={i}>{part}</Cover>
          ) : (
            <Fragment key={i}>{part}</Fragment>
          ),
        )}
      </motion.p>
    </div>
  );
}
