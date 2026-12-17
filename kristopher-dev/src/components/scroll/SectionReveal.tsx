import { useEffect, useRef, type ReactNode } from "react";

/**
 * Entrada de cada sección como en Lagarto Rock: cuando la sección llega al 85 % de la pantalla, sus bloques
 * suben 28 px mientras aparecen, uno tras otro, y las imágenes marcadas con .reveal-clip se destapan desde abajo.
 * Solo CSS (global.css, .reveal); con reduced-motion queda todo visible desde el inicio.
 */
export function SectionReveal({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.classList.add("is-in");
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e?.isIntersecting) {
          el.classList.add("is-in");
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -15% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className="reveal">
      {children}
    </div>
  );
}
