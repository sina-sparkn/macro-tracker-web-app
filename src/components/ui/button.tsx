import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[4px] text-sm font-semibold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ns-accent)] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-40 cursor-pointer active:scale-[0.98]",
  {
    variants: {
      variant: {
        default:
          "bg-[var(--ns-ink)] text-[var(--ns-surface)] hover:bg-[var(--ns-accent)] hover:text-white border border-transparent",
        destructive:
          "bg-red-600 text-white hover:bg-red-700",
        outline:
          "border border-[var(--ns-border-strong)] bg-transparent text-[var(--ns-ink)] hover:border-[var(--ns-ink)] hover:bg-[var(--ns-surface-secondary)]",
        secondary:
          "bg-[var(--ns-surface-secondary)] text-[var(--ns-ink)] border border-[var(--ns-border)] hover:border-[var(--ns-ink)] hover:bg-[var(--ns-surface-tertiary)]",
        ghost:
          "text-[var(--ns-ink-secondary)] hover:bg-[var(--ns-surface-secondary)] hover:text-[var(--ns-ink)]",
        link: "text-[var(--ns-accent)] underline-offset-4 hover:underline",
        pill: "btn-apple-primary",
      },
      size: {
        default: "h-11 px-5 py-2",
        sm: "h-9 px-3.5 text-xs",
        lg: "h-13 px-7 text-sm sm:text-base",
        icon: "h-9 w-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, type = "button", ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        type={type}
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
