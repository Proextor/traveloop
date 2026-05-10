import { ReactNode } from "react";
import { motion } from "motion/react";
import { GlowText } from "./GlowText";

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  action?: ReactNode;
}

export function SectionHeader({ title, subtitle, action }: SectionHeaderProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex items-center justify-between mb-8"
    >
      <div>
        <GlowText as="h2" variant="white" className="text-3xl font-bold tracking-tight">
          {title}
        </GlowText>
        {subtitle && (
          <p className="text-[var(--text-secondary)] mt-2 text-lg">{subtitle}</p>
        )}
      </div>
      {action && <div>{action}</div>}
    </motion.div>
  );
}
