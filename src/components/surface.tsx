import type { ReactNode } from "react";
import { GlassCard } from "@/components/liquid-glass";
import { useThemeOptional } from "@/components/theme";
import { cn } from "@/lib/utils";

/**
 * Card surface.
 * glass theme → real WebGL GlassCard (Liquid Glass UI)
 * light/dark → solid card
 */
export function Surface({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const theme = useThemeOptional();

  if (theme === "glass") {
    return (
      <GlassCard className={cn("rounded-xl", className)} tint={0.7} blur={5}>
        {children}
      </GlassCard>
    );
  }

  return (
    <div className={cn("overflow-hidden rounded-xl bg-card shadow-card", className)}>
      {children}
    </div>
  );
}
