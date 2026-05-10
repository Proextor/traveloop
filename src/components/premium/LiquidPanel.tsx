import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface LiquidPanelProps {
  children: ReactNode;
  className?: string;
}

export function LiquidPanel({ children, className }: LiquidPanelProps) {
  return (
    <div className={cn("relative overflow-hidden rounded-[var(--radius-premium)] bg-[var(--surface-glass)] backdrop-blur-3xl border border-[var(--border-primary)] shadow-[0_0_40px_rgba(0,195,255,0.1)]", className)}>
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-black/50 pointer-events-none mix-blend-overlay" />
      {children}
    </div>
  );
}
