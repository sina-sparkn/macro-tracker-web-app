import React, { useState, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  Coins,
  DollarSign,
  RefreshCw,
  Check,
  CheckCircle2,
  Calculator
} from "./icons";
import { UserProfile } from "../types";
import { formatNumber } from "../utils/formatters";
import { calculateBMR, calculateTDEE } from "../utils/macroCalculator";
import { AppleSlider } from "./apple/AppleSlider";
import { AppleStepper } from "./apple/AppleStepper";
import { AppleEditableValue } from "./apple/AppleEditableValue";
import { DIET_PRESETS, PresetId } from "./apple/DietPresetsGroup";
import { Button } from "./ui/button";

gsap.registerPlugin(useGSAP, ScrollTrigger);

interface GoalsConsoleViewProps {
  userProfile: UserProfile;
  isSyncingRate?: boolean;
  onSaveProfile: (profile: UserProfile) => void;
  onApplyPreset: (preset: "weight-loss" | "muscle" | "keto" | "balanced") => void;
  onSyncExchangeRate?: () => void;
  onOpenBodyCalculator?: () => void;
}

export const GoalsConsoleView: React.FC<GoalsConsoleViewProps> = ({
  userProfile,
  isSyncingRate = false,
  onSaveProfile,
  onApplyPreset,
  onSyncExchangeRate,
  onOpenBodyCalculator
}) => {
  const currentLang = userProfile.language || "en";
  const isFa = currentLang === "fa";
  const viewRef = useRef<HTMLDivElement | null>(null);
  const [savedFeedback, setSavedFeedback] = useState(false);
  const [editingMetric, setEditingMetric] = useState<"heightCm" | "weightKg" | "age" | null>(null);
  const [metricDraft, setMetricDraft] = useState<string>("");

  const startEditMetric = (field: "heightCm" | "weightKg" | "age", currentVal: number) => {
    setEditingMetric(field);
    setMetricDraft(String(currentVal));
  };

  const commitMetricEdit = (field: "heightCm" | "weightKg" | "age", min: number, max: number) => {
    const raw = Number(metricDraft.replace(/[^0-9.]/g, ""));
    setEditingMetric(null);
    if (isNaN(raw)) return;
    const clamped = Math.min(max, Math.max(min, field === "weightKg" ? Math.round(raw * 10) / 10 : Math.round(raw)));
    const nextHeight = field === "heightCm" ? clamped : (userProfile.heightCm || 174);
    const nextWeight = field === "weightKg" ? clamped : (userProfile.weightKg || 72);
    const nextAge = field === "age" ? clamped : (userProfile.age || 27);
    const nextBmr = calculateBMR(nextWeight, nextHeight, nextAge, userProfile.gender || "male");
    const nextTdee = calculateTDEE(nextBmr, userProfile.activityLevel || "light");

    onSaveProfile({
      ...userProfile,
      [field]: clamped,
      bmr: nextBmr,
      tdee: nextTdee
    });
  };

  // Matching Scan hero curtain reveal
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add({ reduceMotion: "(prefers-reduced-motion: reduce)" }, (ctx) => {
        if (ctx.conditions?.reduceMotion) return;
        const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
        tl.from(".ns-hero-line", {
          yPercent: 112,
          duration: 0.8,
          stagger: 0.08,
          clearProps: "transform"
        })
          .from(
            ".ns-hero-meta",
            { y: 16, autoAlpha: 0, duration: 0.5, stagger: 0.06, clearProps: "transform,opacity,visibility" },
            "-=0.45"
          )
          .from(
            ".ns-hero-slab-col",
            { xPercent: isFa ? -6 : 6, autoAlpha: 0, duration: 0.65, ease: "power3.out", clearProps: "transform,opacity,visibility" },
            "-=0.6"
          )
          .from(
            ".ns-preset-tile",
            { y: 14, autoAlpha: 0, duration: 0.45, stagger: 0.055, ease: "power2.out", clearProps: "transform,opacity,visibility" },
            "-=0.35"
          );

        gsap.from(".ns-macro-row", {
          y: 14,
          autoAlpha: 0,
          duration: 0.45,
          stagger: 0.06,
          ease: "power2.out",
          clearProps: "transform,opacity,visibility",
          scrollTrigger: {
            trigger: ".ns-macro-deck",
            start: "top 90%",
            once: true
          }
        });

        gsap.from(".ns-budget-band > *", {
          y: 16,
          autoAlpha: 0,
          duration: 0.5,
          stagger: 0.08,
          ease: "power2.out",
          clearProps: "transform,opacity,visibility",
          scrollTrigger: {
            trigger: ".ns-budget-band",
            start: "top 92%",
            once: true
          }
        });
      });
      return () => mm.revert();
    },
    { scope: viewRef, dependencies: [isFa], revertOnUpdate: true }
  );

  const triggerSavedFeedback = () => {
    setSavedFeedback(true);
    setTimeout(() => setSavedFeedback(false), 1800);
  };

  const handleUpdate = <K extends keyof UserProfile>(field: K, value: UserProfile[K]) => {
    const isGoalField =
      field === "calorieGoal" ||
      field === "proteinGoal" ||
      field === "carbsGoal" ||
      field === "fatGoal";

    onSaveProfile({
      ...userProfile,
      [field]: value,
      ...(isGoalField ? { activePreset: undefined } : {})
    });
    triggerSavedFeedback();
  };

  const isPresetActive = (preset: (typeof DIET_PRESETS)[number]) => {
    if (userProfile.activePreset === preset.id) return true;
    return (
      userProfile.calorieGoal === preset.calories &&
      userProfile.proteinGoal === preset.protein &&
      userProfile.carbsGoal === preset.carbs &&
      userProfile.fatGoal === preset.fat
    );
  };

  const activePreset = DIET_PRESETS.find((p) => isPresetActive(p));

  const handleSelectPreset = (presetId: PresetId) => {
    onApplyPreset(presetId);
    triggerSavedFeedback();
  };

  const calorieGoal = userProfile.calorieGoal ?? 2000;
  const proteinGoal = userProfile.proteinGoal ?? 80;
  const carbsGoal = userProfile.carbsGoal ?? 250;
  const fatGoal = userProfile.fatGoal ?? 65;
  const waterGoal = Math.min(10, Math.max(1, userProfile.waterGoalGlasses ?? 8));

  const proteinKcal = Math.round(proteinGoal * 4);
  const carbsKcal = Math.round(carbsGoal * 4);
  const fatKcal = Math.round(fatGoal * 9);
  const totalMacroKcal = proteinKcal + carbsKcal + fatKcal || 1;
  const proteinPct = Math.round((proteinKcal / totalMacroKcal) * 100);
  const carbsPct = Math.round((carbsKcal / totalMacroKcal) * 100);
  const fatPct = Math.max(0, 100 - proteinPct - carbsPct);
  const diffKcal = totalMacroKcal - calorieGoal;
  const isAligned = calorieGoal > 0 ? Math.abs(diffKcal) / calorieGoal <= 0.1 : true;

  const exchangeRate = userProfile.exchangeRateTomanPerUSD || 230000;
  const currentCurrency = userProfile.currency || (isFa ? "IRT" : "USD");
  const budgetToman = userProfile.dailyBudgetToman ?? 1800000;
  const budgetUSD = userProfile.dailyBudgetUSD ?? 7.8;

  const convertedBudgetStr =
    currentCurrency === "IRT"
      ? isFa
        ? `معادل تقریبی: ${formatNumber(Number((budgetToman / exchangeRate).toFixed(1)), true)} دلار`
        : `≈ $${(budgetToman / exchangeRate).toFixed(1)} USD`
      : isFa
        ? `معادل تقریبی: ${formatNumber(Math.round(budgetUSD * exchangeRate), true)} تومان`
        : `≈ ${Math.round(budgetUSD * exchangeRate).toLocaleString("en-US")} Tomans`;

  const formatTimestamp = (ts?: string) => {
    if (!ts) return "";
    try {
      const d = new Date(ts);
      if (!isNaN(d.getTime())) {
        const timeStr = d.toLocaleTimeString(isFa ? "fa-IR" : "en-US", { hour: "2-digit", minute: "2-digit" });
        return `${isFa ? "بروزرسانی:" : "Updated"} ${timeStr}`;
      }
    } catch {}
    return ts;
  };

  const macroRows = [
    {
      key: "calories" as const,
      title: isFa ? "هدف کالری روزانه" : "Daily calories",
      meta: isFa ? "سهمیه کل انرژی روزانه" : "Total daily energy allowance",
      color: "calorie" as const,
      swatch: "var(--ns-accent)",
      unit: isFa ? "کالری" : "kcal",
      value: calorieGoal,
      min: 1200,
      max: 4000,
      step: 50,
      onChange: (val: number) => handleUpdate("calorieGoal", val)
    },
    {
      key: "protein" as const,
      title: isFa ? "پروتئین" : "Protein",
      meta: isFa ? "۴ کالری در هر گرم" : "4 kcal per gram",
      color: "protein" as const,
      swatch: "var(--ns-cobalt)",
      unit: isFa ? "گرم" : "g",
      value: proteinGoal,
      min: 40,
      max: 250,
      step: 5,
      onChange: (val: number) => handleUpdate("proteinGoal", val)
    },
    {
      key: "carbs" as const,
      title: isFa ? "کربوهیدرات" : "Carbohydrates",
      meta: isFa ? "۴ کالری در هر گرم" : "4 kcal per gram",
      color: "carbs" as const,
      swatch: "var(--ns-saffron)",
      unit: isFa ? "گرم" : "g",
      value: carbsGoal,
      min: 20,
      max: 450,
      step: 5,
      onChange: (val: number) => handleUpdate("carbsGoal", val)
    },
    {
      key: "fat" as const,
      title: isFa ? "چربی سالم" : "Healthy fat",
      meta: isFa ? "۹ کالری در هر گرم" : "9 kcal per gram",
      color: "fat" as const,
      swatch: "var(--ns-ruby)",
      unit: isFa ? "گرم" : "g",
      value: fatGoal,
      min: 20,
      max: 150,
      step: 5,
      onChange: (val: number) => handleUpdate("fatGoal", val)
    },
    {
      key: "water" as const,
      title: isFa ? "آب روزانه" : "Hydration",
      meta: isFa
        ? `${formatNumber(waterGoal * 250, true)} میلی‌لیتر (هر لیوان ۲۵۰ مل)`
        : `${formatNumber(waterGoal * 250, false)} ml total (250 ml / glass)`,
      color: "water" as const,
      swatch: "var(--ns-aqua)",
      unit: isFa ? "لیوان" : "glasses",
      value: waterGoal,
      min: 1,
      max: 10,
      step: 1,
      onChange: (val: number) => handleUpdate("waterGoalGlasses", Math.min(10, Math.max(1, Math.round(val))))
    }
  ];

  return (
    <div ref={viewRef} className="w-full flex flex-col select-none pb-20 lg:pb-0">
      {/* ====================================================================
          1. FULL-BLEED SPLIT HERO (MATCHING SCAN SECTION)
          ==================================================================== */}
      <section className="w-full grid grid-cols-1 lg:grid-cols-12 border-b border-[var(--ns-border)]">
        {/* LEFT 7 COLS: Monumental Headline & Actions */}
        <div className="lg:col-span-7 bg-[var(--ns-bg)] px-5 sm:px-8 lg:px-12 py-10 sm:py-14 lg:py-16 flex flex-col justify-between gap-10 lg:border-e border-[var(--ns-border)] min-h-[360px] lg:min-h-[440px]">
          <div className="flex flex-col gap-5">
            <h1 className="font-display font-extrabold text-[var(--ns-ink)] tracking-tight leading-[0.95] text-[clamp(2.5rem,5.5vw,4.8rem)]">
              <span className="ns-reveal-mask">
                <span className="ns-hero-line block">
                  {isFa ? "تنظیم دقیق" : "CALIBRATE"}
                </span>
              </span>
              <span className="ns-reveal-mask">
                <span className="ns-hero-line block">
                  {isFa ? "اهداف و" : "YOUR DAILY"}
                </span>
              </span>
              <span className="ns-reveal-mask">
                <span className="ns-hero-line block text-[var(--ns-accent)]">
                  {isFa ? "بودجه روزانه." : "TARGETS."}
                </span>
              </span>
            </h1>

            {userProfile.heightCm && userProfile.weightKg && userProfile.age ? (
              <div className="ns-hero-meta w-full max-w-xl grid grid-cols-2 sm:grid-cols-4 border border-[var(--ns-border)] bg-[var(--ns-surface)] divide-x divide-y sm:divide-y-0 divide-[var(--ns-border)] text-start">
                {(
                  [
                    { field: "heightCm" as const, label: isFa ? "قد" : "Height", val: userProfile.heightCm, unit: isFa ? "سم" : "cm", min: 100, max: 250, step: "1", decimals: 0 },
                    { field: "weightKg" as const, label: isFa ? "وزن" : "Weight", val: userProfile.weightKg, unit: "kg", min: 30, max: 300, step: "0.5", decimals: userProfile.weightKg % 1 === 0 ? 0 : 1 },
                    { field: "age" as const, label: isFa ? "سن" : "Age", val: userProfile.age, unit: isFa ? "سال" : "yrs", min: 12, max: 110, step: "1", decimals: 0 }
                  ]
                ).map((m) => {
                  const isEditing = editingMetric === m.field;
                  return (
                    <div
                      key={m.field}
                      onClick={() => { if (!isEditing) startEditMetric(m.field, m.val); }}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (!isEditing && (e.key === "Enter" || e.key === " ")) {
                          e.preventDefault();
                          startEditMetric(m.field, m.val);
                        }
                      }}
                      title={isFa ? "برای ویرایش کلیک کنید" : "Click to edit"}
                      className={`px-4 py-3 flex flex-col gap-0.5 cursor-pointer transition-colors ${
                        isEditing
                          ? "bg-[var(--ns-surface-secondary)] ring-1 ring-inset ring-[var(--ns-accent)]"
                          : "hover:bg-[var(--ns-surface-secondary)]/70"
                      }`}
                    >
                      <span className="text-[11px] text-[var(--ns-ink-tertiary)]">{m.label}</span>
                      {isEditing ? (
                        <div className="flex items-baseline gap-1">
                          <input
                            type="number"
                            inputMode="decimal"
                            autoFocus
                            min={m.min}
                            max={m.max}
                            step={m.step}
                            value={metricDraft}
                            onChange={(e) => setMetricDraft(e.target.value)}
                            onBlur={() => commitMetricEdit(m.field, m.min, m.max)}
                            onKeyDown={(e) => {
                              e.stopPropagation();
                              if (e.key === "Enter") commitMetricEdit(m.field, m.min, m.max);
                              if (e.key === "Escape") setEditingMetric(null);
                            }}
                            aria-label={m.label}
                            className="w-16 h-6 px-1 text-sm font-bold text-[var(--ns-ink)] tabular-nums !border-0 !border-b !border-[var(--ns-accent)] !rounded-none !bg-transparent focus:!ring-0 focus:!shadow-none"
                          />
                          <span className="text-[11px] text-[var(--ns-ink-tertiary)]">{m.unit}</span>
                        </div>
                      ) : (
                        <span className="text-sm sm:text-base font-bold text-[var(--ns-ink)] tabular-nums">
                          {formatNumber(m.val, isFa, m.decimals)}
                          <span className="text-[11px] font-normal text-[var(--ns-ink-tertiary)] ms-0.5">{m.unit}</span>
                        </span>
                      )}
                    </div>
                  );
                })}

                {/* Daily burn (read-only live computed TDEE) */}
                <div className="px-4 py-3 flex flex-col gap-0.5 bg-[var(--ns-accent-soft)]/50">
                  <span className="text-[11px] text-[var(--ns-accent)] font-medium">
                    {isFa ? "مصرف پایه" : "Daily burn"}
                  </span>
                  <span className="text-sm sm:text-base font-bold text-[var(--ns-accent)] tabular-nums">
                    {userProfile.tdee ? formatNumber(userProfile.tdee, isFa) : "—"}
                    {userProfile.tdee && (
                      <span className="text-[11px] font-normal opacity-75 ms-0.5">kcal</span>
                    )}
                  </span>
                </div>
              </div>
            ) : (
              <p className="ns-hero-meta text-sm sm:text-base text-[var(--ns-ink-secondary)] max-w-[48ch] leading-relaxed">
                {isFa
                  ? "الگوی رژیمی را انتخاب کنید یا سهم انرژی و بودجه روزانه را مستقیماً تنظیم نمایید."
                  : "Pick a dietary preset below or tune every macro target and your daily food budget directly."}
              </p>
            )}
          </div>

          <div className="ns-hero-meta flex flex-wrap items-center gap-3 pt-2">
            {onOpenBodyCalculator && (
              <Button
                size="lg"
                onClick={onOpenBodyCalculator}
                className="h-14 px-8 text-sm sm:text-base font-bold rounded-[4px]"
              >
                <Calculator className="w-5 h-5" />
                <span>
                  {userProfile.heightCm
                    ? isFa ? "محاسبه مجدد پروفایل" : "Recalculate profile"
                    : isFa ? "تنظیم پروفایل بدنی" : "Body calculator"}
                </span>
              </Button>
            )}
          </div>
        </div>

        {/* RIGHT 5 COLS: Solid Klein Ultramarine Macro Split Slab */}
        <div className="lg:col-span-5 ns-hero-slab-col flex">
          <div className="ns-cobalt-slab w-full h-full p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-8 text-white">
            <div className="relative z-10 flex items-center justify-between text-xs text-white/75 border-b border-white/20 pb-4">
              <span className="font-medium">
                {isFa ? "سقف انرژی هدف" : "Target daily energy"}
              </span>
              <span className="font-semibold text-white">
                {isAligned
                  ? isFa ? "متعادل" : "Balanced"
                  : diffKcal > 0
                    ? isFa ? `+${formatNumber(diffKcal, true)} مازاد` : `+${diffKcal} surplus`
                    : isFa ? `-${formatNumber(Math.abs(diffKcal), true)} کسری` : `-${Math.abs(diffKcal)} deficit`}
              </span>
            </div>

            <div className="relative z-10 flex flex-col gap-3">
              <div className="font-display font-extrabold tabular-nums leading-[0.9] tracking-tight text-[clamp(3.25rem,5.5vw,5rem)]">
                {formatNumber(calorieGoal, isFa)}
              </div>
              <div className="flex items-center justify-between text-xs sm:text-sm text-white/80 tabular-nums">
                <span>
                  {isFa
                    ? `مجموع درشت‌مغذی‌ها: ${formatNumber(totalMacroKcal, true)} کالری`
                    : `Macro sum: ${formatNumber(totalMacroKcal, false)} kcal`}
                </span>
                {activePreset && (
                  <span className="font-semibold text-white">
                    {isFa ? activePreset.nameFa : activePreset.nameEn}
                  </span>
                )}
              </div>

              {/* Stacked translucent white split bar */}
              <div className="w-full h-2 flex overflow-hidden mt-1 bg-white/15">
                <div style={{ width: `${proteinPct}%` }} className="h-full bg-white transition-[width] duration-300" />
                <div style={{ width: `${carbsPct}%` }} className="h-full bg-white/65 transition-[width] duration-300" />
                <div style={{ width: `${fatPct}%` }} className="h-full bg-white/35 transition-[width] duration-300" />
              </div>
            </div>

            <div className="relative z-10 grid grid-cols-3 gap-4 border-t border-white/20 pt-5">
              <div className="flex flex-col gap-1">
                <span className="text-[11px] text-white/75">{isFa ? "پروتئین" : "Protein"}</span>
                <span className="text-2xl font-bold tabular-nums leading-none">
                  {formatNumber(proteinPct, isFa)}%
                </span>
                <span className="text-[10px] text-white/70 tabular-nums">{formatNumber(proteinGoal, isFa)}g</span>
              </div>
              <div className="flex flex-col gap-1 border-s border-white/20 ps-4">
                <span className="text-[11px] text-white/75">{isFa ? "کربوهیدرات" : "Carbs"}</span>
                <span className="text-2xl font-bold tabular-nums leading-none">
                  {formatNumber(carbsPct, isFa)}%
                </span>
                <span className="text-[10px] text-white/70 tabular-nums">{formatNumber(carbsGoal, isFa)}g</span>
              </div>
              <div className="flex flex-col gap-1 border-s border-white/20 ps-4">
                <span className="text-[11px] text-white/75">{isFa ? "چربی" : "Fat"}</span>
                <span className="text-2xl font-bold tabular-nums leading-none">
                  {formatNumber(fatPct, isFa)}%
                </span>
                <span className="text-[10px] text-white/70 tabular-nums">{formatNumber(fatGoal, isFa)}g</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          2. FULL-BLEED DIETARY PRESETS GRID (INVERTS COBALT WHEN ACTIVE)
          ==================================================================== */}
      <section className="mt-6 lg:mt-0 w-full border-t lg:border-t-0 border-b border-[var(--ns-border)] bg-[var(--ns-surface)]">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[var(--ns-border)]">
          {DIET_PRESETS.map((preset) => {
            const isSelected = isPresetActive(preset);
            const Icon = preset.icon;
            return (
              <button
                key={preset.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => handleSelectPreset(preset.id)}
                className={`ns-preset-tile p-6 sm:p-8 text-start flex flex-col justify-between gap-6 transition-colors duration-200 cursor-pointer ${
                  isSelected
                    ? "bg-[var(--ns-accent)] text-white"
                    : "bg-[var(--ns-surface)] text-[var(--ns-ink)] hover:bg-[var(--ns-surface-secondary)]/70"
                }`}
              >
                <div className="flex items-center justify-between gap-2 w-full">
                  <div className="flex items-center gap-2.5">
                    <Icon className={`w-4 h-4 ${isSelected ? "text-white" : "text-[var(--ns-accent)]"}`} />
                    <span className="font-display font-bold text-base">
                      {isFa ? preset.nameFa : preset.nameEn}
                    </span>
                  </div>
                  {isSelected && <Check className="w-4 h-4 stroke-[3] text-white" />}
                </div>

                <div className="font-extrabold text-3xl sm:text-4xl tabular-nums leading-none tracking-tight">
                  {formatNumber(preset.calories, isFa)}
                  <span className={`text-xs font-medium ms-1.5 ${isSelected ? "text-white/75" : "text-[var(--ns-ink-tertiary)]"}`}>
                    {isFa ? "کالری" : "kcal"}
                  </span>
                </div>

                <div className={`text-xs tabular-nums flex items-center gap-3 pt-3 border-t ${isSelected ? "border-white/25 text-white/90" : "border-[var(--ns-border)] text-[var(--ns-ink-secondary)]"}`}>
                  <span>P {formatNumber(preset.protein, isFa)}g</span>
                  <span>C {formatNumber(preset.carbs, isFa)}g</span>
                  <span>F {formatNumber(preset.fat, isFa)}g</span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* ====================================================================
          3. FULL-BLEED PRECISION MACRO CONTROL DECK (HAIRLINE ROWS)
          ==================================================================== */}
      <section className="w-full px-5 sm:px-8 lg:px-12 py-10 sm:py-12 border-b border-[var(--ns-border)] bg-[var(--ns-bg)] flex flex-col gap-6">
        <div className="border-b border-[var(--ns-border)] pb-4">
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl tracking-tight text-[var(--ns-ink)]">
            {isFa ? "تنظیم دقیق درشت‌مغذی‌ها" : "Energy & macro controls"}
          </h2>
        </div>

        <div className="ns-macro-deck w-full divide-y divide-[var(--ns-border)] border-b border-[var(--ns-border)]">
          {macroRows.map((row) => (
            <div
              key={row.key}
              className="ns-macro-row py-6 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-center"
            >
              {/* Label */}
              <div className="lg:col-span-3 flex items-center gap-3">
                <span className="w-2.5 h-8 shrink-0 rounded-[2px]" style={{ backgroundColor: row.swatch }} />
                <div>
                  <span className="font-display font-bold text-base sm:text-lg text-[var(--ns-ink)] block leading-tight">
                    {row.title}
                  </span>
                  <span className="text-xs text-[var(--ns-ink-tertiary)]">{row.meta}</span>
                </div>
              </div>

              {/* Slider */}
              <div className="lg:col-span-6">
                <AppleSlider
                  value={row.value}
                  min={row.min}
                  max={row.max}
                  step={row.step}
                  onChange={row.onChange}
                  color={row.color}
                  unit={row.unit}
                  ariaLabel={row.title}
                  isFa={isFa}
                />
              </div>

              {/* Editable readout & stepper */}
              <div className="lg:col-span-3 flex items-center justify-between lg:justify-end gap-3">
                <AppleEditableValue
                  value={row.value}
                  min={row.min}
                  max={row.max}
                  unit={row.unit}
                  onChange={row.onChange}
                  isFa={isFa}
                />
                <AppleStepper
                  value={row.value}
                  min={row.min}
                  max={row.max}
                  step={row.step}
                  onChange={row.onChange}
                  isFa={isFa}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ====================================================================
          4. FULL-BLEED CURRENCY & DAILY BUDGET SPLIT
          ==================================================================== */}
      <section className="ns-budget-band w-full grid grid-cols-1 lg:grid-cols-12 border-b border-[var(--ns-border)] bg-[var(--ns-surface)]">
        {/* Left: Live Exchange Rate */}
        <div className="lg:col-span-5 px-5 sm:px-8 lg:px-12 py-10 flex flex-col justify-between gap-6 border-b lg:border-b-0 lg:border-e border-[var(--ns-border)]">
          <div className="flex items-start justify-between gap-4">
            <div className="flex flex-col gap-1">
              <span className="text-xs text-[var(--ns-ink-secondary)]">
                {isFa ? "نرخ زنده دلار" : "Live USD exchange rate"}
              </span>
              <div className="font-display font-extrabold text-3xl sm:text-4xl text-[var(--ns-ink)] tabular-nums leading-tight mt-1">
                {isFa
                  ? `${formatNumber(exchangeRate, true)} تومان`
                  : `${exchangeRate.toLocaleString("en-US")} T`}
              </div>
              <span className="text-xs text-[var(--ns-ink-tertiary)] mt-1">
                {userProfile.autoRateUpdatedAt
                  ? formatTimestamp(userProfile.autoRateUpdatedAt)
                  : isFa ? "شاخص مستقیم بازار داخلی" : "Domestic market index"}
              </span>
            </div>

            {onSyncExchangeRate && (
              <Button
                variant="outline"
                size="icon"
                onClick={onSyncExchangeRate}
                disabled={isSyncingRate}
                aria-label={isFa ? "بروزرسانی نرخ ارز" : "Refresh rate"}
                className="w-10 h-10 rounded-[4px] shrink-0"
              >
                <RefreshCw className={`w-4 h-4 ${isSyncingRate ? "animate-spin" : ""}`} />
              </Button>
            )}
          </div>

          <div className="flex items-center gap-2 pt-4 border-t border-[var(--ns-border)]">
            {(
              [
                { id: "IRT" as const, label: isFa ? "تومان (IRT)" : "Toman (IRT)", icon: Coins },
                { id: "USD" as const, label: isFa ? "دلار (USD)" : "Dollar (USD)", icon: DollarSign }
              ]
            ).map(({ id, label, icon: CurrIcon }) => (
              <button
                key={id}
                type="button"
                onClick={() => {
                  onSaveProfile({ ...userProfile, currency: id, hidePrices: false });
                  triggerSavedFeedback();
                }}
                className={`flex-1 h-11 px-4 rounded-[4px] border text-xs font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                  currentCurrency === id
                    ? "bg-[var(--ns-ink)] text-[var(--ns-surface)] border-[var(--ns-ink)]"
                    : "border-[var(--ns-border)] text-[var(--ns-ink-secondary)] hover:border-[var(--ns-ink)] hover:text-[var(--ns-ink)]"
                }`}
              >
                <CurrIcon className="w-3.5 h-3.5" />
                <span>{label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Right: Daily Food Budget Cap */}
        <div className="lg:col-span-7 px-5 sm:px-8 lg:px-12 py-10 flex flex-col justify-between gap-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-xs text-[var(--ns-ink-secondary)]">
                {isFa ? "سقف بودجه روزانه خوراک" : "Daily food budget cap"}
              </span>
              <div className="font-display font-extrabold text-3xl sm:text-4xl text-[var(--ns-ink)] tabular-nums mt-1">
                {currentCurrency === "IRT"
                  ? isFa
                    ? `${formatNumber(budgetToman, true)} تومان`
                    : `${budgetToman.toLocaleString("en-US")} T`
                  : `$${budgetUSD.toFixed(1)}`}
              </div>
              <span className="text-xs text-[var(--ns-ink-tertiary)] tabular-nums">{convertedBudgetStr}</span>
            </div>

            <div className="flex items-center gap-2.5">
              {currentCurrency === "IRT" ? (
                <>
                  <AppleEditableValue
                    value={budgetToman}
                    min={400000}
                    max={6000000}
                    unit={isFa ? "تومان" : "Toman"}
                    onChange={(val) => handleUpdate("dailyBudgetToman", val)}
                    isFa={isFa}
                  />
                  <AppleStepper
                    value={budgetToman}
                    min={400000}
                    max={6000000}
                    step={50000}
                    onChange={(val) => handleUpdate("dailyBudgetToman", val)}
                    isFa={isFa}
                  />
                </>
              ) : (
                <>
                  <AppleEditableValue
                    value={budgetUSD}
                    min={2}
                    max={35}
                    prefix="$"
                    unit="USD"
                    onChange={(val) => handleUpdate("dailyBudgetUSD", val)}
                    isFa={isFa}
                  />
                  <AppleStepper
                    value={budgetUSD}
                    min={2}
                    max={35}
                    step={0.5}
                    onChange={(val) => handleUpdate("dailyBudgetUSD", val)}
                    isFa={isFa}
                  />
                </>
              )}
            </div>
          </div>

          {currentCurrency === "IRT" ? (
            <AppleSlider
              value={budgetToman}
              min={400000}
              max={6000000}
              step={50000}
              onChange={(val) => handleUpdate("dailyBudgetToman", val)}
              color="budget"
              unit={isFa ? "تومان" : "Toman"}
              ariaLabel={isFa ? "سقف بودجه روزانه به تومان" : "Daily budget cap in Toman"}
              isFa={isFa}
            />
          ) : (
            <AppleSlider
              value={budgetUSD}
              min={2}
              max={35}
              step={0.5}
              onChange={(val) => handleUpdate("dailyBudgetUSD", val)}
              color="budget"
              unit="USD"
              ariaLabel={isFa ? "سقف بودجه روزانه به دلار" : "Daily budget cap in USD"}
              isFa={isFa}
            />
          )}
        </div>
      </section>
    </div>
  );
};

export default GoalsConsoleView;
