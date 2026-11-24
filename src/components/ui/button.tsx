import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-gradient-to-r from-[#573c22] via-[#48331e] to-[#3b2c1c] text-[#f5ebd7] font-bold shadow-[0_2px_10px_rgba(87,60,34,0.4)] hover:from-[#6b4b2c] hover:to-[#48331e] hover:text-white hover:shadow-[0_4px_16px_rgba(87,60,34,0.55)] border border-[#8a6137] active:scale-95 transition-all [&_svg]:text-[#f5ebd7] [&_svg]:stroke-[#f5ebd7]",
        cta:
          "bg-gradient-to-r from-[#573c22] via-[#48331e] to-[#2a2117] text-[#f5ebd7] font-bold shadow-[0_4px_14px_rgba(87,60,34,0.45)] hover:from-[#6b4b2c] hover:to-[#3b2c1c] hover:text-white hover:shadow-[0_6px_20px_rgba(87,60,34,0.6)] border border-[#8a6137] active:scale-95 transition-all [&_svg]:text-[#f5ebd7] [&_svg]:stroke-[#f5ebd7]",
        destructive: "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90",
        outline:
          "border border-input bg-background shadow-xs hover:bg-[#573c22] hover:text-[#f5ebd7] hover:border-[#8a6137] [&:hover_svg]:text-[#f5ebd7] [&:hover_svg]:stroke-[#f5ebd7] transition-all",
        secondary:
          "bg-secondary text-secondary-foreground shadow-xs hover:bg-[#573c22] hover:text-[#f5ebd7] [&:hover_svg]:text-[#f5ebd7] [&:hover_svg]:stroke-[#f5ebd7] transition-all",
        ghost:
          "hover:bg-[#573c22] hover:text-[#f5ebd7] [&:hover_svg]:text-[#f5ebd7] [&:hover_svg]:stroke-[#f5ebd7] transition-all",
        link: "text-[#8a6137] dark:text-[#d8b184] underline-offset-4 hover:underline font-semibold",
      },
      size: {
        default: "h-9 px-4 py-2",
        sm: "h-8 rounded-md px-3 text-xs",
        lg: "h-10 rounded-md px-8",
        icon: "h-9 w-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
