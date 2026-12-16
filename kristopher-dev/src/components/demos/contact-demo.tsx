import { useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Download, Mail, Send } from "lucide-react";
import { IconBrandGithub, IconBrandLinkedin, IconBrandWhatsapp } from "@tabler/icons-react";
import { WordLoader } from "@/components/ui/word-loader";
import { useContent } from "@/data/useContent";
import { useUiStrings } from "@/data/ui-strings";
import { useLanguage } from "@/hooks/useLanguage";
import { openMail } from "@/lib/mail";

const ease = [0.22, 1, 0.36, 1] as const;
const randomInt = (max: number) => Math.floor(Math.random() * max) + 1;
const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400";
const field =
  "w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 text-sm text-white outline-none transition placeholder:text-neutral-600 hover:border-white/20 focus:border-sky-400/60 focus:bg-white/[0.05] focus:ring-2 focus:ring-sky-400/20";

type Channel = { label: string; value: string; href: string; icon: ReactNode; download?: string; external?: boolean };

/**
 * Contacto en una sola tarjeta: canales directos a la izquierda y el
 * formulario (abre el correo con el mensaje redactado) a la derecha.
 */
export function ContactDemo() {
  const { profile, mailSubject, mailtoUrl, whatsappUrl } = useContent();
  const t = useUiStrings();
  const c = t.contacto;
  const f = c.form;
  const { language } = useLanguage();
  const reduced = useReducedMotion();

  const [a, setA] = useState(() => randomInt(8));
  const [b, setB] = useState(() => randomInt(8));
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);
  const honeypotRef = useRef<HTMLInputElement>(null);
  const captchaRef = useRef<HTMLInputElement>(null);
  const ids = { name: useId(), email: useId(), message: useId(), captcha: useId(), status: useId() };

  const resetCaptcha = () => {
    setA(randomInt(8));
    setB(randomInt(8));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (honeypotRef.current?.value) {
      setStatus("error");
      setErrorMsg(f.errorHoneypot);
      return;
    }
    const name = nameRef.current?.value.trim() ?? "";
    const email = emailRef.current?.value.trim() ?? "";
    const message = messageRef.current?.value.trim() ?? "";
    if (!name || !email || !message) {
      setStatus("error");
      setErrorMsg(f.errorRequired);
      return;
    }
    if (Number(captchaRef.current?.value) !== a + b) {
      setStatus("error");
      setErrorMsg(f.errorCaptcha);
      resetCaptcha();
      if (captchaRef.current) captchaRef.current.value = "";
      captchaRef.current?.focus();
      return;
    }
    setStatus("sending");
    window.setTimeout(() => {
      const nameLabel = language === "en" ? "Name" : "Nombre";
      const emailLabel = language === "en" ? "Email" : "Correo";
      const body = `${nameLabel}: ${name}\n${emailLabel}: ${email}\n\n${message}`;
      openMail(`mailto:${profile.email}?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(body)}`);
      setStatus("sent");
      resetCaptcha();
      if (messageRef.current) messageRef.current.value = "";
      if (captchaRef.current) captchaRef.current.value = "";
    }, 450); // corto: el navegador solo deja abrir otra pestaña poco después del clic
  };

  const channels: Channel[] = [
    { label: f.email, value: profile.email, href: mailtoUrl, icon: <Mail className="h-[18px] w-[18px]" strokeWidth={1.75} /> },
    { label: "LinkedIn", value: "Kristopher Astudillo", href: profile.linkedin, external: true, icon: <IconBrandLinkedin className="h-[18px] w-[18px]" stroke={1.75} /> },
    { label: "GitHub", value: "@KrisAndre-25", href: profile.github, external: true, icon: <IconBrandGithub className="h-[18px] w-[18px]" stroke={1.75} /> },
    { label: "WhatsApp", value: c.card.whatsapp, href: whatsappUrl, external: true, icon: <IconBrandWhatsapp className="h-[18px] w-[18px]" stroke={1.75} /> },
    { label: "CV", value: c.card.descargarCv, href: profile.cv, download: profile.cvName, icon: <Download className="h-[18px] w-[18px]" strokeWidth={1.75} /> },
  ];

  const rise = reduced
    ? {}
    : { initial: { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.25 }, transition: { duration: 0.6, ease } };

  return (
    <motion.div
      {...rise}
      className="mx-auto max-w-5xl rounded-[2rem] bg-gradient-to-br from-sky-400/40 via-white/10 to-blue-600/40 p-px shadow-[0_40px_120px_-60px_rgba(37,99,235,0.55)]"
    >
      <div className="relative grid overflow-hidden rounded-[calc(2rem-1px)] bg-neutral-950 lg:grid-cols-[0.85fr_1.15fr]">
        <span aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-blue-600/15 blur-3xl" />

        {/* ── Canales directos ── */}
        <div className="relative border-b border-white/10 p-6 sm:p-8 lg:border-b-0 lg:border-r">
          <p className="font-mono text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-neutral-500">{c.channelsTitle}</p>
          <ul className="mt-4 divide-y divide-white/10">
            {channels.map((ch) => (
              <li key={ch.label}>
                <a
                  href={ch.href}
                  {...(ch.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  {...(ch.download ? { download: ch.download } : {})}
                  className={`group flex items-center gap-4 rounded-lg py-3.5 transition ${focusRing}`}
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 text-neutral-400 transition group-hover:border-sky-400/40 group-hover:text-sky-300">
                    {ch.icon}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[0.7rem] font-medium uppercase tracking-wider text-neutral-500">{ch.label}</span>
                    <span className="block truncate text-sm font-medium text-neutral-100 transition group-hover:text-white">{ch.value}</span>
                  </span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 text-neutral-600 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-sky-300"
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* ── Formulario ── */}
        <form onSubmit={handleSubmit} noValidate className="relative flex flex-col gap-4 p-6 sm:p-8">
          <div>
            <h3 className="text-xl font-semibold tracking-tight text-white">{f.heading}</h3>
            <p className="mt-1 text-sm text-neutral-500">{f.subheading}</p>
          </div>

          {/* Honeypot: invisible para personas, visible para bots */}
          <div aria-hidden="true" className="absolute h-px w-px overflow-hidden [clip:rect(0,0,0,0)]">
            <label htmlFor="website">{language === "en" ? "Website" : "Sitio web"}</label>
            <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" ref={honeypotRef} />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor={ids.name} className="mb-1.5 block text-xs font-medium text-neutral-400">{f.name}</label>
              <input id={ids.name} ref={nameRef} type="text" required aria-required="true" autoComplete="name" className={`${field} h-11`} />
            </div>
            <div>
              <label htmlFor={ids.email} className="mb-1.5 block text-xs font-medium text-neutral-400">{f.email}</label>
              <input id={ids.email} ref={emailRef} type="email" required aria-required="true" autoComplete="email" className={`${field} h-11`} />
            </div>
          </div>

          <div>
            <label htmlFor={ids.message} className="mb-1.5 block text-xs font-medium text-neutral-400">{f.message}</label>
            <textarea id={ids.message} ref={messageRef} required aria-required="true" rows={4} className={`${field} resize-none py-3`} />
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <label htmlFor={ids.captcha} className="mb-1.5 block text-xs font-medium text-neutral-400">
                {`${f.captchaLabel} ${a} + ${b}?`}
              </label>
              <input
                id={ids.captcha}
                ref={captchaRef}
                type="number"
                required
                aria-required="true"
                aria-describedby={ids.status}
                inputMode="numeric"
                className={`${field} h-11 sm:w-28`}
              />
            </div>
            <button
              type="submit"
              disabled={status === "sending"}
              className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-neutral-950 transition hover:-translate-y-0.5 disabled:opacity-60 ${focusRing}`}
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              {f.submit}
            </button>
          </div>

          <p
            id={ids.status}
            role="status"
            aria-live="polite"
            className={`min-h-5 text-sm ${status === "error" ? "text-red-400" : status === "sent" ? "text-emerald-400" : "text-neutral-400"}`}
          >
            {status === "sending" && <WordLoader prefix={f.sendingPrefix} words={f.sendingWords} />}
            {status === "sent" && f.success}
            {status === "error" && errorMsg}
          </p>
        </form>
      </div>
    </motion.div>
  );
}
