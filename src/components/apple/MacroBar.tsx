import React, { useEffect, useState } from "react";
import { formatMacroRatio } from "../../utils/formatters";

export type MacroType = "protein" | "carbs" | "fat";

interface MacroBarProps {
  type: MacroType;
  label: string;
  current: number;
  goal: number;
  isFa?: boolean;
}

const MACRO_CONFIG: Record<
  MacroType,
  { fillVar: string; trackVar: string }
> = {
  protein: {
    fillVar: "var(--ns-cobalt)",
    trackVar: "var(--macro-protein-bg)"
  },
  carbs: {
    fillVar: "var(--ns-saffron)",
    trackVar: "var(--macro-carbs-bg)"
  },
  fat: {
    fillVar: "var(--ns-ruby)",
    trackVar: "var(--macro-fat-bg)"
  }
};

export const MacroBar: React.FC<MacroBarProps> = ({
  type,
  label,
  current,
  goal,
  isFa = false
}) => {
  const [animatedPct, setAnimatedPct] = useState(0);
  const cfg = MACRO_CONFIG[type];
  const percent = goal > 0 ? Math.min(Math.round((current / goal) * 100), 100) : 0;

  useEffect(() => {
    const raf = requestAnimationFrame(() => setAnimatedPct(percent));
    return () => cancelAnimationFrame(raf);
  }, [percent]);

  return (
    <div className="flex flex-col gap-1.5 w-full">
      <div className="flex items-center justify-between text-xs">
        <div className="flex items-center gap-2 font-medium text-[var(--ns-ink-secondary)]">
          <span
            className="w-2 h-2 rounded-full shrink-0"
            style={{ backgroundColor: cfg.fillVar }}
          />
          <span>{label}</span>
        </div>
        <span className="font-semibold text-[var(--ns-ink)] tabular-nums">
          {formatMacroRatio(current, goal, isFa)}
        </span>
      </div>

      {/* Compositor-only scaleX bar fill for 60fps */}
      <div
        className="w-full h-1.5 rounded-full overflow-hidden relative"
        style={{ backgroundColor: cfg.trackVar }}
        role="progressbar"
        aria-valuenow={current}
        aria-valuemin={0}
        aria-valuemax={goal}
        aria-label={`${label}: ${current} / ${goal}`}
      >
        <div
          className="h-full w-full rounded-full origin-left rtl:origin-right"
          style={{
            backgroundColor: cfg.fillVar,
            transform: `scaleX(${animatedPct / 100})`,
            transition: "transform 0.75s cubic-bezier(0.22, 1, 0.36, 1)"
          }}
        />
      </div>
    </div>
  );
};
