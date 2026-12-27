import React, { useRef, useEffect } from "react";
import gsap from "gsap";
import { Sun, Moon, Laptop, Globe } from "./icons";
import { UserProfile, DailyTotals, ThemeMode, EffectiveTheme } from "../types";
import { formatNumber } from "../utils/formatters";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "./ui/tooltip";

interface ConsoleHeaderProps {
  userProfile: UserProfile;
  dailyTotals: DailyTotals;
  themeMode: ThemeMode;
  effectiveTheme: EffectiveTheme;
  devicePrefersDark: boolean;
  onSelectTheme: (mode: ThemeMode) => void;
  onToggleLanguage: () => void;
  onOpenDiary: () => void;
  activeTab?: "scan" | "diary" | "profile";
  setActiveTab?: (tab: "scan" | "diary" | "profile") => void;
  diaryCount?: number;
}

export const ConsoleHeader: React.FC<ConsoleHeaderProps> = ({
  userProfile,
  dailyTotals,
  themeMode,
  onSelectTheme,
  onToggleLanguage,
  onOpenDiary,
  activeTab = "scan",
  setActiveTab,
  diaryCount = 0
}) => {
  const currentLang = userProfile.language || "en";
  const isFa = currentLang === "fa";

  const navContainerRef = useRef<HTMLElement | null>(null);
  const indicatorRef = useRef<HTMLSpanElement | null>(null);
  const btnRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const navItems: { id: "scan" | "diary" | "profile"; label: string; count?: number }[] = [
    { id: "scan", label: isFa ? "اسکن" : "Scanner" },
    { id: "diary", label: isFa ? "یادداشت" : "Diary", count: diaryCount },
    { id: "profile", label: isFa ? "اهداف" : "Goals" }
  ];

  // GSAP sliding active underline indicator
  useEffect(() => {
    const btn = btnRefs.current[activeTab];
    const nav = navContainerRef.current;
    const indicator = indicatorRef.current;
    if (!btn || !nav || !indicator) return;

    const moveIndicator = (instant = false) => {
      const navRect = nav.getBoundingClientRect();
      const btnRect = btn.getBoundingClientRect();
      const x = btnRect.left - navRect.left;
      const w = btnRect.width;

      if (instant || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
        gsap.set(indicator, { x, width: w, autoAlpha: 1 });
      } else {
        gsap.to(indicator, {
          x,
          width: w,
          autoAlpha: 1,
          duration: 0.38,
          ease: "power3.out"
        });
      }
    };

    moveIndicator(false);
    const onResize = () => moveIndicator(true);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [activeTab, currentLang, diaryCount]);

  return (
    <header className="sticky top-0 z-40 w-full apple-glass-bar border-b border-[var(--ns-border)] transition-colors">
      <div className="w-full px-4 sm:px-8 lg:px-10 h-16 flex items-center justify-between gap-4">
        {/* LEFT: Architectural Wordmark */}
        <button
          type="button"
          onClick={() => setActiveTab?.("scan")}
          className="flex items-center shrink-0 cursor-pointer focus-visible:outline-none"
        >
          <span className="font-display font-extrabold text-lg sm:text-xl tracking-tight text-[var(--ns-ink)] leading-none">
            {isFa ? "نوتری‌اسکن" : "NUTRISCAN"}
          </span>
        </button>

        {/* CENTER: Horizontal Full-Height Tab Rail with GSAP Sliding Underline */}
        {setActiveTab && (
          <nav
            ref={navContainerRef}
            role="tablist"
            aria-label={isFa ? "ناوبری اصلی" : "Main navigation"}
            className="hidden lg:flex items-center gap-1 relative h-full"
          >
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  ref={(el) => {
                    btnRefs.current[item.id] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(item.id)}
                  className={`h-full px-5 inline-flex items-center gap-2 text-sm font-medium transition-colors cursor-pointer ${
                    isActive
                      ? "text-[var(--ns-ink)] font-semibold"
                      : "text-[var(--ns-ink-secondary)] hover:text-[var(--ns-ink)]"
                  }`}
                >
                  <span>{item.label}</span>
                  {item.count !== undefined && item.count > 0 && (
                    <span className="text-[11px] font-bold tabular-nums px-1.5 py-0.5 rounded-[2px] bg-[var(--ns-surface-secondary)] text-[var(--ns-ink-secondary)]">
                      {item.count > 99 ? "99+" : formatNumber(item.count, isFa)}
                    </span>
                  )}
                </button>
              );
            })}
            <span
              ref={indicatorRef}
              aria-hidden="true"
              className="absolute bottom-0 left-0 h-[2px] bg-[var(--ns-accent)] pointer-events-none opacity-0"
            />
          </nav>
        )}

        {/* RIGHT: Live Readout + Sharp Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={onOpenDiary}
            aria-label={
              isFa
                ? `مشاهده یادداشت: ${formatNumber(dailyTotals.calories, true)} از ${formatNumber(userProfile.calorieGoal, true)} کالری`
                : `Open diary: ${formatNumber(dailyTotals.calories, false)} of ${formatNumber(userProfile.calorieGoal, false)} kcal`
            }
            className="hidden sm:inline-flex items-center gap-2 px-3 h-9 border border-[var(--ns-border)] rounded-[4px] hover:border-[var(--ns-accent)] text-xs transition-colors cursor-pointer"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--ns-accent)]" />
            <span className="font-display font-bold text-[var(--ns-ink)] tabular-nums">
              {formatNumber(dailyTotals.calories, isFa)}
            </span>
            <span className="text-[var(--ns-ink-tertiary)]">/</span>
            <span className="text-[var(--ns-ink-secondary)] tabular-nums">
              {formatNumber(userProfile.calorieGoal, isFa)}
            </span>
            <span className="text-[11px] text-[var(--ns-ink-tertiary)]">
              {isFa ? "کالری" : "kcal"}
            </span>
          </button>

          {/* Theme Switcher */}
          <TooltipProvider>
            <div
              role="radiogroup"
              aria-label={isFa ? "انتخاب پوسته" : "Theme"}
              className="inline-flex items-center border border-[var(--ns-border)] rounded-[4px] p-0.5 h-9"
            >
              {(
                [
                  { id: "light" as const, icon: Sun, label: isFa ? "روشن" : "Light" },
                  { id: "dark" as const, icon: Moon, label: isFa ? "تیره" : "Dark" },
                  { id: "system" as const, icon: Laptop, label: isFa ? "خودکار" : "System" }
                ]
              ).map(({ id, icon: ThemeIcon, label }) => (
                <Tooltip key={id}>
                  <TooltipTrigger asChild>
                    <button
                      type="button"
                      role="radio"
                      aria-checked={themeMode === id}
                      onClick={() => onSelectTheme(id)}
                      aria-label={label}
                      className={`w-8 h-7 rounded-[2px] flex items-center justify-center transition-colors cursor-pointer ${
                        themeMode === id
                          ? "bg-[var(--ns-ink)] text-[var(--ns-surface)]"
                          : "text-[var(--ns-ink-secondary)] hover:text-[var(--ns-ink)]"
                      }`}
                    >
                      <ThemeIcon className="w-3.5 h-3.5" />
                    </button>
                  </TooltipTrigger>
                  <TooltipContent side="bottom">
                    <span>{label}</span>
                  </TooltipContent>
                </Tooltip>
              ))}
            </div>
          </TooltipProvider>

          {/* Language Toggle */}
          <button
            type="button"
            onClick={onToggleLanguage}
            aria-label={isFa ? "تغییر زبان به انگلیسی" : "Switch language to Persian"}
            className="h-9 px-3 rounded-[4px] border border-[var(--ns-border)] hover:border-[var(--ns-ink)] inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--ns-ink)] transition-colors cursor-pointer"
          >
            <Globe className="w-3.5 h-3.5 text-[var(--ns-accent)]" />
            <span>{isFa ? "EN" : "FA"}</span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default ConsoleHeader;
