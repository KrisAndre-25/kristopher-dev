import { cn } from "@/lib/utils";

/**
 * Ícono de Google (Material Symbols Rounded). La fuente se carga en index.html
 * solo con los íconos usados: al agregar uno, súmalo a `icon_names` (en orden alfabético).
 */
export function MIcon({ name, className }: { name: string; className?: string }) {
  return (
    <span aria-hidden="true" className={cn("m-icon", className)}>
      {name}
    </span>
  );
}
