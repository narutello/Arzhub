import {
  lazy,
  Suspense,
  type ComponentType,
  type ReactNode,
} from "react";
import { cn } from "@/lib/utils";
import { useThemeOptional } from "@/components/theme";

/**
 * Card surface.
 * - light / dark → solid card
 * - glass theme + Liquid Glass installed → real WebGL GlassCard
 * - glass theme without install → CSS frost fallback
 */

let GlassCardLazy: ComponentType<{
  children?: ReactNode;
  className?: string;
  material?: "clear" | "tinted";
  tint?: number;
  blur?: number;
}> | null = null;

try {
  // Only resolves after `npm run liquid-glass`
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  GlassCardLazy = lazy(async () => {
    const mod = await import("@/components/liquid-glass");
    return { default: mod.GlassCard };
  }) as unknown as typeof GlassCardLazy;
} catch {
  GlassCardLazy = null;
}

// Prefer static import when the module exists (Vite will tree-shake if missing at build
// only if we use a soft dynamic path). Runtime check via import.meta.glob:
const modules = import.meta.glob("@/components/liquid-glass/index.ts");
const hasLiquidGlass = Object.keys(modules).length > 0;

const GlassCard = hasLiquidGlass
  ? lazy(async () => {
      const mod = await modules[Object.keys(modules)[0]!]!() as {
        GlassCard: ComponentType<{
          children?: ReactNode;
          className?: string;
          material?: "clear" | "tinted";
          tint?: number;
          blur?: number;
        }>;
      };
      return { default: mod.GlassCard };
    })
  : null;

export function Surface({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const theme = useThemeOptional();
  const isGlass = theme === "glass";

  if (isGlass && GlassCard) {
    return (
      <Suspense
        fallback={
          <div className={cn("overflow-hidden rounded-xl glass-surface", className)}>
            {children}
          </div>
        }
      >
        <GlassCard className={cn("rounded-xl p-0", className)} tint={0.72} blur={4}>
          {children}
        </GlassCard>
      </Suspense>
    );
  }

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
