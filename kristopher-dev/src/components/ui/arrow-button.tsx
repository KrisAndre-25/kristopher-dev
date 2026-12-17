import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "outline";

const Arrow = ({ copy }: { copy?: boolean }) => (
  <svg
    viewBox="0 0 14 15"
    fill="none"
    aria-hidden="true"
    className={cn("arrow-btn__svg", copy && "arrow-btn__svg--copy")}
  >
    <path
      d="M13.376 11.552l-.264-10.44-10.44-.24.024 2.28 6.96-.048L.2 12.56l1.488 1.488 9.432-9.432-.048 6.912 2.304.024z"
      fill="currentColor"
    />
  </svg>
);

function Inner({ children }: { children: ReactNode }) {
  return (
    <>
      <span className="arrow-btn__icon">
        <Arrow />
        <Arrow copy />
      </span>
      <span className="arrow-btn__label">{children}</span>
    </>
  );
}

/** Botón con círculo y flecha que sale y vuelve a entrar al pasar el cursor. Estilos en global.css (.arrow-btn). */
export function ArrowLink({
  variant = "primary",
  className,
  children,
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement> & { variant?: Variant }) {
  return (
    <a {...props} className={cn("arrow-btn", variant === "outline" && "arrow-btn--outline", className)}>
      <Inner>{children}</Inner>
    </a>
  );
}

export function ArrowButton({
  variant = "primary",
  className,
  children,
  type = "button",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant }) {
  return (
    <button {...props} type={type} className={cn("arrow-btn", variant === "outline" && "arrow-btn--outline", className)}>
      <Inner>{children}</Inner>
    </button>
  );
}
