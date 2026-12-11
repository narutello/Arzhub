import { lazy, Suspense, type ComponentType, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { useThemeOptional } from "@/components/theme";

type GlassCardProps = {
  children?: ReactNode;
  className?: string;
  material?: "clear" | "tinted";
  tint?: number;
  blur?: number;
};

/** Present only after `npm run liquid-glass` copies official sources. */
const liquidGlassModules = import.meta.glob(
  "@/components/liquid-glass/index.ts",
);

const hasLiquidGlass = Object.keys(liquidGlassModules).length > 0;

const GlassCard = hasLiquidGlass
  ? lazy(async () => {
      const key = Object.keys(liquidGlassModules)[0]!;
      const mod = (await liquidGlassModules[key]!()) as {
        GlassCard: ComponentType<GlassCardProps>;
      };
      return { default: mod.GlassCard };
    })
  : null;

/**
 * Card surface.
 * - light / dark → solid card
 * - glass + Liquid Glass installed → real WebGL GlassCard (refraction)
 * - glass without install → CSS frost fallback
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

  if (isGlass && GlassCard) {
    return (
      <Suspense
        fallback={
          <div className={cn("overflow-hidden rounded-xl glass-surface", className)}>
            {children}
          </div>
        }
      >
        <GlassCard className={cn("rounded-xl", className)} tint={0.72} blur={4}>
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
