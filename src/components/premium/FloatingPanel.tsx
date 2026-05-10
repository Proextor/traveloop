import { ReactNode } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

interface FloatingPanelProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function FloatingPanel({ children, className, delay = 0 }: FloatingPanelProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ 
        duration: 0.6, 
        delay, 
        type: "spring", 
        stiffness: 100, 
        damping: 20 
      }}
      className={cn("glass-premium rounded-[var(--radius-premium)] p-8", className)}
    >
      {children}
    </motion.div>
  );
}
