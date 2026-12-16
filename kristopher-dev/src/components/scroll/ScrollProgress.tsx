import { motion, useScroll, useSpring } from "framer-motion";

/** Barra fina de progreso de lectura (azul), arriba de todo.
 *  Solo anima transform, así no cuesta rendimiento en móvil. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.3 });
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[120] h-[2px] origin-left bg-gradient-to-r from-blue-600 via-blue-400 to-white/80"
    />
  );
}
