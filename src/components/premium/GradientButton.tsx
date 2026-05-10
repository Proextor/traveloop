import { ReactNode } from "react";
import { motion, HTMLMotionProps } from "motion/react";
import { cn } from "@/lib/utils";

interface GradientButtonProps extends HTMLMotionProps<"button"> {
  children: ReactNode;
  variant?: "primary" | "secondary" | "cyan" | "purple";
  className?: string;
}

export function GradientButton({ children, variant = "primary", className, ...props }: GradientButtonProps) {
  const variants = {
    primary: "bg-gradient-to-b from-blue-500 to-blue-600 border border-blue-400/30 text-white shadow-[0_2px_10px_rgba(59,130,246,0.2),inset_0_1px_0_rgba(255,255,255,0.2)] hover:shadow-[0_4px_15px_rgba(59,130,246,0.3),inset_0_1px_0_rgba(255,255,255,0.3)]",
    secondary: "bg-white/5 border border-white/10 hover:bg-white/10 text-white backdrop-blur-md shadow-[0_2px_10px_rgba(0,0,0,0.1)]",
    cyan: "bg-gradient-to-b from-cyan-500 to-cyan-600 border border-cyan-400/30 text-white shadow-[0_2px_10px_rgba(6,182,212,0.2),inset_0_1px_0_rgba(255,255,255,0.2)] hover:shadow-[0_4px_15px_rgba(6,182,212,0.3),inset_0_1px_0_rgba(255,255,255,0.3)]",
    purple: "bg-gradient-to-b from-purple-500 to-purple-600 border border-purple-400/30 text-white shadow-[0_2px_10px_rgba(168,85,247,0.2),inset_0_1px_0_rgba(255,255,255,0.2)] hover:shadow-[0_4px_15px_rgba(168,85,247,0.3),inset_0_1px_0_rgba(255,255,255,0.3)]",
  };

  return (
    <motion.button
      whileHover={{ scale: 1.01, y: -1 }}
      whileTap={{ scale: 0.98, y: 0 }}
      className={cn(
        "px-5 py-2.5 rounded-xl font-medium tracking-wide transition-all duration-300 flex items-center justify-center gap-2",
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </motion.button>
  );
}
