import {
  ScrollVelocityContainer,
  ScrollVelocityRow,
} from "@/components/ui/scroll-based-velocity";

const STACK_LINE =
  "REACT • TYPESCRIPT • JAVA • SPRING BOOT • NODE.JS • AWS • DOCKER • PLAYWRIGHT • CLAUDE CODE • ";

/** Cenefa del stack al pie del hero: una sola fila, tenue, para no competir con el título. */
export function ScrollVelocityDemo({ className = "" }: { className?: string }) {
  return (
    <ScrollVelocityContainer className={`border-y border-white/10 bg-neutral-950 py-3 ${className}`}>
      <ScrollVelocityRow
        baseVelocity={0.5}
        className="font-mono text-sm font-semibold tracking-[0.12em] text-neutral-600 sm:text-base"
      >
        <span className="mx-2">{STACK_LINE}</span>
      </ScrollVelocityRow>
    </ScrollVelocityContainer>
  );
}
