import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center rounded-lg border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:ring-2 focus-visible:ring-cyan-500/50 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 gap-2 active:scale-[0.98]",
  {
    variants: {
      variant: {
        default: "bg-white text-black hover:bg-white/90 shadow-[0_2px_10px_rgba(255,255,255,0.1),inset_0_1px_0_rgba(255,255,255,0.5)] hover:shadow-[0_4px_15px_rgba(255,255,255,0.15)]",
        outline: "border-white/10 bg-white/5 hover:bg-white/10 text-white shadow-sm backdrop-blur-md",
        secondary: "bg-white/10 border border-white/5 text-white hover:bg-white/15 backdrop-blur-md shadow-[0_2px_10px_rgba(0,0,0,0.1)]",
        ghost: "hover:bg-white/5 text-[var(--text-secondary)] hover:text-white border border-transparent hover:border-white/5",
        destructive: "bg-rose-500/10 text-rose-500 hover:bg-rose-500/20 border border-rose-500/20",
        link: "text-cyan-400 underline-offset-4 hover:underline",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-8 rounded-md px-3 text-xs",
        lg: "h-12 rounded-xl px-8",
        icon: "h-10 w-10",
        "icon-sm": "h-8 w-8 rounded-md",
        "icon-lg": "h-12 w-12 rounded-xl",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
