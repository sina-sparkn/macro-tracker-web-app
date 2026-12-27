import React, { useEffect, useState } from "react";
import { Activity, AlertTriangle, CheckCircle2, Info, X } from "../icons";

export type ToastVariant = "error" | "warning" | "success" | "info";

export interface ToastItem {
  id: string;
  variant: ToastVariant;
  title: string;
  message?: string;
  duration?: number;
  onDismiss: () => void;
}

const VARIANT_META: Record<
  ToastVariant,
  { color: string; icon: React.ComponentType<{ className?: string }> }
> = {
  error: { color: "var(--ns-ruby)", icon: AlertTriangle },
  warning: { color: "var(--ns-saffron)", icon: Activity },
  success: { color: "var(--ns-emerald)", icon: CheckCircle2 },
  info: { color: "var(--ns-accent)", icon: Info }
};

const ToastRow: React.FC<{ item: ToastItem }> = ({ item }) => {
  const [paused, setPaused] = useState(false);
  const [exiting, setExiting] = useState(false);
  const duration = item.duration ?? 5500;
  const meta = VARIANT_META[item.variant];
  const Icon = meta.icon;

  const handleClose = () => {
    setExiting(true);
    window.setTimeout(item.onDismiss, 220);
  };

  useEffect(() => {
    if (paused || duration <= 0) return;
    const t = window.setTimeout(handleClose, duration);
    return () => window.clearTimeout(t);
  }, [paused, duration, item.id]);

  return (
    <div
      role={item.variant === "error" ? "alert" : "status"}
      aria-live={item.variant === "error" ? "assertive" : "polite"}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className={`pointer-events-auto relative w-[min(92vw,380px)] bg-[var(--ns-surface)] border border-[var(--ns-border-strong)] rounded-[3px] shadow-2xl overflow-hidden ${
        exiting ? "ns-toast-exit" : "ns-toast-enter"
      }`}
      style={{ borderInlineStart: `3px solid ${meta.color}` }}
    >
      <div className="p-4 flex items-start gap-3">
        <span style={{ color: meta.color }} className="shrink-0 mt-0.5">
          <Icon className="w-4 h-4" />
        </span>

        <div className="flex-1 min-w-0">
          <div className="text-xs sm:text-sm font-bold text-[var(--ns-ink)] leading-snug">
            {item.title}
          </div>
          {item.message && (
            <p className="text-xs text-[var(--ns-ink-secondary)] mt-1 leading-relaxed break-words">
              {item.message}
            </p>
          )}
        </div>

        <button
          type="button"
          onClick={handleClose}
          aria-label="Dismiss notification"
          className="w-6 h-6 shrink-0 flex items-center justify-center text-[var(--ns-ink-tertiary)] hover:text-[var(--ns-ink)] hover:bg-[var(--ns-surface-secondary)] transition-colors cursor-pointer"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Auto-dismiss hairline countdown bar */}
      {duration > 0 && (
        <div className="h-[2px] w-full bg-[var(--ns-border)] overflow-hidden">
          <div
            className="h-full w-full origin-left rtl:origin-right ns-toast-progress"
            style={{
              backgroundColor: meta.color,
              animationDuration: `${duration}ms`,
              animationPlayState: paused ? "paused" : "running"
            }}
          />
        </div>
      )}
    </div>
  );
};

export const ToastStack: React.FC<{ items: ToastItem[] }> = ({ items }) => {
  if (items.length === 0) return null;
  return (
    <div className="fixed top-20 end-4 sm:end-6 z-[60] flex flex-col gap-2.5 pointer-events-none">
      {items.map((item) => (
        <ToastRow key={item.id} item={item} />
      ))}
    </div>
  );
};
