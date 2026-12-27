import * as React from "react";
import { cn } from "../../lib/utils";

const Input = React.forwardRef<HTMLInputElement, React.ComponentProps<"input">>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          "flex h-10 w-full rounded-[4px] border border-[var(--ns-border)] bg-[var(--ns-surface-secondary)] px-3.5 py-2 text-base sm:text-xs text-[var(--ns-ink)] transition-colors file:border-0 file:bg-transparent file:text-xs file:font-medium placeholder:text-[var(--ns-ink-tertiary)] focus-visible:outline-none focus-visible:border-[var(--ns-accent)] focus-visible:ring-2 focus-visible:ring-[var(--ns-accent-soft)] disabled:cursor-not-allowed disabled:opacity-50",
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Input.displayName = "Input";

export { Input };
