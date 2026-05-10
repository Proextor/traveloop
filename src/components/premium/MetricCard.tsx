import { ReactNode } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

interface MetricCardProps {
  title: string;
  value: string | number;
  trend?: string;
  trendUp?: boolean;
  icon?: ReactNode;
  className?: string;
}

export function MetricCard({ title, value, trend, trendUp = true, icon, className }: MetricCardProps) {
  return (
    <motion.div 
      whileHover={{ scale: 1.02 }}
      className={cn("glass-card flex flex-col gap-3", className)}
    >
      <div className="flex items-center justify-between text-[var(--text-muted)]">
        <span className="text-sm font-medium uppercase tracking-wider">{title}</span>
        {icon && <span className="text-[var(--accent-blue)]">{icon}</span>}
      </div>
      <div className="flex items-end gap-3">
        <span className="text-3xl font-bold text-[var(--text-primary)]">{value}</span>
        {trend && (
          <span className={cn(
            "text-sm font-medium mb-1",
            trendUp ? "text-emerald-400" : "text-rose-400"
          )}>
            {trend}
          </span>
        )}
      </div>
    </motion.div>
  );
}
