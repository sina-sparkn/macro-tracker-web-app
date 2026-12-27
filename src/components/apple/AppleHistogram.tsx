import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Utensils, Sparkles } from "../icons";
import { formatNumber } from "../../utils/formatters";

export interface HistogramBarData {
  date: string;
  shortLabel: string;
  weekday: string;
  value: number;
  secondaryValue?: number;
  label: string;
  isToday?: boolean;
  status: "empty" | "under" | "optimal" | "over";
  mealCount?: number;
}

interface AppleHistogramProps {
  mode: "daily" | "water" | "distribution";
  bars: HistogramBarData[];
  goalValue: number;
  goalLabel: string;
  unit: string;
  selectedDate: string;
  onSelectDate: (date: string) => void;
  onGoToScanner: () => void;
  isFa: boolean;
  rangeDays?: 7 | 14;
}

export const AppleHistogram: React.FC<AppleHistogramProps> = ({
  mode,
  bars,
  goalValue,
  goalLabel,
  unit,
  selectedDate,
  onSelectDate,
  onGoToScanner,
  isFa,
  rangeDays = 7
}) => {
  const chartRef = useRef<HTMLDivElement | null>(null);
  const [hoveredBar, setHoveredBar] = useState<HistogramBarData | null>(null);

  const maxDataVal = Math.max(...bars.map((b) => b.value), 0);
  const maxScale = Math.max(goalValue * 1.3, maxDataVal * 1.2, 10);
  const hasAnyData = bars.some((b) => b.value > 0);
  const goalLineBottomPct = Math.min(Math.max(Math.round((goalValue / maxScale) * 100), 14), 82);

  const activeBar = hoveredBar || bars.find((b) => b.date === selectedDate) || bars[bars.length - 1] || null;

  // Crisp GSAP staggered scaleY entrance whenever bars / mode / range change
  useEffect(() => {
    const root = chartRef.current;
    if (!root) return;
    const targets = root.querySelectorAll(".ns-hist-bar");
    if (!targets.length) return;

    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      gsap.set(targets, { scaleY: 1 });
      return;
    }

    const tween = gsap.fromTo(
      targets,
      { scaleY: 0 },
      {
        scaleY: 1,
        duration: 0.65,
        stagger: { amount: 0.24, from: "start" },
        ease: "power3.out",
        overwrite: "auto"
      }
    );
    return () => {
      tween.kill();
    };
  }, [mode, rangeDays, bars.length]);

  const gridLines = [25, 50, 75, 100];

  return (
    <div ref={chartRef} className="w-full flex flex-col border border-[var(--ns-border)] bg-[var(--ns-surface)] select-none">
      {/* TOP INLINE READOUT & LEGEND BAR */}
      <div className="px-4 sm:px-6 py-3.5 border-b border-[var(--ns-border)] flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[var(--ns-bg)]">
        <div className="flex flex-wrap items-baseline gap-3 tabular-nums">
          <span className="text-xs font-semibold text-[var(--ns-ink-secondary)]">
            {activeBar ? activeBar.shortLabel : "—"}
          </span>
          <span className="text-xl sm:text-2xl font-bold text-[var(--ns-ink)] leading-none">
            {activeBar ? formatNumber(activeBar.value, isFa) : "0"}
            <span className="text-xs font-medium text-[var(--ns-ink-tertiary)] ms-1">{unit}</span>
          </span>
          {activeBar && typeof activeBar.mealCount === "number" && (
            <span className="text-xs text-[var(--ns-ink-tertiary)]">
              {formatNumber(activeBar.mealCount, isFa)} {isFa ? "وعده" : activeBar.mealCount === 1 ? "meal" : "meals"}
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-4 text-[11px] font-medium text-[var(--ns-ink-secondary)]">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 bg-[var(--ns-accent)]" />
            <span>{isFa ? "امروز" : "Today"}</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 bg-[var(--ns-emerald)]" />
            <span>{isFa ? "در هدف" : "On goal"}</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 bg-[var(--ns-saffron)]" />
            <span>{isFa ? "فراتر" : "Over"}</span>
          </span>
          <span className="inline-flex items-center gap-1.5 text-[var(--ns-ink-tertiary)]">
            <span className="w-4 border-t border-dashed border-[var(--ns-emerald)]" />
            <span>{goalLabel}</span>
          </span>
        </div>
      </div>

      {/* ARCHITECTURAL PLOT AREA */}
      <div className="relative h-64 sm:h-80 w-full px-3 sm:px-6 pt-8 pb-3 flex flex-col justify-end overflow-hidden">
        {/* Horizontal structural gridlines */}
        {gridLines.map((pct) => (
          <div
            key={pct}
            aria-hidden="true"
            className="absolute inset-x-0 border-t border-[var(--ns-border)]/60 pointer-events-none"
            style={{ bottom: `calc(${pct}% * 0.78 + 38px)` }}
          />
        ))}

        {/* Dashed Target Line */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 border-t border-dashed border-[var(--ns-emerald)] z-10 pointer-events-none"
          style={{ bottom: `calc(${goalLineBottomPct}% * 0.78 + 38px)` }}
        />

        {/* Empty State */}
        {!hasAnyData && (
          <div className="absolute inset-0 z-30 flex flex-col items-center justify-center p-6 text-center bg-[var(--ns-surface)]/92 backdrop-blur-xs">
            <div className="w-11 h-11 bg-[var(--ns-accent)] text-white flex items-center justify-center mb-3">
              <Utensils className="w-5 h-5" />
            </div>
            <h4 className="font-display font-bold text-lg text-[var(--ns-ink)] mb-1">
              {isFa ? "هنوز وعده‌ای ثبت نشده" : "No entries yet"}
            </h4>
            <p className="text-xs text-[var(--ns-ink-secondary)] max-w-xs mb-5">
              {isFa
                ? "اولین وعده را اسکن یا دستی ثبت کنید تا نمودار فعال شود."
                : "Scan or log a meal to populate your chart."}
            </p>
            <button
              onClick={onGoToScanner}
              type="button"
              className="btn-apple-primary h-10 px-5 text-xs font-bold rounded-[4px]"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{isFa ? "رفتن به اسکنر" : "Open scanner"}</span>
            </button>
          </div>
        )}

        {/* Bars Row */}
        <div className="relative z-10 flex items-stretch justify-between gap-1.5 sm:gap-2.5 h-full overflow-x-auto no-scrollbar">
          {bars.map((bucket) => {
            const rawPct = bucket.value > 0 ? Math.round((bucket.value / maxScale) * 100) : 0;
            const barPct = Math.min(Math.max(rawPct, bucket.value > 0 ? 5 : 0), 96);
            const isSelected = selectedDate === bucket.date;

            let barColor = "var(--ns-border-strong)";
            if (bucket.value > 0) {
              if (bucket.isToday) barColor = "var(--ns-accent)";
              else if (bucket.status === "over") barColor = "var(--ns-saffron)";
              else if (bucket.status === "optimal" || bucket.value >= goalValue) barColor = "var(--ns-emerald)";
              else barColor = "var(--ns-ink-tertiary)";
            }

            return (
              <button
                key={bucket.date}
                type="button"
                onClick={() => onSelectDate(bucket.date)}
                onMouseEnter={() => setHoveredBar(bucket)}
                onMouseLeave={() => setHoveredBar(null)}
                onFocus={() => setHoveredBar(bucket)}
                onBlur={() => setHoveredBar(null)}
                aria-label={`${bucket.shortLabel}: ${formatNumber(bucket.value, isFa)} ${unit}`}
                className={`group flex-1 min-w-[34px] sm:min-w-[44px] h-full flex flex-col justify-end cursor-pointer transition-colors px-1 pt-2 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--ns-accent)] ${
                  isSelected ? "bg-[var(--ns-accent-soft)]" : "hover:bg-[var(--ns-surface-secondary)]/55"
                }`}
              >
                {/* Numeric Top Readout */}
                <span
                  className={`text-[10px] sm:text-[11px] tabular-nums font-bold text-center mb-1.5 transition-colors ${
                    isSelected
                      ? "text-[var(--ns-accent)]"
                      : bucket.value > 0
                      ? "text-[var(--ns-ink)]"
                      : "text-[var(--ns-ink-tertiary)]/50"
                  }`}
                >
                  {bucket.value > 0 ? formatNumber(bucket.value, isFa) : "—"}
                </span>

                {/* Sharp Bar Track */}
                <div className="flex-1 w-full flex items-end justify-center">
                  {bucket.value > 0 ? (
                    <div
                      className="ns-hist-bar w-full max-w-[46px] origin-bottom"
                      style={{
                        height: `${barPct}%`,
                        backgroundColor: barColor
                      }}
                    />
                  ) : (
                    <div className="w-full max-w-[46px] h-[2px] bg-[var(--ns-border-strong)]" />
                  )}
                </div>

                {/* Day Label Footer */}
                <div className="mt-2.5 pt-2 border-t border-[var(--ns-border)] text-center w-full truncate">
                  <span
                    className={`block text-[10px] sm:text-[11px] font-semibold truncate ${
                      isSelected
                        ? "text-[var(--ns-accent)]"
                        : bucket.isToday
                        ? "text-[var(--ns-ink)]"
                        : "text-[var(--ns-ink-secondary)]"
                    }`}
                  >
                    {bucket.shortLabel}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
