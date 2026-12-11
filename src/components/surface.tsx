import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { useThemeOptional } from "@/components/theme";

/**
 * Card-like surface that becomes frosted glass in the glass theme.
 * When Liquid Glass UI is installed (`src/components/liquid-glass`),
 * prefer wrapping critical cards with <GlassCard> instead.
 */
export function Surface({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const theme = useThemeOptional();
  const isGlass = theme === "glass";

  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl",
        isGlass ? "glass-surface" : "bg-card shadow-card",
        className,
      )}
    >
      {children}
    </div>
  );
}
