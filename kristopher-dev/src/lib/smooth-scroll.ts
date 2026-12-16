/** Lleva a una sección por id con el scroll suave nativo del navegador. */
export function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}
