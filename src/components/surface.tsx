import type { ReactNode } from "react";
import { useThemeOptional } from "@/components/theme";
import { cn } from "@/lib/utils";

/**
 * Lightweight surface — CSS glass only (no WebGL).
 * Use GlassCard directly for the few hero accents that need refraction.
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
