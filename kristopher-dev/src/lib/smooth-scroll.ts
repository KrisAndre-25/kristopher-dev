/** Distancia fija entre la barra y el título de la sección, igual para todas. */
const GAP = 40;

/** Alto que tapa la barra flotante (su alto + el margen superior con el que flota). */
function navOffset() {
  const h = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--nav-h")) || 64;
  return h + 12;
}

/** Posición absoluta en la página sin contar transformaciones (las animaciones de entrada mueven el título unos px). */
function pageTop(node: HTMLElement) {
  let y = 0;
  for (let n: HTMLElement | null = node; n; n = n.offsetParent as HTMLElement | null) y += n.offsetTop;
  return y;
}

/** Posición de scroll que deja el título de la sección (su h2) a GAP px bajo la barra. */
function targetY(el: HTMLElement) {
  if (el.id === "inicio") return 0;
  const anchor = el.querySelector<HTMLElement>("h2") ?? el;
  return Math.max(0, pageTop(anchor) - navOffset() - GAP);
}

let cancelCurrent: (() => void) | null = null;

/**
 * Lleva a una sección por id con una sola animación: en cada cuadro recalcula el destino, así si se cargan
 * secciones diferidas en el camino la llegada se ajusta sola y nunca se devuelve. Rueda, toque o tecla la cancelan.
 */
export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  cancelCurrent?.();
  const root = document.documentElement;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    window.scrollTo({ top: targetY(el), behavior: "instant" as ScrollBehavior });
    return;
  }
  const startY = window.scrollY;
  const dist = Math.abs(targetY(el) - startY);
  const duration = Math.min(1100, Math.max(450, dist * 0.35));
  const t0 = performance.now();
  const easeOut = (t: number) => 1 - Math.pow(1 - t, 4);
  const prevBehavior = root.style.scrollBehavior;
  root.style.scrollBehavior = "auto"; // el CSS smooth suavizaría cada paso y la animación se arrastraría
  let raf = 0;
  const stop = () => {
    cancelAnimationFrame(raf);
    root.style.scrollBehavior = prevBehavior;
    window.removeEventListener("wheel", stop);
    window.removeEventListener("touchstart", stop);
    window.removeEventListener("keydown", stop);
    if (cancelCurrent === stop) cancelCurrent = null;
  };
  const step = (now: number) => {
    const t = Math.min(1, (now - t0) / duration);
    const y = startY + (targetY(el) - startY) * easeOut(t);
    window.scrollTo(0, y);
    if (t < 1) raf = requestAnimationFrame(step);
    else stop();
  };
  cancelCurrent = stop;
  window.addEventListener("wheel", stop, { passive: true });
  window.addEventListener("touchstart", stop, { passive: true });
  window.addEventListener("keydown", stop);
  raf = requestAnimationFrame(step);
}

/** Intercepta los enlaces internos (#seccion) para usar scrollToId. Devuelve la función de limpieza. */
export function installAnchorScroll() {
  const onClick = (e: MouseEvent) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = (e.target as Element | null)?.closest?.('a[href^="#"]') as HTMLAnchorElement | null;
    const id = a?.getAttribute("href")?.slice(1);
    if (!id || !document.getElementById(id)) return;
    e.preventDefault();
    history.replaceState(null, "", `#${id}`);
    scrollToId(id);
  };
  document.addEventListener("click", onClick);
  return () => document.removeEventListener("click", onClick);
}
