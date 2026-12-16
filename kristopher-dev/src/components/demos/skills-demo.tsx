import { motion } from "framer-motion";
import { TabSwitcher, type TabSwitcherItem } from "@/components/ui/tab-switcher";
import { SectionHeading } from "@/components/SectionHeading";
import { useUiStrings } from "@/data/ui-strings";

/** Una imagen propia por habilidad, en el mismo orden que `habilidades.transferable`. */
const skillImages = [
  "APS2026/speaknosis2.jpeg", // Comunicación: stand en la EXPO APS
  "APS2026/speaknosis1.jpeg", // Multidisciplinario: equipo en el escenario
  "skills/kanban.svg", // Metodología ágil: tablero Kanban
  "APS2026/speaknosis3.jpeg", // Calma bajo presión: transcripción en vivo
  "certificados/CertificadoDesafiolatam.jpeg", // Enseñar: Duplas Intergeneracionales
  "skills/mejora-continua-dmaix.webp", // Mejora continua: DMAIX iterado de V1 a V2 con feedback del taller
];

export function SkillsDemo() {
  const h = useUiStrings().habilidades;

  const items: TabSwitcherItem[] = h.transferable.map((skill, i) => ({
    title: skill.title,
    description: skill.description,
    image: skillImages[i % skillImages.length],
    imageAlt: skill.title,
  }));

  return (
    <div className="mx-auto max-w-6xl px-4">
      <div className="text-center">
        <SectionHeading number="02" eyebrow={h.eyebrow} title={h.title} />
        <p className="mx-auto mt-3 max-w-2xl text-sm text-neutral-400 sm:text-base">{h.transferLead}</p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="mt-14"
      >
        <TabSwitcher
          items={items}
          label={h.transferTitle}
          pauseLabel={h.pauseLabel}
          playLabel={h.playLabel}
        />
      </motion.div>

    </div>
  );
}
