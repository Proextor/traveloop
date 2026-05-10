import { InputHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

interface PremiumInputProps extends InputHTMLAttributes<HTMLInputElement> {
  icon?: React.ReactNode;
}

export const PremiumInput = forwardRef<HTMLInputElement, PremiumInputProps>(
  ({ className, icon, ...props }, ref) => {
    return (
      <div className="relative group">
        {icon && (
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--text-muted)] group-focus-within:text-[var(--accent-blue)] transition-colors">
            {icon}
          </div>
        )}
        <input
          ref={ref}
          className={cn(
            "w-full bg-[var(--surface-card)] border border-[var(--border-primary)] rounded-[var(--radius-button)] px-4 py-3 text-[var(--text-primary)] placeholder-[var(--text-muted)] outline-none transition-all duration-300 focus:border-[var(--accent-blue)] focus:shadow-[0_0_15px_rgba(0,195,255,0.2)] focus:bg-[var(--bg-tertiary)]",
            icon && "pl-11",
            className
          )}
          {...props}
        />
      </div>
    );
  }
);
PremiumInput.displayName = "PremiumInput";
