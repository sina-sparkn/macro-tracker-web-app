import React, { useState, useEffect, useMemo, useRef } from "react";
import gsap from "gsap";
import { Plus, Minus, Droplets, CreditCard } from "./icons";
import { UserProfile, DailyTotals } from "../types";
import { formatNumber, formatPriceDisplay } from "../utils/formatters";

export interface WaterLogEntry {
  id: string;
  time: string;
  timestamp: number;
  glasses: number;
  ml: number;
  label?: string;
}

export const IconBar: React.FC<{
  activeTab: "scan" | "diary" | "profile";
  setActiveTab: (tab: "scan" | "diary" | "profile") => void;
  diaryCount: number;
  currentLang?: string;
}> = () => null;

// Navigation now lives in the full-bleed top command header.
export const NavPane: React.FC<{
  activeTab: "scan" | "diary" | "profile";
  setActiveTab: (tab: "scan" | "diary" | "profile") => void;
  diaryCount: number;
  currentLang: string;
}> = () => null;

/* ==========================================================================
   MONUMENTAL ULTRAMARINE TELEMETRY SLAB
   Replaces the old floating right-hand Apple Health sidebar card.
   ========================================================================== */
export const VitalsPane: React.FC<{
  userProfile: UserProfile;
  dailyTotals: DailyTotals;
  onLogRecommendedDish?: () => void;
  waterGlasses?: number;
  onWaterChange?: (glasses: number) => void;
}> = ({ userProfile, dailyTotals, waterGlasses: propWater, onWaterChange }) => {
  const currentLang = userProfile.language || "en";
  const isFa = currentLang === "fa";

  const [displayCalories, setDisplayCalories] = useState(dailyTotals.calories);
  const counterRef = useRef({ val: dailyTotals.calories });

  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      setDisplayCalories(dailyTotals.calories);
      return;
    }
    const tween = gsap.to(counterRef.current, {
      val: dailyTotals.calories,
      duration: 0.7,
      ease: "power3.out",
      onUpdate: () => setDisplayCalories(Math.round(counterRef.current.val))
    });
    return () => {
      tween.kill();
    };
  }, [dailyTotals.calories]);

  const getTodayDateStr = () => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  };

  const getV2StorageKey = () => `nutriscan_water_v2_${getTodayDateStr()}`;
  const getLegacyStorageKey = () => `nutriscan_water_${getTodayDateStr()}`;

  const clampWaterGoal = (val?: number) =>
    Math.min(10, Math.max(1, Math.round(val || 8)));

  const [targetGlasses, setTargetGlasses] = useState<number>(() => {
    if (typeof userProfile.waterGoalGlasses === "number" && userProfile.waterGoalGlasses > 0) {
      return clampWaterGoal(userProfile.waterGoalGlasses);
    }
    try {
      const raw = localStorage.getItem(getV2StorageKey());
      if (raw) {
        const parsed = JSON.parse(raw);
        if (typeof parsed.targetGlasses === "number" && parsed.targetGlasses > 0) {
          return clampWaterGoal(parsed.targetGlasses);
        }
      }
    } catch {}
    return 8;
  });

  useEffect(() => {
    if (typeof userProfile.waterGoalGlasses === "number" && userProfile.waterGoalGlasses > 0) {
      const nextTarget = clampWaterGoal(userProfile.waterGoalGlasses);
      setTargetGlasses(nextTarget);
      try {
        const raw = localStorage.getItem(getV2StorageKey());
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed && parsed.targetGlasses !== nextTarget) {
            localStorage.setItem(
              getV2StorageKey(),
              JSON.stringify({ entries: Array.isArray(parsed.entries) ? parsed.entries : [], targetGlasses: nextTarget })
            );
            window.dispatchEvent(new Event("nutriscan_water_updated"));
          }
        }
      } catch {}
    }
  }, [userProfile.waterGoalGlasses]);

  const [entries, setEntries] = useState<WaterLogEntry[]>(() => {
    try {
      const raw = localStorage.getItem(getV2StorageKey());
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed.entries)) return parsed.entries;
      }
    } catch {}
    try {
      const legacy = localStorage.getItem(getLegacyStorageKey());
      if (legacy !== null) {
        const count = Math.max(0, parseInt(legacy, 10) || 0);
        if (count > 0) {
          return [
            {
              id: `legacy-${Date.now()}`,
              time: "Earlier",
              timestamp: Date.now() - 3600000,
              glasses: count,
              ml: count * 250
            }
          ];
        }
      }
    } catch {}
    if (typeof propWater === "number" && propWater > 0) {
      return [
        {
          id: `prop-${Date.now()}`,
          time: "Initial",
          timestamp: Date.now(),
          glasses: propWater,
          ml: propWater * 250
        }
      ];
    }
    return [];
  });

  useEffect(() => {
    const handleWaterEvent = () => {
      try {
        const raw = localStorage.getItem(getV2StorageKey());
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed.entries)) setEntries(parsed.entries);
          if (typeof parsed.targetGlasses === "number") setTargetGlasses(parsed.targetGlasses);
        }
      } catch {}
    };
    window.addEventListener("nutriscan_water_updated", handleWaterEvent);
    return () => window.removeEventListener("nutriscan_water_updated", handleWaterEvent);
  }, []);

  const totalGlasses = useMemo(
    () => Math.max(0, entries.reduce((sum, e) => sum + e.glasses, 0)),
    [entries]
  );

  const saveState = (newEntries: WaterLogEntry[], newTarget: number = targetGlasses) => {
    setEntries(newEntries);
    setTargetGlasses(newTarget);
    const newTotal = Math.max(0, newEntries.reduce((sum, e) => sum + e.glasses, 0));
    try {
      localStorage.setItem(
        getV2StorageKey(),
        JSON.stringify({ entries: newEntries, targetGlasses: newTarget })
      );
      localStorage.setItem(getLegacyStorageKey(), String(newTotal));
      window.dispatchEvent(new Event("nutriscan_water_updated"));
    } catch (e) {
      console.warn("Could not save water data to localStorage:", e);
    }
    onWaterChange?.(newTotal);
  };

  const handleAddGlass = (count: number = 1) => {
    if (count <= 0) return;
    const allowedCount = Math.min(count, Math.max(0, 10 - totalGlasses));
    if (allowedCount <= 0) return;
    const now = Date.now();
    saveState([
      ...entries,
      {
        id: `water-${now}-${Math.random().toString(36).slice(2, 6)}`,
        time: new Date(now).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        timestamp: now,
        glasses: allowedCount,
        ml: allowedCount * 250
      }
    ]);
  };

  const handleRemoveGlass = () => {
    if (entries.length === 0) return;
    const last = entries[entries.length - 1];
    if (last.glasses > 1) {
      saveState(
        entries.slice(0, -1).concat({
          ...last,
          glasses: last.glasses - 1,
          ml: (last.glasses - 1) * 250
        })
      );
    } else {
      saveState(entries.slice(0, -1));
    }
  };

  const calorieGoal = userProfile.calorieGoal || 2000;
  const calPct = Math.min(Math.round((dailyTotals.calories / calorieGoal) * 100), 100);
  const safeTarget = Math.min(10, Math.max(1, Math.round(targetGlasses)));
  const safeWater = Math.min(10, Math.max(0, totalGlasses));

  const macros = [
    {
      label: isFa ? "پروتئین" : "Protein",
      cur: dailyTotals.protein,
      goal: userProfile.proteinGoal || 80
    },
    {
      label: isFa ? "کربوهیدرات" : "Carbs",
      cur: dailyTotals.carbs,
      goal: userProfile.carbsGoal || 250
    },
    {
      label: isFa ? "چربی" : "Fat",
      cur: dailyTotals.fat,
      goal: userProfile.fatGoal || 65
    }
  ];

  return (
    <div className="ns-cobalt-slab h-full w-full p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-8 text-white select-none">
      {/* Top row */}
      <div className="relative z-10 flex items-center justify-between text-xs text-white/75 border-b border-white/20 pb-4">
        <span className="font-medium">
          {isFa ? "تراز کالری امروز" : "Today’s energy balance"}
        </span>
        <span className="font-display font-bold text-white tabular-nums text-sm">
          {formatNumber(calPct, isFa)}%
        </span>
      </div>

      {/* Giant sculptural calorie counter */}
      <div className="relative z-10 flex flex-col gap-3">
        <div className="font-display font-extrabold tabular-nums leading-[0.9] tracking-tight text-[clamp(3.25rem,5.5vw,5.25rem)]">
          {formatNumber(displayCalories, isFa)}
        </div>
        <div className="flex items-center justify-between text-xs sm:text-sm text-white/80 tabular-nums">
          <span>
            {isFa
              ? `از سقف ${formatNumber(calorieGoal, true)} کالری`
              : `of ${formatNumber(calorieGoal, false)} kcal daily goal`}
          </span>
          <span className="font-semibold text-white">
            {isFa
              ? `${formatNumber(Math.max(0, calorieGoal - dailyTotals.calories), true)} باقیمانده`
              : `${formatNumber(Math.max(0, calorieGoal - dailyTotals.calories), false)} left`}
          </span>
        </div>

        {/* Full-width slim architectural progress rail */}
        <div className="w-full h-1.5 bg-white/20 overflow-hidden mt-1">
          <div
            className="h-full w-full bg-white origin-left rtl:origin-right transition-transform duration-700 ease-out"
            style={{ transform: `scaleX(${calPct / 100})` }}
          />
        </div>
      </div>

      {/* Inline macro columns */}
      <div className="relative z-10 grid grid-cols-3 gap-4 border-t border-white/20 pt-5">
        {macros.map((m) => {
          const pct = m.goal > 0 ? Math.min(Math.round((m.cur / m.goal) * 100), 100) : 0;
          return (
            <div key={m.label} className="flex flex-col gap-2 min-w-0">
              <span className="text-[11px] text-white/75 truncate">{m.label}</span>
              <span className="font-display text-lg sm:text-xl font-bold tabular-nums leading-none">
                {formatNumber(Math.round(m.cur), isFa)}
                <span className="text-xs font-normal text-white/65 ms-0.5">
                  /{formatNumber(m.goal, isFa)}g
                </span>
              </span>
              <div className="w-full h-1 bg-white/20 overflow-hidden">
                <div
                  className="h-full w-full bg-white origin-left rtl:origin-right transition-transform duration-700 ease-out"
                  style={{ transform: `scaleX(${pct / 100})` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Hydration & Spend footer */}
      <div className="relative z-10 flex flex-col gap-4 border-t border-white/20 pt-5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs">
            <Droplets className="w-4 h-4 text-white/90" />
            <span className="font-medium text-white">
              {isFa
                ? `${formatNumber(safeWater, true)} / ${formatNumber(safeTarget, true)} لیوان`
                : `${formatNumber(safeWater, false)} / ${formatNumber(safeTarget, false)} glasses`}
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handleRemoveGlass}
              disabled={safeWater <= 0}
              aria-label={isFa ? "کاهش ۱ لیوان آب" : "Remove 1 glass"}
              className="w-8 h-8 rounded-[3px] border border-white/30 text-white flex items-center justify-center hover:bg-white/15 disabled:opacity-35 cursor-pointer transition-colors"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => handleAddGlass(1)}
              disabled={safeWater >= 10}
              aria-label={isFa ? "افزودن ۱ لیوان آب" : "Add 1 glass (+250ml)"}
              className="h-8 px-3 rounded-[3px] bg-white text-[#1b4dff] font-bold text-xs inline-flex items-center gap-1 hover:bg-white/90 disabled:opacity-40 cursor-pointer transition-colors tabular-nums"
            >
              <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
              <span>{isFa ? "۲۵۰ مل" : "250ml"}</span>
            </button>
          </div>
        </div>

        {/* Crisp glass tick bar */}
        <div
          className="grid gap-1"
          style={{ gridTemplateColumns: `repeat(${safeTarget}, minmax(0, 1fr))` }}
          role="progressbar"
          aria-valuenow={safeWater}
          aria-valuemin={0}
          aria-valuemax={safeTarget}
          aria-label={isFa ? "آب مصرف‌شده" : "Water progress"}
        >
          {Array.from({ length: safeTarget }).map((_, i) => (
            <div
              key={i}
              className={`h-1.5 transition-colors ${i < safeWater ? "bg-white" : "bg-white/25"}`}
            />
          ))}
        </div>

        {!userProfile.hidePrices && (
          <div className="flex items-center justify-between text-xs text-white/80 pt-1">
            <span className="inline-flex items-center gap-1.5">
              <CreditCard className="w-3.5 h-3.5" />
              <span>{isFa ? "هزینه امروز" : "Today’s spend"}</span>
            </span>
            <span className="font-semibold text-white tabular-nums">
              {formatPriceDisplay(dailyTotals.costTomanTotal, dailyTotals.costUSDTotal, userProfile)}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
