import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface GlowTextProps {
  children: ReactNode;
  as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "p" | "span";
  variant?: "blue" | "cyan" | "purple" | "white";
  className?: string;
}

export function GlowText({ children, as: Component = "span", variant = "cyan", className }: GlowTextProps) {
  const glowClasses = {
    blue: "text-glow text-blue-400",
    cyan: "text-glow-cyan text-cyan-400",
    purple: "text-glow-purple text-purple-400",
    white: "text-shadow-sm text-white",
  };

  return (
    <Component className={cn(glowClasses[variant], className)}>
      {children}
    </Component>
  );
}
