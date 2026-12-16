import { useCallback, useSyncExternalStore } from "react";

/**
 * Tema claro/oscuro con UNA sola fuente de verdad: la clase `theme-light`
 * del <html>. index.html la aplica antes del primer pintado (sin parpadeo)
 * y todos los switches leen y escriben aquí, así nunca quedan dos estados
 * distintos (el bug anterior: cada switch tenía su propio useState y el
 * del menú móvil apuntaba, por id duplicado, al switch oculto de escritorio).
 */
export type ColorMode = "dark" | "light";

const STORAGE_KEY = "kd-theme";
const listeners = new Set<() => void>();

function read(): ColorMode {
  return document.documentElement.classList.contains("theme-light") ? "light" : "dark";
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

export function setColorMode(mode: ColorMode) {
  const root = document.documentElement;
  root.classList.add("theme-switching");
  root.classList.toggle("theme-light", mode === "light");
  root.querySelector<HTMLMetaElement>('meta[name="theme-color"]')?.setAttribute(
    "content",
    mode === "light" ? "#fafafb" : "#0a0a0a",
  );
  window.setTimeout(() => root.classList.remove("theme-switching"), 400);
  try {
    localStorage.setItem(STORAGE_KEY, mode);
  } catch {
    /* modo privado: el tema sigue funcionando en esta visita */
  }
  listeners.forEach((l) => l());
}

export function useColorMode() {
  const mode = useSyncExternalStore(subscribe, read, () => "dark" as ColorMode);
  const toggle = useCallback(() => setColorMode(read() === "light" ? "dark" : "light"), []);
  return { mode, toggle };
}
