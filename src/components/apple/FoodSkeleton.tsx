import React from "react";

export const FoodSkeleton: React.FC = () => {
  return (
    <div className="flex flex-col justify-between gap-5 animate-pulse pointer-events-none">
      <div className="flex items-center justify-between">
        <div className="h-4 w-8 bg-[var(--ns-surface-secondary)]" />
        <div className="h-3 w-16 bg-[var(--ns-surface-secondary)]" />
      </div>
      <div className="h-5 w-3/4 bg-[var(--ns-surface-secondary)]" />
      <div className="pt-3 border-t border-[var(--ns-border)] flex items-center justify-between">
        <div className="h-5 w-16 bg-[var(--ns-surface-secondary)]" />
        <div className="h-4 w-12 bg-[var(--ns-surface-secondary)]" />
      </div>
    </div>
  );
};
