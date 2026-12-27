import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-[3px] px-2 py-0.5 text-[11px] font-semibold tabular-nums transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default:
          "bg-[var(--ns-accent)] text-white",
        secondary:
          "bg-[var(--ns-surface-secondary)] text-[var(--ns-ink-secondary)] border border-[var(--ns-border)]",
        destructive:
          "bg-red-500/12 text-red-500 dark:text-red-400 border border-red-500/25",
        outline:
          "border border-[var(--ns-border-strong)] text-[var(--ns-ink)] bg-transparent",
        protein:
          "bg-[var(--macro-protein-bg)] text-[var(--ns-cobalt)]",
        carbs:
          "bg-[var(--macro-carbs-bg)] text-[var(--ns-saffron)]",
        fat:
          "bg-[var(--macro-fat-bg)] text-[var(--ns-ruby)]",
        success:
          "bg-[var(--macro-green-bg)] text-[var(--ns-emerald)]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export type BadgeProps = React.HTMLAttributes<HTMLDivElement> &
  VariantProps<typeof badgeVariants> & {
    children?: React.ReactNode;
    className?: string;
    title?: string;
  };

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
