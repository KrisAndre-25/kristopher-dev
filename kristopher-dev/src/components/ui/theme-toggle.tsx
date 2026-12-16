import { Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";
import { useColorMode } from "@/hooks/useColorMode";
import { useLanguage } from "@/hooks/useLanguage";

/**
 * Switch de tema. Es un <button> (sin id ni <label for>), con un área táctil
 * de 44×44 px aunque la pista visible mida 52×28, y estado compartido vía
 * useColorMode: puede haber varias instancias y todas se mueven juntas.
 */
export function ThemeToggle({ className }: { className?: string }) {
  const { mode, toggle } = useColorMode();
  const { language } = useLanguage();
  const isLight = mode === "light";
  const label =
    language === "en"
      ? isLight ? "Switch to dark mode" : "Switch to light mode"
      : isLight ? "Cambiar a modo oscuro" : "Cambiar a modo claro";

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isLight}
      aria-label={label}
      title={label}
      onClick={toggle}
      className={cn(
        "group relative inline-flex h-11 min-w-11 shrink-0 touch-manipulation items-center justify-center rounded-full",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="relative flex h-7 w-[52px] items-center rounded-full border border-white/15 bg-neutral-900 px-[3px] transition-colors duration-300"
      >
        <span
          className={cn(
            "flex h-[22px] w-[22px] items-center justify-center rounded-full bg-white shadow-md transition-transform duration-300 [transition-timing-function:cubic-bezier(.3,1.4,.5,1)] will-change-transform",
            isLight ? "translate-x-6" : "translate-x-0",
          )}
        >
          {isLight ? (
            <Sun className="h-3.5 w-3.5 text-amber-400" strokeWidth={2.4} />
          ) : (
            <Moon className="h-3.5 w-3.5 text-neutral-900" strokeWidth={2.4} />
          )}
        </span>
      </span>
    </button>
  );
}
