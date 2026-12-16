/**
 * En computador casi nadie tiene un programa de correo configurado y
 * `mailto:` no hace nada (el "correo no funciona"). Ahí se abre Gmail en otra
 * pestaña con el mismo destinatario, asunto y mensaje. En celular se deja
 * `mailto:`, que abre la app de correo.
 */
export function prefersWebMail(): boolean {
  return window.matchMedia("(hover: hover) and (pointer: fine)").matches;
}

/** Convierte un `mailto:` en la URL de redacción de Gmail. */
export function mailtoToGmail(mailto: string): string {
  const url = new URL(mailto);
  const params = new URLSearchParams({
    view: "cm",
    fs: "1",
    to: decodeURIComponent(url.pathname),
    su: url.searchParams.get("subject") ?? "",
    body: url.searchParams.get("body") ?? "",
  });
  return `https://mail.google.com/mail/?${params.toString()}`;
}

/** Abre el correo: Gmail en computador, `mailto:` en celular. */
export function openMail(mailto: string) {
  if (prefersWebMail()) window.open(mailtoToGmail(mailto), "_blank", "noopener");
  else window.location.href = mailto;
}

/**
 * Un solo listener para TODOS los enlaces `mailto:` del sitio (tarjeta de
 * contacto, footer, chat…), así ningún enlace queda sin la alternativa web.
 */
export function installMailFallback() {
  document.addEventListener("click", (event) => {
    if (event.defaultPrevented || event.button !== 0) return;
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const link = (event.target as Element | null)?.closest?.('a[href^="mailto:"]') as HTMLAnchorElement | null;
    if (!link || !prefersWebMail()) return;
    event.preventDefault();
    window.open(mailtoToGmail(link.href), "_blank", "noopener");
  });
}
