import React, { useEffect, useId, useState } from "react";
import { formatNumber } from "../../utils/formatters";

interface ActivityRingProps {
  current: number;
  goal: number;
  size?: number;
  strokeWidth?: number;
  isFa?: boolean;
  label?: string;
  showCenterText?: boolean;
  children?: React.ReactNode;
}

const TICK_COUNT = 48;

export const ActivityRing: React.FC<ActivityRingProps> = ({
  current,
  goal,
  size = 180,
  strokeWidth = 11,
  isFa = false,
  label = isFa ? "کالری فعال" : "Daily calories",
  showCenterText = size >= 120,
  children
}) => {
  const gradId = useId().replace(/:/g, "");
  const [animatedPercent, setAnimatedPercent] = useState(0);

  const showTicks = size >= 120;
  const tickInset = showTicks ? 12 : 0;
  const radius = (size - strokeWidth) / 2 - tickInset;
  const circumference = 2 * Math.PI * radius;
  const center = size / 2;

  const targetPercent = goal > 0 ? Math.min(Math.round((current / goal) * 100), 100) : 0;

  useEffect(() => {
    const raf = requestAnimationFrame(() => setAnimatedPercent(targetPercent));
    return () => cancelAnimationFrame(raf);
  }, [targetPercent]);

  const strokeDashoffset = circumference - (animatedPercent / 100) * circumference;

  // Endpoint indicator dot coordinates (in rotated SVG space where 0% is at 12 o'clock)
  const angleRad = ((animatedPercent / 100) * 360 - 90) * (Math.PI / 180);
  const dotX = center + radius * Math.cos(angleRad);
  const dotY = center + radius * Math.sin(angleRad);

  return (
    <div
      className="relative flex items-center justify-center select-none"
      style={{ width: size, height: size }}
      role="progressbar"
      aria-valuenow={current}
      aria-valuemin={0}
      aria-valuemax={goal}
      aria-label={`${label}: ${current} / ${goal}`}
    >
      <svg
        className="w-full h-full"
        viewBox={`0 0 ${size} ${size}`}
      >
        <defs>
          <linearGradient id={`nsDial-${gradId}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--apple-accent-start)" />
            <stop offset="100%" stopColor="var(--ns-emerald)" />
          </linearGradient>
        </defs>

        {/* Precision scale ticks around outer perimeter */}
        {showTicks && (
          <g className="ns-dial-ticks" opacity={0.9}>
            {Array.from({ length: TICK_COUNT }).map((_, i) => {
              const deg = (i / TICK_COUNT) * 360 - 90;
              const rad = deg * (Math.PI / 180);
              const isMajor = i % 6 === 0;
              const outerR = center - 2;
              const innerR = isMajor ? outerR - 6.5 : outerR - 3.5;
              const filled = (i / TICK_COUNT) * 100 <= animatedPercent && animatedPercent > 0;

              return (
                <line
                  key={i}
                  x1={center + innerR * Math.cos(rad)}
                  y1={center + innerR * Math.sin(rad)}
                  x2={center + outerR * Math.cos(rad)}
                  y2={center + outerR * Math.sin(rad)}
                  stroke={filled ? "var(--ns-accent)" : "var(--ns-border-strong)"}
                  strokeWidth={isMajor ? 1.5 : 1}
                  strokeLinecap="round"
                  opacity={filled ? (isMajor ? 0.95 : 0.55) : isMajor ? 0.7 : 0.35}
                />
              );
            })}
          </g>
        )}

        {/* Track arc */}
        <circle
          cx={center}
          cy={center}
          r={radius}
          stroke="var(--ns-border)"
          strokeWidth={strokeWidth}
          fill="none"
        />

        {/* Progress arc */}
        <circle
          cx={center}
          cy={center}
          r={radius}
          stroke={`url(#nsDial-${gradId})`}
          strokeWidth={strokeWidth}
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          transform={`rotate(-90 ${center} ${center})`}
          style={{
            transition: "stroke-dashoffset 0.9s cubic-bezier(0.22, 1, 0.36, 1)"
          }}
          className="ns-dial-arc apple-ring-glow"
        />

        {/* Calibrated needle cap dot at active progress tip */}
        {showTicks && animatedPercent > 2 && (
          <circle
            cx={dotX}
            cy={dotY}
            r={strokeWidth * 0.28}
            fill="#ffffff"
            style={{
              transition: "cx 0.9s cubic-bezier(0.22, 1, 0.36, 1), cy 0.9s cubic-bezier(0.22, 1, 0.36, 1)"
            }}
          />
        )}
      </svg>

      {/* Center readout */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-2 pointer-events-none">
        {children ? (
          children
        ) : showCenterText ? (
          <>
            {label && (
              <span className="text-[11px] font-medium text-[var(--ns-ink-secondary)]">
                {label}
              </span>
            )}
            <span className="font-display text-3xl font-bold tracking-tight text-[var(--ns-ink)] tabular-nums my-0.5 leading-none">
              {formatNumber(current, isFa)}
            </span>
            <span className="text-[11px] text-[var(--ns-ink-tertiary)] tabular-nums mt-0.5">
              {isFa ? `از ${formatNumber(goal, true)}` : `of ${formatNumber(goal, false)}`}
            </span>
          </>
        ) : null}
      </div>
    </div>
  );
};
