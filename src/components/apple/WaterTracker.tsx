import React, { useMemo } from "react";
import { Plus, Minus, Droplets } from "../icons";
import { formatNumber } from "../../utils/formatters";
import { Button } from "../ui/button";

interface WaterTrackerProps {
  totalGlasses: number;
  targetGlasses?: number;
  isFa?: boolean;
  onAddGlass: (amount?: number) => void;
  onRemoveGlass: () => void;
}

export const WaterTracker: React.FC<WaterTrackerProps> = ({
  totalGlasses,
  targetGlasses = 8,
  isFa = false,
  onAddGlass,
  onRemoveGlass
}) => {
  const safeTarget = Math.min(10, Math.max(1, Math.round(targetGlasses)));
  const safeTotal = Math.min(10, Math.max(0, totalGlasses));
  const currentMl = safeTotal * 250;
  const targetMl = safeTarget * 250;

  const handlePlus = () => {
    if (safeTotal >= 10) return;
    onAddGlass(1);
  };

  const handleMinus = () => {
    onRemoveGlass();
  };

  return (
    <div className="flex flex-col gap-3 w-full">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-[var(--macro-water-bg)] flex items-center justify-center text-[var(--ns-aqua)]">
            <Droplets className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-xs font-semibold text-[var(--ns-ink)]">
              {isFa ? "آب مصرفی" : "Water intake"}
            </h4>
            <span className="text-[11px] text-[var(--ns-ink-secondary)] tabular-nums">
              {isFa
                ? `${formatNumber(currentMl, true)} از ${formatNumber(targetMl, true)} میلی‌لیتر`
                : `${formatNumber(currentMl, false)} of ${formatNumber(targetMl, false)} ml`}
            </span>
          </div>
        </div>

        {/* Glasses ratio badge */}
        <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[var(--macro-water-bg)] text-[var(--ns-aqua)] tabular-nums">
          {isFa
            ? `${formatNumber(safeTotal, true)} / ${formatNumber(safeTarget, true)} لیوان`
            : `${formatNumber(safeTotal, false)} / ${formatNumber(safeTarget, false)} gl`}
        </span>
      </div>

      {/* Glass segments row (1 to 10 glasses) */}
      <div
        className="grid gap-1.5 w-full my-1"
        style={{ gridTemplateColumns: `repeat(${safeTarget}, minmax(0, 1fr))` }}
        role="progressbar"
        aria-valuenow={safeTotal}
        aria-valuemin={0}
        aria-valuemax={safeTarget}
        aria-label={isFa ? "میزان آب مصرف‌شده" : "Water progress"}
      >
        {Array.from({ length: safeTarget }).map((_, idx) => {
          const isFilled = idx < safeTotal;
          return (
            <div
              key={idx}
              className="h-2.5 rounded-full transition-transform duration-300 ease-out"
              style={{
                backgroundColor: isFilled ? "var(--ns-aqua)" : "var(--ns-border)",
                transform: isFilled ? "scaleY(1.1)" : "scaleY(1)"
              }}
            />
          );
        })}
      </div>

      {/* Controls: Compact circular buttons (+/- 250ml) */}
      <div className="flex items-center justify-between pt-1">
        <span className="text-[11px] text-[var(--apple-text-tertiary)]">
          {safeTotal >= 10
            ? (isFa ? "حداکثر ۱۰ لیوان ثبت شد" : "Max 10 glasses reached")
            : (isFa ? "هر لیوان: ۲۵۰ میلی‌لیتر" : "1 glass = 250 ml")}
        </span>

        <div className="flex items-center gap-2">
          {/* Decrement button */}
          <Button
            variant="secondary"
            size="icon"
            onClick={handleMinus}
            disabled={safeTotal <= 0}
            aria-label={isFa ? "کاهش ۱ لیوان آب" : "Remove 1 glass"}
            className="w-8 h-8 rounded-full border border-[var(--apple-border)] text-xs"
          >
            <Minus className="w-3.5 h-3.5" />
          </Button>

          {/* Increment button */}
          <Button
            variant="secondary"
            size="sm"
            onClick={handlePlus}
            disabled={safeTotal >= 10}
            aria-label={isFa ? "نوشیدن ۱ لیوان آب (+۲۵۰ میلی‌لیتر)" : "Drink 1 glass (+250ml)"}
            className="h-8 px-3 rounded-full flex items-center gap-1.5 font-medium text-xs border"
            style={{
              backgroundColor: "var(--macro-water-bg)",
              color: "var(--ns-aqua)",
              borderColor: "color-mix(in srgb, var(--ns-aqua) 28%, transparent)"
            }}
          >
            <Plus className="w-3.5 h-3.5" />
            <span className="tabular-nums font-semibold">
              {isFa ? "+۲۵۰ مل" : "+250 ml"}
            </span>
          </Button>
        </div>
      </div>
    </div>
  );
};
