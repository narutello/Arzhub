import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Solid card surface. */
export function Surface({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("overflow-hidden rounded-xl bg-card shadow-card", className)}>
      {children}
    </div>
  );
}
