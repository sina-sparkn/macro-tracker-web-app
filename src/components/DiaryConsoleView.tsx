import React, { useState, useEffect, useMemo, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  Trash2,
  Plus,
  BookOpen,
  Search,
  Check,
  X,
  Clock,
  History,
  Sparkles
} from "./icons";
import { FoodLogItem, DailyTotals, UserProfile, ScannedLabel } from "../types";
import { formatNumber, formatPriceDisplay, formatPercent, formatDaysRatio, formatMacroRatio } from "../utils/formatters";
import { AppleHistogram, HistogramBarData } from "./apple/AppleHistogram";
import { MealDrawerModal } from "./apple/MealDrawerModal";
import { Button } from "./ui/button";
import { Input } from "./ui/input";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export interface SqliteDbStats {
  engine: string;
  fileName: string;
  totalEntries: number;
  activeDays: number;
}

interface DiaryConsoleViewProps {
  diaryItems: FoodLogItem[];
  allHistoryItems: FoodLogItem[];
  recentScans?: ScannedLabel[];
  onQuickLogRecentScan?: (item: ScannedLabel, targetDate?: string, servings?: number) => void;
  onSelectRecentScan?: (item: ScannedLabel) => void;
  onRemoveRecentScan?: (idOrName: string) => void;
  selectedDate: string;
  onSelectDate: (date: string) => void;
  dailyTotals: DailyTotals;
  userProfile: UserProfile;
  dbStats: SqliteDbStats;
  isSyncingDb?: boolean;
  onDeleteLogItem: (id: string) => void;
  onClearLogs: (dateFilter?: string) => void;
  onAddManualEntry: (entry: Partial<FoodLogItem>) => Promise<void> | void;
  onGoToScanner: () => void;
}

function getLocalIsoDate(daysAgo = 0): string {
  const d = new Date();
  d.setDate(d.getDate() - daysAgo);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function formatShortDateLabel(isoDate: string, isFa: boolean): string {
  const today = getLocalIsoDate(0);
  const yesterday = getLocalIsoDate(1);
  if (isoDate === today) return isFa ? "امروز" : "Today";
  if (isoDate === yesterday) return isFa ? "دیروز" : "Yesterday";

  const parts = isoDate.split("-");
  if (parts.length !== 3) return isoDate;
  const dateObj = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
  if (isNaN(dateObj.getTime())) return isoDate;

  return dateObj.toLocaleDateString(isFa ? "fa-IR" : "en-US", {
    month: "short",
    day: "numeric"
  });
}

function formatWeekdayShort(isoDate: string, isFa: boolean): string {
  const parts = isoDate.split("-");
  if (parts.length !== 3) return "";
  const dateObj = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
  if (isNaN(dateObj.getTime())) return "";
  return dateObj.toLocaleDateString(isFa ? "fa-IR" : "en-US", {
    weekday: "short"
  });
}

export const DiaryConsoleView: React.FC<DiaryConsoleViewProps> = ({
  diaryItems,
  allHistoryItems,
  recentScans = [],
  onQuickLogRecentScan,
  selectedDate,
  onSelectDate,
  dailyTotals,
  userProfile,
  onDeleteLogItem,
  onClearLogs,
  onAddManualEntry,
  onGoToScanner
}) => {
  const currentLang = userProfile.language || "en";
  const isFa = currentLang === "fa";
  const viewRef = useRef<HTMLDivElement | null>(null);

  const [histogramMode, setHistogramMode] = useState<"daily" | "water">("daily");
  const [histogramRangeDays, setHistogramRangeDays] = useState<7 | 14>(7);
  const [waterDataVersion, setWaterDataVersion] = useState<number>(0);

  const [searchQuery, setSearchQuery] = useState("");
  const [confirmingClear, setConfirmingClear] = useState(false);

  const [showAddPastModal, setShowAddPastModal] = useState(false);
  const [manualProductName, setManualProductName] = useState("");
  const [manualBrand, setManualBrand] = useState("");
  const [manualDate, setManualDate] = useState(() =>
    selectedDate === "all" ? getLocalIsoDate(0) : selectedDate
  );
  const [manualTime, setManualTime] = useState("13:30");
  const [manualCalories, setManualCalories] = useState("450");
  const [manualProtein, setManualProtein] = useState("28");
  const [manualCarbs, setManualCarbs] = useState("42");
  const [manualFat, setManualFat] = useState("16");
  const [manualSodium, setManualSodium] = useState("480");
  const [manualServingSize, setManualServingSize] = useState("1 plate (350g)");
  const [manualPriceToman, setManualPriceToman] = useState("850000");

  const [showScanHistoryModal, setShowScanHistoryModal] = useState(false);
  const [scanHistoryTargetDate, setScanHistoryTargetDate] = useState(() =>
    selectedDate === "all" ? getLocalIsoDate(0) : selectedDate
  );
  const [loggedScanHistoryId, setLoggedScanHistoryId] = useState<string | null>(null);

  const calorieGoal = userProfile.calorieGoal || 2000;
  const proteinGoal = userProfile.proteinGoal || 80;
  const carbsGoal = userProfile.carbsGoal || 250;
  const fatGoal = userProfile.fatGoal || 65;
  const sodiumGoal = userProfile.sodiumGoal || 2300;
  const waterGoal = Math.min(10, Math.max(1, Math.round(userProfile.waterGoalGlasses || 8)));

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
            ".ns-diary-stat",
            { y: 14, autoAlpha: 0, duration: 0.45, stagger: 0.055, ease: "power2.out", clearProps: "transform,opacity,visibility" },
            "-=0.35"
          );

        gsap.from(".ns-meal-row", {
          y: 12,
          autoAlpha: 0,
          duration: 0.42,
          stagger: { amount: 0.25, from: "start" },
          ease: "power2.out",
          clearProps: "transform,opacity,visibility",
          scrollTrigger: {
            trigger: ".ns-meal-ledger",
            start: "top 92%",
            once: true
          }
        });
      });
      return () => mm.revert();
    },
    { scope: viewRef, dependencies: [isFa], revertOnUpdate: true }
  );

  useEffect(() => {
    const handleWaterSync = () => setWaterDataVersion((v) => v + 1);
    window.addEventListener("nutriscan_water_updated", handleWaterSync);
    return () => window.removeEventListener("nutriscan_water_updated", handleWaterSync);
  }, []);

  const getStoredWaterForDate = (isoDate: string) => {
    try {
      const rawV2 = localStorage.getItem(`nutriscan_water_v2_${isoDate}`);
      if (rawV2) {
        const parsed = JSON.parse(rawV2);
        const target =
          typeof parsed.targetGlasses === "number"
            ? Math.min(10, Math.max(1, parsed.targetGlasses))
            : waterGoal;
        const entries = Array.isArray(parsed.entries) ? parsed.entries : [];
        const totalGlasses = entries.reduce((acc: number, cur: any) => acc + (cur.glasses || 0), 0);
        return { glasses: Math.min(10, totalGlasses), targetGlasses: target };
      }
    } catch {}
    return { glasses: 0, targetGlasses: waterGoal };
  };

  const todayIso = getLocalIsoDate(0);

  const dailyHistogramBuckets = useMemo<HistogramBarData[]>(() => {
    const days: HistogramBarData[] = [];
    for (let i = histogramRangeDays - 1; i >= 0; i--) {
      const iso = getLocalIsoDate(i);
      const dayEntries = allHistoryItems.filter((item) => (item.entryDate || todayIso) === iso);
      const cals = dayEntries.reduce((sum, item) => sum + (item.caloriesTotal || 0), 0);
      const pct = calorieGoal > 0 ? Math.round((cals / calorieGoal) * 100) : 0;

      let status: "empty" | "under" | "optimal" | "over" = "optimal";
      if (cals === 0) status = "empty";
      else if (pct > 105) status = "over";
      else if (pct < 60) status = "under";

      days.push({
        date: iso,
        shortLabel: formatShortDateLabel(iso, isFa),
        weekday: formatWeekdayShort(iso, isFa),
        value: cals,
        label: formatShortDateLabel(iso, isFa),
        isToday: iso === todayIso,
        status,
        mealCount: dayEntries.length
      });
    }
    return days;
  }, [allHistoryItems, histogramRangeDays, calorieGoal, isFa, todayIso]);

  const dailyWaterBuckets = useMemo<HistogramBarData[]>(() => {
    const days: HistogramBarData[] = [];
    for (let i = histogramRangeDays - 1; i >= 0; i--) {
      const iso = getLocalIsoDate(i);
      const data = getStoredWaterForDate(iso);
      const target = data.targetGlasses || waterGoal;
      const pct = Math.round((data.glasses / target) * 100);

      let status: "empty" | "under" | "optimal" | "over" = "under";
      if (data.glasses === 0) status = "empty";
      else if (pct >= 100) status = "optimal";

      days.push({
        date: iso,
        shortLabel: formatShortDateLabel(iso, isFa),
        weekday: formatWeekdayShort(iso, isFa),
        value: data.glasses,
        secondaryValue: data.glasses * 250,
        label: formatShortDateLabel(iso, isFa),
        isToday: iso === todayIso,
        status
      });
    }
    return days;
  }, [histogramRangeDays, isFa, waterDataVersion, waterGoal, todayIso]);

  const activeDays = dailyHistogramBuckets.filter((d) => d.value > 0);
  const totalPeriodCals = activeDays.reduce((acc, d) => acc + d.value, 0);
  const avgDailyCals = activeDays.length > 0 ? Math.round(totalPeriodCals / activeDays.length) : 0;
  const peakDay = dailyHistogramBuckets.reduce(
    (max, d) => (d.value > max.value ? d : max),
    dailyHistogramBuckets[0] || { value: 0, shortLabel: "—" }
  );
  const daysOnTarget = activeDays.filter((d) => d.status === "optimal" || d.value >= calorieGoal).length;
  const adherencePct = activeDays.length > 0 ? Math.round((daysOnTarget / activeDays.length) * 100) : 0;

  const activeBars = histogramMode === "water" ? dailyWaterBuckets : dailyHistogramBuckets;

  const activeGoalValue = histogramMode === "water" ? waterGoal : calorieGoal;

  const activeGoalLabel =
    histogramMode === "water"
      ? isFa
        ? `هدف: ${formatNumber(waterGoal, true)} لیوان`
        : `Target: ${formatNumber(waterGoal, false)} gl`
      : isFa
        ? `هدف: ${formatNumber(calorieGoal, true)} کالری`
        : `Target: ${formatNumber(calorieGoal, false)} kcal`;

  const activeUnit =
    histogramMode === "water"
      ? isFa ? "لیوان" : "glasses"
      : isFa ? "کالری" : "kcal";

  const calPercent = calorieGoal > 0 ? Math.min(Math.round((dailyTotals.calories / calorieGoal) * 100), 100) : 0;
  const sodiumPercent = sodiumGoal > 0 ? Math.min(Math.round((dailyTotals.sodium / sodiumGoal) * 100), 100) : 0;
  const currentSpend = userProfile.currency === "IRT" ? dailyTotals.costTomanTotal : dailyTotals.costUSDTotal;
  const budgetCap = userProfile.currency === "IRT" ? userProfile.dailyBudgetToman : userProfile.dailyBudgetUSD;
  const budgetPercent = budgetCap && budgetCap > 0 ? Math.min(Math.round((currentSpend / budgetCap) * 100), 100) : 0;

  const filteredDiaryItems = useMemo(() => {
    if (!searchQuery.trim()) return diaryItems;
    const q = searchQuery.toLowerCase();
    return diaryItems.filter(
      (item) =>
        item.productName.toLowerCase().includes(q) ||
        (item.brand && item.brand.toLowerCase().includes(q))
    );
  }, [diaryItems, searchQuery]);

  const handleManualSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const tomanVal = Number(manualPriceToman) || 0;
    const rate = userProfile.exchangeRateTomanPerUSD || 230000;
    const usdVal = tomanVal > 0 ? Number((tomanVal / rate).toFixed(2)) : undefined;

    await onAddManualEntry({
      entryDate: manualDate || todayIso,
      loggedAt: manualTime || "13:30",
      productName: manualProductName.trim() || (isFa ? "وعده دستی" : "Custom Meal"),
      brand: manualBrand.trim() || (isFa ? "ثبت دستی" : "Manual Log"),
      caloriesTotal: Math.round(Number(manualCalories) || 0),
      proteinTotal: Number(Number(manualProtein || 0).toFixed(1)),
      carbsTotal: Number(Number(manualCarbs || 0).toFixed(1)),
      fatTotal: Number(Number(manualFat || 0).toFixed(1)),
      sodiumTotal: Math.round(Number(manualSodium || 0)),
      servingSizeText: manualServingSize || "1 serving",
      priceToman: tomanVal > 0 ? tomanVal : undefined,
      priceUSD: usdVal
    });

    setShowAddPastModal(false);
    setManualProductName("");
    setManualBrand("");
  };

  const handleQuickAddScan = (item: ScannedLabel) => {
    if (onQuickLogRecentScan) {
      const targetDate = scanHistoryTargetDate || (selectedDate !== "all" ? selectedDate : todayIso);
      onQuickLogRecentScan(item, targetDate, 1);
      const id = item.id || item.productName;
      setLoggedScanHistoryId(id);
      setTimeout(() => setLoggedScanHistoryId(null), 2500);
    }
  };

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
                  {isFa ? "هر وعده." : "EVERY MEAL"}
                </span>
              </span>
              <span className="ns-reveal-mask">
                <span className="ns-hero-line block">
                  {isFa ? "هر روز." : "LOGGED IN"}
                </span>
              </span>
              <span className="ns-reveal-mask">
                <span className="ns-hero-line block text-[var(--ns-accent)]">
                  {isFa ? "در دفتر شما." : "PRECISION."}
                </span>
              </span>
            </h1>

            <p className="ns-hero-meta text-sm sm:text-base text-[var(--ns-ink-secondary)] max-w-[48ch] leading-relaxed">
              {isFa
                ? `${formatNumber(histogramRangeDays, true)} روز اخیر — ${formatShortDateLabel(getLocalIsoDate(histogramRangeDays - 1), true)} تا ${formatShortDateLabel(todayIso, true)}`
                : `Reviewing ${histogramRangeDays} days, ${formatShortDateLabel(getLocalIsoDate(histogramRangeDays - 1), false)} to ${formatShortDateLabel(todayIso, false)}. Click any bar below to inspect that day’s entries.`}
            </p>
          </div>

          <div className="ns-hero-meta flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
            <Button
              size="lg"
              onClick={() => setShowAddPastModal(true)}
              className="h-14 px-8 text-sm sm:text-base font-bold rounded-[4px]"
            >
              <Plus className="w-5 h-5 stroke-[2.4]" />
              <span>{isFa ? "ثبت وعده دستی" : "Add meal"}</span>
            </Button>

            {recentScans.length > 0 && (
              <Button
                variant="outline"
                size="lg"
                onClick={() => {
                  setScanHistoryTargetDate(selectedDate === "all" ? todayIso : selectedDate);
                  setShowScanHistoryModal(true);
                }}
                className="h-14 px-7 text-sm sm:text-base font-semibold rounded-[4px]"
              >
                <History className="w-4 h-4" />
                <span>{isFa ? "سوابق اسکن" : "From scan history"}</span>
              </Button>
            )}
          </div>
        </div>

        {/* RIGHT 5 COLS: Solid Klein Ultramarine Period Summary Slab */}
        <div className="lg:col-span-5 ns-hero-slab-col flex">
          <div className="ns-cobalt-slab w-full h-full p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-8 text-white">
            <div className="relative z-10 flex items-center justify-between text-xs text-white/75 border-b border-white/20 pb-4">
              <span className="font-medium">
                {isFa ? `میانگین ${formatNumber(histogramRangeDays, true)} روز اخیر` : `${histogramRangeDays}-day daily average`}
              </span>
              <span className="font-display font-bold text-white tabular-nums text-sm">
                {activeDays.length > 0 ? formatPercent(adherencePct, isFa) : "—"}
              </span>
            </div>

            <div className="relative z-10 flex flex-col gap-3">
              <div className="font-extrabold tabular-nums leading-[0.9] tracking-tight text-[clamp(3.25rem,5.5vw,5rem)]">
                {avgDailyCals > 0 ? formatNumber(avgDailyCals, isFa) : "—"}
              </div>
              <div className="flex items-center justify-between text-xs sm:text-sm text-white/80 tabular-nums">
                <span>
                  {isFa ? `کالری میانگین در روزهای فعال` : "kcal avg on active days"}
                </span>
                <span className="font-semibold text-white">
                  {isFa
                    ? `سقف: ${formatNumber(calorieGoal, true)}`
                    : `Goal: ${formatNumber(calorieGoal, false)}`}
                </span>
              </div>

              <div className="w-full h-1.5 bg-white/20 overflow-hidden mt-1">
                <div
                  className="h-full w-full bg-white origin-left rtl:origin-right transition-transform duration-700 ease-out"
                  style={{ transform: `scaleX(${Math.min(adherencePct, 100) / 100})` }}
                />
              </div>
            </div>

            <div className="relative z-10 grid grid-cols-3 gap-4 border-t border-white/20 pt-5 tabular-nums">
              <div className="flex flex-col gap-1 min-w-0">
                <span className="text-[11px] text-white/75">{isFa ? "بیشترین" : "Peak day"}</span>
                <span className="text-xl font-bold leading-none">
                  {peakDay.value > 0 ? formatNumber(peakDay.value, isFa) : "—"}
                </span>
                <span className="text-[10px] text-white/65 truncate">{peakDay.value > 0 ? peakDay.shortLabel : "—"}</span>
              </div>

              <div className="flex flex-col gap-1 min-w-0 border-s border-white/20 ps-4">
                <span className="text-[11px] text-white/75">{isFa ? "روزهای هدف" : "On target"}</span>
                <span className="text-xl font-bold leading-none">
                  {activeDays.length > 0 ? formatDaysRatio(daysOnTarget, activeDays.length, isFa) : "—"}
                </span>
                <span className="text-[10px] text-white/65">{isFa ? "روز" : "days"}</span>
              </div>

              <div className="flex flex-col gap-1 min-w-0 border-s border-white/20 ps-4">
                <span className="text-[11px] text-white/75">{isFa ? "کل وعده‌ها" : "Logged"}</span>
                <span className="text-xl font-bold leading-none">
                  {formatNumber(allHistoryItems.length, isFa)}
                </span>
                <span className="text-[10px] text-white/65">{isFa ? "مورد" : "entries"}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          2. FULL-BLEED 4-COLUMN HAIRLINE METRIC SPECIMEN STRIP
          ==================================================================== */}
      <section className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-b border-[var(--ns-border)] bg-[var(--ns-surface)]">
        {/* Selected Date Calories */}
        <div className="ns-diary-stat p-6 sm:p-8 flex flex-col justify-between gap-4 border-b sm:border-b-0 sm:border-e border-[var(--ns-border)]">
          <div className="flex items-center justify-between text-xs text-[var(--ns-ink-secondary)]">
            <span>{selectedDate === "all" ? (isFa ? "مجموع کل کالری" : "Total calories") : (isFa ? "کالری روز انتخابی" : "Day calories")}</span>
            <span className="font-bold text-[var(--ns-accent)] tabular-nums">{formatNumber(calPercent, isFa)}%</span>
          </div>
          <div className="text-3xl sm:text-4xl font-extrabold text-[var(--ns-ink)] tabular-nums leading-none tracking-tight">
            {formatNumber(dailyTotals.calories, isFa)}
            <span className="text-xs font-medium text-[var(--ns-ink-tertiary)] ms-1.5">kcal</span>
          </div>
          <div className="w-full h-1.5 bg-[var(--ns-border)] overflow-hidden">
            <div
              className="h-full w-full bg-[var(--ns-accent)] origin-left rtl:origin-right transition-transform duration-500"
              style={{ transform: `scaleX(${calPercent / 100})` }}
            />
          </div>
        </div>

        {/* Macros Split */}
        <div className="ns-diary-stat p-6 sm:p-8 flex flex-col justify-between gap-3 border-b lg:border-b-0 lg:border-e border-[var(--ns-border)]">
          <span className="text-xs text-[var(--ns-ink-secondary)]">{isFa ? "تراز درشت‌مغذی‌ها" : "Nutrient balance"}</span>
          <div className="flex flex-col gap-2 text-xs tabular-nums">
            <div className="flex justify-between items-center">
              <span className="inline-flex items-center gap-2 text-[var(--ns-ink-secondary)]">
                <span className="w-2 h-2 bg-[var(--ns-cobalt)]" />
                <span>{isFa ? "پروتئین" : "Protein"}</span>
              </span>
              <span className="font-bold text-[var(--ns-ink)]">{formatMacroRatio(dailyTotals.protein, proteinGoal, isFa)}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="inline-flex items-center gap-2 text-[var(--ns-ink-secondary)]">
                <span className="w-2 h-2 bg-[var(--ns-saffron)]" />
                <span>{isFa ? "کربوهیدرات" : "Carbs"}</span>
              </span>
              <span className="font-bold text-[var(--ns-ink)]">{formatMacroRatio(dailyTotals.carbs, carbsGoal, isFa)}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="inline-flex items-center gap-2 text-[var(--ns-ink-secondary)]">
                <span className="w-2 h-2 bg-[var(--ns-ruby)]" />
                <span>{isFa ? "چربی" : "Fat"}</span>
              </span>
              <span className="font-bold text-[var(--ns-ink)]">{formatMacroRatio(dailyTotals.fat, fatGoal, isFa)}</span>
            </div>
          </div>
        </div>

        {/* Spend */}
        <div className="ns-diary-stat p-6 sm:p-8 flex flex-col justify-between gap-4 border-b sm:border-b-0 sm:border-e border-[var(--ns-border)]">
          <div className="flex items-center justify-between text-xs text-[var(--ns-ink-secondary)]">
            <span>{isFa ? "هزینه وعده‌ها" : "Meal spend"}</span>
            <span className="font-bold text-[var(--ns-emerald)] tabular-nums">{formatNumber(budgetPercent, isFa)}%</span>
          </div>
          <div className="text-3xl sm:text-4xl font-extrabold text-[var(--ns-ink)] tabular-nums leading-none tracking-tight truncate">
            {userProfile.hidePrices
              ? isFa ? "فقط کالری" : "Hidden"
              : formatPriceDisplay(dailyTotals.costTomanTotal, dailyTotals.costUSDTotal, userProfile)}
          </div>
          <div className="w-full h-1.5 bg-[var(--ns-border)] overflow-hidden">
            <div
              className="h-full w-full origin-left rtl:origin-right transition-transform duration-500"
              style={{
                backgroundColor: budgetPercent > 100 ? "var(--ns-saffron)" : "var(--ns-emerald)",
                transform: `scaleX(${budgetPercent / 100})`
              }}
            />
          </div>
        </div>

        {/* Sodium */}
        <div className="ns-diary-stat p-6 sm:p-8 flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between text-xs text-[var(--ns-ink-secondary)]">
            <span>{isFa ? "سقف سدیم" : "Sodium limit"}</span>
            <span className="font-bold text-[var(--ns-ink)] tabular-nums">{formatNumber(sodiumPercent, isFa)}%</span>
          </div>
          <div className="text-3xl sm:text-4xl font-extrabold text-[var(--ns-ink)] tabular-nums leading-none tracking-tight">
            {formatNumber(dailyTotals.sodium, isFa)}
            <span className="text-xs font-medium text-[var(--ns-ink-tertiary)] ms-1.5">mg</span>
          </div>
          <div className="w-full h-1.5 bg-[var(--ns-border)] overflow-hidden">
            <div
              className="h-full w-full origin-left rtl:origin-right transition-transform duration-500"
              style={{
                backgroundColor: sodiumPercent > 100 ? "var(--ns-ruby)" : "var(--ns-saffron)",
                transform: `scaleX(${sodiumPercent / 100})`
              }}
            />
          </div>
        </div>
      </section>

      {/* ====================================================================
          3. FULL-BLEED HISTOGRAM STUDIO BAND
          ==================================================================== */}
      <section className="w-full px-5 sm:px-8 lg:px-12 py-10 sm:py-12 border-b border-[var(--ns-border)] bg-[var(--ns-bg)] flex flex-col gap-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[var(--ns-border)] pb-4">
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl tracking-tight text-[var(--ns-ink)]">
            {histogramMode === "water"
              ? isFa ? "نمودار مصرف آب" : "Water intake"
              : isFa ? "نمودار دریافت کالری" : "Calorie intake"}
          </h2>

          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-1">
              {(
                [
                  { id: "daily" as const, label: isFa ? "کالری" : "Calories" },
                  { id: "water" as const, label: isFa ? "آب" : "Water" }
                ]
              ).map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setHistogramMode(m.id)}
                  className={`px-3 py-1.5 text-xs sm:text-sm font-medium border-b-2 transition-colors cursor-pointer ${
                    histogramMode === m.id
                      ? "border-[var(--ns-accent)] text-[var(--ns-ink)] font-bold"
                      : "border-transparent text-[var(--ns-ink-secondary)] hover:text-[var(--ns-ink)]"
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>

            <div className="inline-flex border border-[var(--ns-border)] rounded-[3px] p-0.5">
              {([7, 14] as const).map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setHistogramRangeDays(d)}
                  className={`px-3 py-1 text-xs font-semibold rounded-[2px] cursor-pointer transition-colors ${
                    histogramRangeDays === d
                      ? "bg-[var(--ns-ink)] text-[var(--ns-surface)]"
                      : "text-[var(--ns-ink-secondary)] hover:text-[var(--ns-ink)]"
                  }`}
                >
                  {isFa ? `${formatNumber(d, true)} روز` : `${d}D`}
                </button>
              ))}
            </div>
          </div>
        </div>

        <AppleHistogram
          mode={histogramMode}
          bars={activeBars}
          goalValue={activeGoalValue}
          goalLabel={activeGoalLabel}
          unit={activeUnit}
          selectedDate={selectedDate}
          onSelectDate={onSelectDate}
          onGoToScanner={onGoToScanner}
          isFa={isFa}
          rangeDays={histogramRangeDays}
        />
      </section>

      {/* ====================================================================
          4. FULL-BLEED LOGGED MEALS LEDGER
          ==================================================================== */}
      <section className="w-full px-5 sm:px-8 lg:px-12 py-10 sm:py-12 border-b border-[var(--ns-border)] bg-[var(--ns-surface)] flex flex-col gap-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[var(--ns-border)] pb-4">
          <div className="flex items-baseline gap-3">
            <h3 className="font-display font-extrabold text-2xl sm:text-3xl tracking-tight text-[var(--ns-ink)]">
              {selectedDate === "all"
                ? isFa ? "همه وعده‌ها" : "All meals"
                : isFa
                  ? `وعده‌های ${formatShortDateLabel(selectedDate, true)}`
                  : selectedDate === todayIso
                    ? "Today’s meals"
                    : selectedDate === getLocalIsoDate(1)
                      ? "Yesterday’s meals"
                      : `Meals on ${formatShortDateLabel(selectedDate, false)}`}
            </h3>
            <span className="font-display text-sm font-bold text-[var(--ns-accent)] tabular-nums">
              {formatNumber(filteredDiaryItems.length, isFa)}
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="relative flex-1 sm:w-64">
              <Search className="w-3.5 h-3.5 text-[var(--ns-ink-tertiary)] absolute left-3 rtl:left-auto rtl:right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <Input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={isFa ? "جستجو در وعده‌ها..." : "Search meals..."}
                className="h-9 pl-9 pr-8 text-xs"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="absolute right-2.5 rtl:right-auto rtl:left-2.5 top-1/2 -translate-y-1/2 text-[var(--ns-ink-tertiary)] hover:text-[var(--ns-ink)] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {filteredDiaryItems.length > 0 && !confirmingClear && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => setConfirmingClear(true)}
                className="h-9 px-3 text-xs text-red-500 border-red-500/30 hover:bg-red-500/10 hover:text-red-500 hover:border-red-500"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{isFa ? "پاکسازی" : "Clear"}</span>
              </Button>
            )}

            {confirmingClear && (
              <div className="flex items-center gap-1.5 border border-red-500/40 bg-red-500/10 px-2 py-1 rounded-[3px] text-xs">
                <button
                  type="button"
                  onClick={() => {
                    onClearLogs(selectedDate === "all" ? undefined : selectedDate);
                    setConfirmingClear(false);
                  }}
                  className="px-2 py-0.5 bg-red-600 text-white font-semibold rounded-[2px] cursor-pointer"
                >
                  {isFa ? "حذف" : "Confirm"}
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmingClear(false)}
                  className="px-2 py-0.5 text-[var(--ns-ink)] font-medium cursor-pointer"
                >
                  {isFa ? "انصراف" : "Cancel"}
                </button>
              </div>
            )}
          </div>
        </div>

        {filteredDiaryItems.length === 0 ? (
          <div className="py-16 text-center flex flex-col items-center justify-center border border-dashed border-[var(--ns-border-strong)] rounded-[4px]">
            <BookOpen className="w-7 h-7 text-[var(--ns-ink-tertiary)] mb-3" />
            <h4 className="font-display font-bold text-lg text-[var(--ns-ink)] mb-1">
              {isFa ? "هیچ وعده‌ای در این تاریخ ثبت نشده" : "No meals logged for this date"}
            </h4>
            <p className="text-xs text-[var(--ns-ink-secondary)] max-w-sm mb-6">
              {isFa
                ? "می‌توانید با دوربین وعده جدید را اسکن کرده یا آن را به صورت دستی ثبت کنید."
                : "Scan a dish with the camera or record a meal manually."}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Button onClick={onGoToScanner} className="h-11 px-6 rounded-[4px] text-xs font-bold">
                <Sparkles className="w-4 h-4" />
                <span>{isFa ? "رفتن به اسکنر" : "Open scanner"}</span>
              </Button>
              <Button variant="outline" onClick={() => setShowAddPastModal(true)} className="h-11 px-6 rounded-[4px] text-xs font-semibold">
                <Plus className="w-4 h-4" />
                <span>{isFa ? "ثبت دستی" : "Add manually"}</span>
              </Button>
            </div>
          </div>
        ) : (
          <div className="ns-meal-ledger w-full border-t border-[var(--ns-border)]">
            {/* Desktop column header strip */}
            <div className="hidden md:grid grid-cols-12 gap-4 px-3 py-2.5 text-[11px] font-semibold text-[var(--ns-ink-tertiary)] border-b border-[var(--ns-border)] bg-[var(--ns-bg)]">
              <span className="col-span-5">{isFa ? "وعده غذایی" : "Meal"}</span>
              <span className="col-span-3">{isFa ? "درشت‌مغذی‌ها" : "Macros"}</span>
              <span className="col-span-2 text-end">{isFa ? "هزینه" : "Cost"}</span>
              <span className="col-span-2 text-end">{isFa ? "کالری" : "Energy"}</span>
            </div>

            {filteredDiaryItems.map((item, idx) => {
              const itemDate = item.entryDate || todayIso;
              return (
                <div
                  key={item.id}
                  className="ns-meal-row group py-4 sm:py-5 px-2 sm:px-3 border-b border-[var(--ns-border)] grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4 items-center hover:bg-[var(--ns-bg)] transition-colors"
                >
                  {/* Meal info */}
                  <div className="md:col-span-5 flex items-center gap-3.5 min-w-0">
                    <span className="w-7 h-7 bg-[var(--ns-surface-secondary)] group-hover:bg-[var(--ns-accent)] group-hover:text-white text-[11px] font-bold text-[var(--ns-ink-secondary)] flex items-center justify-center tabular-nums shrink-0 transition-colors">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <div className="min-w-0">
                      <h4 className="font-bold text-sm sm:text-base text-[var(--ns-ink)] truncate leading-snug">
                        {item.productName}
                      </h4>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 text-[11px] text-[var(--ns-ink-secondary)] mt-0.5">
                        <span className="font-medium text-[var(--ns-ink)]">{formatShortDateLabel(itemDate, isFa)}</span>
                        <span className="inline-flex items-center gap-1 tabular-nums">
                          <Clock className="w-3 h-3 text-[var(--ns-ink-tertiary)]" />
                          <span>{item.loggedAt}</span>
                        </span>
                        <span className="text-[var(--ns-ink-tertiary)]">{item.servingSizeText}</span>
                      </div>
                    </div>
                  </div>

                  {/* Macro pills aligned */}
                  <div className="md:col-span-3 flex items-center gap-3 text-xs tabular-nums ps-10 md:ps-0">
                    <span className="inline-flex items-center gap-1 text-[var(--ns-ink-secondary)]">
                      <span className="w-1.5 h-1.5 bg-[var(--ns-cobalt)]" />
                      <strong className="text-[var(--ns-ink)]">{formatNumber(item.proteinTotal, isFa, 0)}g</strong>
                    </span>
                    <span className="inline-flex items-center gap-1 text-[var(--ns-ink-secondary)]">
                      <span className="w-1.5 h-1.5 bg-[var(--ns-saffron)]" />
                      <strong className="text-[var(--ns-ink)]">{formatNumber(item.carbsTotal, isFa, 0)}g</strong>
                    </span>
                    <span className="inline-flex items-center gap-1 text-[var(--ns-ink-secondary)]">
                      <span className="w-1.5 h-1.5 bg-[var(--ns-ruby)]" />
                      <strong className="text-[var(--ns-ink)]">{formatNumber(item.fatTotal, isFa, 0)}g</strong>
                    </span>
                  </div>

                  {/* Cost */}
                  <div className="hidden md:flex md:col-span-2 justify-end text-xs font-semibold text-[var(--ns-ink-secondary)] tabular-nums">
                    {item.priceToman || item.priceUSD
                      ? formatPriceDisplay(item.priceToman, item.priceUSD, userProfile)
                      : "—"}
                  </div>

                  {/* Calories & Delete */}
                  <div className="md:col-span-2 flex items-center justify-between md:justify-end gap-3 ps-10 md:ps-0">
                    <span className="md:hidden text-xs font-semibold text-[var(--ns-ink-secondary)] tabular-nums">
                      {item.priceToman || item.priceUSD
                        ? formatPriceDisplay(item.priceToman, item.priceUSD, userProfile)
                        : ""}
                    </span>
                    <div className="flex items-center gap-2.5">
                      <span className="text-base sm:text-lg font-extrabold text-[var(--ns-accent)] tabular-nums">
                        {formatNumber(item.caloriesTotal, isFa)}
                        <span className="text-[10px] font-medium text-[var(--ns-ink-tertiary)] ms-1">kcal</span>
                      </span>
                      <button
                        type="button"
                        onClick={() => onDeleteLogItem(item.id)}
                        aria-label={isFa ? `حذف ${item.productName}` : `Delete ${item.productName}`}
                        className="w-8 h-8 rounded-[3px] flex items-center justify-center text-[var(--ns-ink-tertiary)] hover:text-red-500 hover:bg-red-500/10 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Modals */}
      <MealDrawerModal
        isOpen={showAddPastModal}
        onClose={() => setShowAddPastModal(false)}
        onSubmit={handleManualSubmit}
        isFa={isFa}
        manualDate={manualDate}
        setManualDate={setManualDate}
        manualTime={manualTime}
        setManualTime={setManualTime}
        manualProductName={manualProductName}
        setManualProductName={setManualProductName}
        manualBrand={manualBrand}
        setManualBrand={setManualBrand}
        manualCalories={manualCalories}
        setManualCalories={setManualCalories}
        manualProtein={manualProtein}
        setManualProtein={setManualProtein}
        manualCarbs={manualCarbs}
        setManualCarbs={setManualCarbs}
        manualFat={manualFat}
        setManualFat={setManualFat}
        manualSodium={manualSodium}
        setManualSodium={setManualSodium}
        manualServingSize={manualServingSize}
        setManualServingSize={setManualServingSize}
        manualPriceToman={manualPriceToman}
        setManualPriceToman={setManualPriceToman}
      />

      {showScanHistoryModal && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
        >
          <div className="fixed inset-0" onClick={() => setShowScanHistoryModal(false)} />
          <div className="relative z-10 w-full max-w-2xl max-h-[85dvh] flex flex-col bg-[var(--ns-surface)] border border-[var(--ns-border-strong)] rounded-[4px] overflow-hidden shadow-2xl">
            <div className="grid grid-cols-1 sm:grid-cols-12 border-b border-[var(--ns-border)] shrink-0">
              <div className="sm:col-span-8 p-5 sm:p-6 flex flex-col gap-1">
                <span className="text-xs font-semibold text-[var(--ns-accent)]">
                  {isFa ? "افزودن سریع" : "Quick log"}
                </span>
                <h3 className="font-display font-extrabold text-2xl text-[var(--ns-ink)]">
                  {isFa ? "سوابق اسکن" : "Scan history"}
                </h3>
                <p className="text-xs text-[var(--ns-ink-secondary)]">
                  {isFa
                    ? `افزودن مستقیم به تاریخ ${formatShortDateLabel(scanHistoryTargetDate, true)}`
                    : `Logging directly to ${formatShortDateLabel(scanHistoryTargetDate, false)}`}
                </p>
              </div>
              <div className="sm:col-span-4 ns-cobalt-slab p-5 sm:p-6 flex sm:flex-col justify-between items-center sm:items-start text-white">
                <span className="relative z-10 text-xs text-white/75">{isFa ? "تعداد" : "Saved scans"}</span>
                <span className="relative z-10 text-3xl font-extrabold tabular-nums">{formatNumber(recentScans.length, isFa)}</span>
                <button
                  onClick={() => setShowScanHistoryModal(false)}
                  type="button"
                  aria-label={isFa ? "بستن" : "Close"}
                  className="sm:absolute top-3.5 end-3.5 z-20 w-8 h-8 rounded-[3px] flex items-center justify-center bg-[var(--ns-surface)] text-[var(--ns-ink)] border border-[var(--ns-border-strong)] hover:bg-[var(--ns-ink)] hover:text-[var(--ns-surface)] cursor-pointer transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="overflow-y-auto divide-y divide-[var(--ns-border)]">
              {recentScans.map((item) => {
                const id = item.id || item.productName;
                const isJustAdded = loggedScanHistoryId === id;
                return (
                  <div key={id} className="p-4 sm:px-6 flex items-center justify-between gap-3 hover:bg-[var(--ns-bg)] transition-colors">
                    <div className="min-w-0">
                      <h4 className="font-bold text-sm text-[var(--ns-ink)] truncate">
                        {item.productName}
                      </h4>
                      <span className="text-xs text-[var(--ns-ink-secondary)] tabular-nums">
                        {formatNumber(item.calories, isFa)} kcal — {item.servingSize}
                      </span>
                    </div>
                    <Button
                      size="sm"
                      onClick={() => handleQuickAddScan(item)}
                      className="h-9 px-4 rounded-[3px] text-xs font-bold shrink-0"
                      style={isJustAdded ? { backgroundColor: "var(--ns-emerald)", color: "#fff" } : undefined}
                    >
                      {isJustAdded ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                      <span>{isJustAdded ? (isFa ? "ثبت شد" : "Added") : (isFa ? "افزودن" : "Add")}</span>
                    </Button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DiaryConsoleView;
