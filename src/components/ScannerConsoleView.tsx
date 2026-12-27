import React, { useState, useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  Camera,
  Upload,
  AlertTriangle,
  X,
  Plus,
  Check,
  Utensils,
  Activity,
  History,
  Clock,
  Search
} from "./icons";
import { ScannedLabel, UserProfile, NotFoodState, ModelsBusyState } from "../types";
import { WORLD_FOODS, WorldFood, getLocalizedWorldFood } from "../worldFoods";
import { TRANSLATIONS } from "../translations";
import { CyberPresetDish } from "../App";
import { RecommendedDish, getDailyRecommendedDish } from "../recommendedDishes";
import { formatNumber, formatPriceDisplay } from "../utils/formatters";
import { FoodSkeleton } from "./apple/FoodSkeleton";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";

const HERO_PHRASES_EN: [string, string, string][] = [
  ["SCAN ANY", "PLATE IN", "ONE FRAME."],
  ["DECODE", "LABELS IN", "SECONDS."],
  ["TRACK ALL", "MACROS", "CLEARLY."],
  ["KNOW YOUR", "FUEL AT A", "GLANCE."]
];

const HERO_PHRASES_FA: [string, string, string][] = [
  ["هر بشقاب.", "هر برچسب.", "در یک نگاه."],
  ["تحلیل دقیق", "ارزش غذایی", "در لحظه."],
  ["پایش ساده", "درشت‌مغذی", "هر روز."],
  ["کالری و قیمت", "هر وعده", "روشن و دقیق."]
];

gsap.registerPlugin(useGSAP, ScrollTrigger);

interface ScannerConsoleViewProps {
  userProfile: UserProfile;
  useRealCamera: boolean;
  isScanning: boolean;
  scanError: string | null;
  notFoodState?: NotFoodState | null;
  modelsBusyState?: ModelsBusyState | null;
  onDismissNotFood?: () => void;
  onDismissModelsBusy?: () => void;
  videoRef: React.RefObject<HTMLVideoElement | null>;
  recentScans: ScannedLabel[];
  telemetrySlot?: React.ReactNode;
  onStartCamera: () => void;
  onStopCamera: () => void;
  onCaptureSnapshot: () => void;
  onFileUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onSelectCyberDish: (dish: CyberPresetDish) => void;
  onSelectWorldFood: (food: WorldFood) => void;
  onLogRecommendedDish?: (dish?: RecommendedDish) => void;
  onSelectRecentScan: (item: ScannedLabel) => void;
  onQuickLogRecentScan: (item: ScannedLabel) => void;
  onClearRecentScans: () => void;
  onRemoveRecentScan?: (idOrName: string) => void;
}

export const ScannerConsoleView: React.FC<ScannerConsoleViewProps> = ({
  userProfile,
  useRealCamera,
  isScanning,
  scanError,
  modelsBusyState,
  onDismissModelsBusy,
  videoRef,
  recentScans,
  telemetrySlot,
  onStartCamera,
  onStopCamera,
  onCaptureSnapshot,
  onFileUpload,
  onSelectCyberDish,
  onSelectWorldFood,
  onLogRecommendedDish,
  onSelectRecentScan,
  onQuickLogRecentScan
}) => {
  const currentLang = userProfile.language || "en";
  const isFa = currentLang === "fa";
  const t = TRANSLATIONS[currentLang] || TRANSLATIONS.en;

  const [worldCategory, setWorldCategory] = useState<string>("all");
  const [isCategorySwitching, setIsCategorySwitching] = useState<boolean>(false);
  const [justLogged, setJustLogged] = useState<boolean>(false);
  const [loggedRecentId, setLoggedRecentId] = useState<string | null>(null);
  const [historySearch, setHistorySearch] = useState<string>("");
  const [phraseIndex, setPhraseIndex] = useState<number>(0);
  const [isExitingPhrase, setIsExitingPhrase] = useState<boolean>(false);

  const viewRef = useRef<HTMLDivElement | null>(null);
  const swapTimerRef = useRef<number | null>(null);
  const phrases = isFa ? HERO_PHRASES_FA : HERO_PHRASES_EN;
  const currentPhrase = phrases[phraseIndex % phrases.length];

  const triggerPhraseSwap = (nextIdx: number) => {
    if (nextIdx === phraseIndex) return;
    if (swapTimerRef.current) window.clearTimeout(swapTimerRef.current);
    setIsExitingPhrase(true);
    swapTimerRef.current = window.setTimeout(() => {
      setPhraseIndex(nextIdx);
      setIsExitingPhrase(false);
    }, 300);
  };

  // Auto-cycle hero headline smoothly via CSS mask slide swap
  useEffect(() => {
    if (useRealCamera) return;
    const timer = window.setInterval(() => {
      if (swapTimerRef.current) window.clearTimeout(swapTimerRef.current);
      setIsExitingPhrase(true);
      swapTimerRef.current = window.setTimeout(() => {
        setPhraseIndex((prev) => (prev + 1) % phrases.length);
        setIsExitingPhrase(false);
      }, 300);
    }, 3600);

    return () => {
      window.clearInterval(timer);
      if (swapTimerRef.current) window.clearTimeout(swapTimerRef.current);
    };
  }, [useRealCamera, phraseIndex, phrases.length]);

  const handleSelectPhrase = (targetIdx: number) => {
    triggerPhraseSwap(targetIdx);
  };

  const todayRecommendedDish = getDailyRecommendedDish(new Date(), 0);
  const marqueeFoods = WORLD_FOODS.slice(0, 10);

  // Orchestrated GSAP motion: mask reveal + scroll reveals
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add({ reduceMotion: "(prefers-reduced-motion: reduce)" }, (ctx) => {
        if (ctx.conditions?.reduceMotion) return;

        // 1. Hero metadata & cobalt slab entrance (headline animates via .ns-swap-line)
        const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
        tl.from(
          ".ns-hero-meta",
          { y: 18, autoAlpha: 0, duration: 0.55, stagger: 0.07, clearProps: "transform,opacity,visibility" }
        ).from(
          ".ns-hero-slab-col",
          { xPercent: isFa ? -6 : 6, autoAlpha: 0, duration: 0.7, ease: "power3.out", clearProps: "transform,opacity,visibility" },
          "-=0.45"
        );

        // 2. Scroll-triggered entrance for Featured Plate Specimen Matrix
        gsap.from(".ns-specimen-section > *", {
          y: 22,
          autoAlpha: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform,opacity,visibility",
          scrollTrigger: {
            trigger: ".ns-specimen-section",
            start: "top 88%",
            once: true
          }
        });

        // 3. Staggered reveal for World Dish Index tiles on scroll
        gsap.from(".ns-dish-tile", {
          y: 16,
          autoAlpha: 0,
          duration: 0.5,
          stagger: { amount: 0.32, from: "start" },
          ease: "power2.out",
          clearProps: "transform,opacity,visibility",
          scrollTrigger: {
            trigger: ".ns-dish-grid",
            start: "top 90%",
            once: true
          }
        });
      });

      return () => mm.revert();
    },
    { scope: viewRef, dependencies: [isFa], revertOnUpdate: true }
  );

  const handleQuickLogRecent = (item: ScannedLabel) => {
    onQuickLogRecentScan(item);
    const id = item.id || item.productName;
    setLoggedRecentId(id);
    setTimeout(() => {
      setLoggedRecentId((curr) => (curr === id ? null : curr));
    }, 2500);
  };

  const handleLogRecommended = () => {
    if (onLogRecommendedDish) {
      onLogRecommendedDish(todayRecommendedDish);
      setJustLogged(true);
      setTimeout(() => setJustLogged(false), 2500);
    }
  };

  const handleOpenRecommendedDetails = () => {
    const dishAdapter: CyberPresetDish = {
      refId: todayRecommendedDish.refId,
      nameFa: todayRecommendedDish.nameFa,
      nameEn: todayRecommendedDish.nameEn,
      calories: todayRecommendedDish.calories,
      priceToman: todayRecommendedDish.priceToman,
      priceUSD: todayRecommendedDish.priceUSD,
      protein: todayRecommendedDish.protein,
      carbs: todayRecommendedDish.carbs,
      fat: todayRecommendedDish.fat,
      sodium: todayRecommendedDish.sodium,
      origin: isFa ? todayRecommendedDish.originFa : todayRecommendedDish.originEn,
      servingSize: isFa ? todayRecommendedDish.servingSizeFa : todayRecommendedDish.servingSizeEn,
      ingredients: isFa ? todayRecommendedDish.ingredientsFa : todayRecommendedDish.ingredientsEn,
      summaryFa: todayRecommendedDish.descFa,
      summaryEn: todayRecommendedDish.descEn
    };
    onSelectCyberDish(dishAdapter);
  };

  const handleSelectCategory = (catId: string) => {
    if (catId === worldCategory) return;
    setIsCategorySwitching(true);
    setWorldCategory(catId);
    setTimeout(() => setIsCategorySwitching(false), 140);
  };

  const filteredRecentScans = recentScans.filter((item) => {
    if (!historySearch.trim()) return true;
    const q = historySearch.toLowerCase();
    return (
      item.productName.toLowerCase().includes(q) ||
      (item.brand && item.brand.toLowerCase().includes(q)) ||
      (item.cuisine && item.cuisine.toLowerCase().includes(q))
    );
  });

  const filteredFoods = WORLD_FOODS.filter((food) => {
    if (worldCategory === "all") return true;
    return food.region === worldCategory;
  });

  return (
    <div ref={viewRef} className="w-full flex flex-col select-none">
      {/* ====================================================================
          1. FULL-BLEED MONUMENTAL SPLIT HERO (60% SCANNER / 40% COBALT SLAB)
          ==================================================================== */}
      <section className="w-full grid grid-cols-1 lg:grid-cols-12 border-b border-[var(--ns-border)]">
        {/* LEFT 7 COLS: Monumental Editorial Command & Live Camera */}
        <div className="lg:col-span-7 bg-[var(--ns-bg)] px-5 sm:px-8 lg:px-12 py-10 sm:py-14 lg:py-16 flex flex-col justify-between gap-10 lg:border-e border-[var(--ns-border)] min-h-[420px] lg:min-h-[540px]">
          {!useRealCamera ? (
            <>
              <div className="flex flex-col gap-5">
                <h1
                  aria-live="polite"
                  className="font-display font-extrabold text-[var(--ns-ink)] tracking-tight leading-[0.94] text-[clamp(2.4rem,5.2vw,4.6rem)]"
                >
                  {currentPhrase.map((line, lineIdx) => (
                    <span key={`${phraseIndex}-${lineIdx}`} className="ns-reveal-mask py-0.5">
                      <span
                        className={`block sm:whitespace-nowrap ${lineIdx === 2 ? "text-[var(--ns-accent)]" : ""} ${
                          isExitingPhrase ? "ns-line-exit" : "ns-line-enter"
                        }`}
                        style={{ animationDelay: `${lineIdx * 55}ms` }}
                      >
                        {line}
                      </span>
                    </span>
                  ))}
                </h1>

                {/* Subtle hairline phrase switcher ticks */}
                <div className="flex items-center gap-1.5" role="tablist" aria-label={isFa ? "انتخاب پیام" : "Hero statement"}>
                  {phrases.map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      role="tab"
                      aria-selected={i === phraseIndex}
                      aria-label={`${isFa ? "عبارت" : "Headline"} ${i + 1}`}
                      onClick={() => handleSelectPhrase(i)}
                      className={`h-[3px] transition-all duration-300 cursor-pointer outline-none focus-visible:ring-1 focus-visible:ring-[var(--ns-accent)] focus-visible:ring-offset-2 ${
                        i === phraseIndex
                          ? "w-10 bg-[var(--ns-accent)]"
                          : "w-4 bg-[var(--ns-border-strong)] hover:bg-[var(--ns-ink)]"
                      }`}
                    />
                  ))}
                </div>

                <p className="ns-hero-meta text-sm sm:text-base text-[var(--ns-ink-secondary)] max-w-[46ch] leading-relaxed">
                  {isFa
                    ? "دوربین را به سمت غذا یا جدول ارزش غذایی بگیرید تا کالری، درشت‌مغذی‌ها و برآورد قیمت بلافاصله محاسبه شود."
                    : "Aim your camera at a cooked meal or nutrition label to compute calories, macros, sodium, and market cost immediately."}
                </p>
              </div>

              <div className="ns-hero-meta flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                <Button
                  size="lg"
                  onClick={onStartCamera}
                  aria-label={isFa ? "اسکن با دوربین" : "Launch camera"}
                  className="h-14 px-8 text-sm sm:text-base font-bold rounded-[4px]"
                >
                  <Camera className="w-5 h-5 stroke-[2.2]" />
                  <span>{isFa ? "باز کردن دوربین" : "Launch camera"}</span>
                </Button>

                <Button
                  variant="outline"
                  size="lg"
                  asChild
                  className="h-14 px-8 text-sm sm:text-base font-semibold rounded-[4px] cursor-pointer"
                >
                  <label aria-label={isFa ? "بارگذاری عکس غذا" : "Upload photo"}>
                    <Upload className="w-5 h-5 stroke-[2]" />
                    <span>{isFa ? "بارگذاری تصویر" : "Upload photo"}</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={onFileUpload}
                    />
                  </label>
                </Button>
              </div>
            </>
          ) : (
            <div className="w-full flex flex-col border border-[var(--ns-border-strong)] bg-[#07090f] overflow-hidden">
              {/* Top Instrument Strip */}
              <div className="px-4 py-2.5 bg-[#0b0f1a] border-b border-white/10 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-xs font-medium text-white/85">
                  <span className="w-2 h-2 bg-[#3d6bff] animate-pulse" />
                  <span>{isFa ? "نمای زنده دوربین" : "Live viewfinder"}</span>
                </div>
                <span className="text-[11px] text-white/50 hidden sm:inline">
                  {isFa ? "بشقاب یا برچسب را در مرکز قرار دهید" : "Center plate or nutrition label"}
                </span>
                <button
                  type="button"
                  onClick={onStopCamera}
                  aria-label={isFa ? "بستن دوربین" : "Close camera"}
                  className="w-7 h-7 flex items-center justify-center border border-white/15 text-white/75 hover:bg-white hover:text-[#07090f] transition-colors cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Clean Unobstructed Viewport */}
              <div className="relative aspect-[4/3] w-full bg-black overflow-hidden">
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  className="w-full h-full object-cover"
                />

                {/* Subtle rule-of-thirds hairline grid */}
                <div aria-hidden="true" className="absolute inset-0 pointer-events-none grid grid-cols-3 grid-rows-3">
                  <div className="border-e border-b border-white/10" />
                  <div className="border-e border-b border-white/10" />
                  <div className="border-b border-white/10" />
                  <div className="border-e border-b border-white/10" />
                  <div className="border-e border-b border-white/10" />
                  <div className="border-b border-white/10" />
                  <div className="border-e border-white/10" />
                  <div className="border-e border-white/10" />
                  <div />
                </div>

                {/* Minimal center focus crosshair */}
                <div aria-hidden="true" className="absolute inset-0 pointer-events-none flex items-center justify-center">
                  <div className="relative w-7 h-7">
                    <span className="absolute top-1/2 inset-x-0 h-px bg-white/55 -translate-y-1/2" />
                    <span className="absolute left-1/2 inset-y-0 w-px bg-white/55 -translate-x-1/2" />
                  </div>
                </div>

                {/* Soft edge vignette for focus */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 pointer-events-none"
                  style={{ boxShadow: "inset 0 0 80px rgba(7, 9, 15, 0.45)" }}
                />
              </div>

              {/* Bottom Tactile Hardware Shutter Bar */}
              <div className="px-5 py-4 bg-[#0b0f1a] border-t border-white/10 grid grid-cols-3 items-center gap-3">
                {/* Left: Switch to Upload */}
                <div className="flex justify-start">
                  <label
                    aria-label={isFa ? "بارگذاری تصویر" : "Upload photo"}
                    className="h-10 px-3.5 border border-white/15 text-xs font-medium text-white/85 hover:border-white/50 hover:text-white inline-flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    <Upload className="w-3.5 h-3.5" />
                    <span className="hidden xs:inline">{isFa ? "آپلود" : "Upload"}</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={onFileUpload}
                    />
                  </label>
                </div>

                {/* Center: Tactile Shutter Trigger */}
                <div className="flex justify-center">
                  <button
                    type="button"
                    onClick={onCaptureSnapshot}
                    disabled={isScanning}
                    aria-label={isFa ? "ثبت تصویر" : "Capture photo"}
                    className="group w-14 h-14 border-2 border-white p-1 flex items-center justify-center cursor-pointer disabled:opacity-40 transition-transform active:scale-95"
                  >
                    <span className="w-full h-full bg-white group-hover:bg-[#3d6bff] transition-colors flex items-center justify-center">
                      <Camera className="w-5 h-5 text-[#07090f] group-hover:text-white transition-colors" />
                    </span>
                  </button>
                </div>

                {/* Right: Cancel */}
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={onStopCamera}
                    className="h-10 px-3.5 text-xs font-semibold text-white/70 hover:text-white transition-colors cursor-pointer"
                  >
                    {isFa ? "انصراف" : "Cancel"}
                  </button>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* RIGHT 5 COLS: Solid Klein Ultramarine Daily Telemetry Slab */}
        <div className="lg:col-span-5 ns-hero-slab-col flex">
          {telemetrySlot}
        </div>
      </section>

      {/* ====================================================================
          2. FULL-BLEED INFINITE AUTO-SLIDING DISH CAROUSEL
          ==================================================================== */}
      <div className="ns-marquee-shell w-full border-b border-[var(--ns-border)] bg-[var(--ns-surface)] overflow-hidden py-3.5">
        <div className="ns-marquee-track items-center">
          {[...marqueeFoods, ...marqueeFoods].map((rawFood, idx) => {
            const food = getLocalizedWorldFood(rawFood, currentLang);
            return (
              <button
                key={`${rawFood.id}-${idx}`}
                type="button"
                onClick={() => onSelectWorldFood(rawFood)}
                className="inline-flex items-center gap-3 px-6 text-sm font-medium text-[var(--ns-ink)] hover:text-[var(--ns-accent)] transition-colors whitespace-nowrap cursor-pointer border-e border-[var(--ns-border)]"
              >
                <span className="font-display font-bold">{food.name}</span>
                <span className="text-xs text-[var(--ns-ink-tertiary)] tabular-nums">
                  {isFa ? `${formatNumber(food.calories, true)} کالری` : `${food.calories} kcal`}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ====================================================================
          3. ASYMMETRIC FEATURED PLATE & SPECIMEN MATRIX
          ==================================================================== */}
      <section className="ns-specimen-section w-full grid grid-cols-1 lg:grid-cols-12 border-b border-[var(--ns-border)] bg-[var(--ns-surface)]">
        {/* Editorial Left */}
        <div className="lg:col-span-7 px-5 sm:px-8 lg:px-12 py-10 sm:py-12 flex flex-col justify-between gap-6 lg:border-e border-[var(--ns-border)]">
          <div className="flex flex-col gap-2">
            <span className="text-xs font-semibold text-[var(--ns-accent)]">
              {isFa ? "پیشنهاد سرآشپز امروز" : "Featured plate today"}
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-[var(--ns-ink)] leading-[1.05]">
              {isFa ? todayRecommendedDish.nameFa : todayRecommendedDish.nameEn}
            </h2>
            <p className="text-sm text-[var(--ns-ink-secondary)] mt-1 max-w-[54ch] leading-relaxed">
              {isFa ? todayRecommendedDish.descFa : todayRecommendedDish.descEn}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Button
              size="lg"
              onClick={handleLogRecommended}
              aria-label={isFa ? "ثبت این وعده" : "Add this meal to diary"}
              className="h-12 px-7 text-sm font-semibold rounded-[4px]"
              style={justLogged ? { backgroundColor: "var(--ns-emerald)", color: "#fff" } : undefined}
            >
              {justLogged ? (
                <>
                  <Check className="w-4 h-4 stroke-[2.5]" />
                  <span>{isFa ? "ثبت شد" : "Added to diary"}</span>
                </>
              ) : (
                <>
                  <Plus className="w-4 h-4 stroke-[2.5]" />
                  <span>{isFa ? "ثبت در یادداشت" : "Log this meal"}</span>
                </>
              )}
            </Button>

            <Button
              variant="outline"
              size="lg"
              onClick={handleOpenRecommendedDetails}
              className="h-12 px-6 text-sm rounded-[4px]"
            >
              <Utensils className="w-4 h-4" />
              <span>{isFa ? "مشاهده مشخصات" : "Inspect facts"}</span>
            </Button>
          </div>
        </div>

        {/* Hairline Specimen Matrix Right */}
        <div className="lg:col-span-5 grid grid-cols-2 border-t lg:border-t-0 border-[var(--ns-border)]">
          <div className="p-6 sm:p-8 flex flex-col justify-between border-e border-b border-[var(--ns-border)]">
            <span className="text-xs text-[var(--ns-ink-secondary)]">
              {isFa ? "کالری" : "Calories"}
            </span>
            <div className="font-display text-4xl sm:text-5xl font-extrabold text-[var(--ns-accent)] tabular-nums leading-none mt-4">
              {formatNumber(todayRecommendedDish.calories, isFa)}
            </div>
            <span className="text-[11px] text-[var(--ns-ink-tertiary)] mt-1">
              {isFa ? "کیلوکالری" : "kcal / serving"}
            </span>
          </div>

          <div className="p-6 sm:p-8 flex flex-col justify-between border-b border-[var(--ns-border)]">
            <span className="text-xs text-[var(--ns-ink-secondary)]">
              {isFa ? "پروتئین" : "Protein"}
            </span>
            <div className="font-display text-4xl sm:text-5xl font-extrabold text-[var(--ns-ink)] tabular-nums leading-none mt-4">
              {formatNumber(todayRecommendedDish.protein, isFa)}
              <span className="text-xl font-medium text-[var(--ns-ink-tertiary)] ms-0.5">g</span>
            </div>
            <span className="text-[11px] text-[var(--ns-ink-tertiary)] mt-1">
              {isFa ? todayRecommendedDish.originFa : todayRecommendedDish.originEn}
            </span>
          </div>

          <div className="p-6 sm:p-8 flex flex-col justify-between border-e border-[var(--ns-border)]">
            <span className="text-xs text-[var(--ns-ink-secondary)]">
              {isFa ? "کربوهیدرات" : "Carbs"}
            </span>
            <div className="font-display text-4xl sm:text-5xl font-extrabold text-[var(--ns-ink)] tabular-nums leading-none mt-4">
              {formatNumber(todayRecommendedDish.carbs, isFa)}
              <span className="text-xl font-medium text-[var(--ns-ink-tertiary)] ms-0.5">g</span>
            </div>
            <span className="text-[11px] text-[var(--ns-ink-tertiary)] mt-1">
              {isFa ? "چربی:" : "Fat:"} {formatNumber(todayRecommendedDish.fat, isFa)}g
            </span>
          </div>

          <div className="p-6 sm:p-8 flex flex-col justify-between">
            <span className="text-xs text-[var(--ns-ink-secondary)]">
              {isFa ? "برآورد قیمت" : "Est. cost"}
            </span>
            <div className="font-display text-xl sm:text-2xl font-bold text-[var(--ns-ink)] tabular-nums leading-tight mt-4">
              {formatPriceDisplay(todayRecommendedDish.priceToman, todayRecommendedDish.priceUSD, userProfile)}
            </div>
            <span className="text-[11px] text-[var(--ns-ink-tertiary)] mt-1">
              {isFa ? todayRecommendedDish.servingSizeFa : todayRecommendedDish.servingSizeEn}
            </span>
          </div>
        </div>
      </section>

      {/* ====================================================================
          4. RECENT SCAN HISTORY (IF ANY)
          ==================================================================== */}
      {recentScans.length > 0 && (
        <section className="w-full px-5 sm:px-8 lg:px-12 py-10 border-b border-[var(--ns-border)] flex flex-col gap-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <History className="w-4 h-4 text-[var(--ns-accent)]" />
              <h3 className="font-display text-xl font-bold text-[var(--ns-ink)]">
                {isFa ? "تاریخچه اسکن‌ها" : "Recent scans"}
              </h3>
              <span className="text-xs px-2 py-0.5 rounded-[2px] bg-[var(--ns-surface-secondary)] text-[var(--ns-ink-secondary)] tabular-nums">
                {formatNumber(recentScans.length, isFa)}
              </span>
            </div>

            {recentScans.length >= 3 && (
              <div className="relative w-full sm:w-64">
                <Search className="w-4 h-4 text-[var(--ns-ink-tertiary)] absolute left-3 rtl:left-auto rtl:right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <Input
                  type="text"
                  value={historySearch}
                  onChange={(e) => setHistorySearch(e.target.value)}
                  placeholder={isFa ? "جستجو..." : "Filter scans..."}
                  className="h-9 pl-9 pr-3 text-xs"
                />
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-s border-[var(--ns-border)]">
            {filteredRecentScans.map((item) => {
              const id = item.id || item.productName;
              const isItemLogged = loggedRecentId === id;
              return (
                <div
                  key={id}
                  className="bg-[var(--ns-surface)] p-5 border-e border-b border-[var(--ns-border)] flex flex-col justify-between gap-4 hover:bg-[var(--ns-surface-elevated)] transition-colors"
                >
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center justify-between text-[11px] text-[var(--ns-ink-tertiary)]">
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        <span>{item.scannedAt || (isFa ? "امروز" : "Today")}</span>
                      </span>
                      {item.cuisine && <span>{item.cuisine}</span>}
                    </div>
                    <h4 className="font-display font-bold text-base text-[var(--ns-ink)] line-clamp-1 mt-1">
                      {item.productName}
                    </h4>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-3 border-t border-[var(--ns-border)]">
                    <span className="font-display font-bold text-base text-[var(--ns-accent)] tabular-nums">
                      {isFa ? `${formatNumber(item.calories, true)} کالری` : `${item.calories} kcal`}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <Button
                        size="sm"
                        onClick={() => handleQuickLogRecent(item)}
                        className="h-8 px-3 rounded-[3px] text-xs"
                        style={isItemLogged ? { backgroundColor: "var(--ns-emerald)", color: "#fff" } : undefined}
                      >
                        {isItemLogged ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                        <span>{isItemLogged ? (isFa ? "ثبت شد" : "Added") : (isFa ? "ثبت" : "Log")}</span>
                      </Button>
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => onSelectRecentScan(item)}
                        aria-label={isFa ? "جزئیات" : "Inspect"}
                        className="w-8 h-8 rounded-[3px]"
                      >
                        <Utensils className="w-3.5 h-3.5" />
                      </Button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* ====================================================================
          5. FULL-BLEED CURATED WORLD DISHES ARCHITECTURAL DIRECTORY
          ==================================================================== */}
      <section className="w-full px-5 sm:px-8 lg:px-12 py-12 flex flex-col gap-7">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 border-b border-[var(--ns-border)] pb-5">
          <div>
            <h3 className="font-display font-extrabold text-2xl sm:text-3xl lg:text-4xl tracking-tight text-[var(--ns-ink)]">
              {isFa ? "فهرست غذاهای جهان" : "World dish index"}
            </h3>
            <p className="text-xs sm:text-sm text-[var(--ns-ink-secondary)] mt-1">
              {isFa
                ? "برای مشاهده ارزش غذایی و ثبت سریع، روی هر غذا کلیک کنید."
                : "Select any dish below to inspect macro density and log a serving."}
            </p>
          </div>

          {/* Crisp Underline Filter Tabs */}
          <div className="flex items-center gap-1 overflow-x-auto no-scrollbar max-w-full">
            {[
              { id: "all", labelFa: "همه", labelEn: "All" },
              { id: "Asia", labelFa: "آسیا", labelEn: "Asia" },
              { id: "Europe", labelFa: "اروپا", labelEn: "Europe" },
              { id: "Americas", labelFa: "آمریکا", labelEn: "Americas" },
              { id: "Middle East", labelFa: "خاورمیانه", labelEn: "Middle East" },
              { id: "Africa", labelFa: "آفریقا", labelEn: "Africa" },
              { id: "Persian", labelFa: "ایرانی", labelEn: "Persian" }
            ].map((cat) => {
              const active = worldCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => handleSelectCategory(cat.id)}
                  type="button"
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium whitespace-nowrap border-b-2 transition-colors cursor-pointer ${
                    active
                      ? "border-[var(--ns-accent)] text-[var(--ns-ink)] font-bold"
                      : "border-transparent text-[var(--ns-ink-secondary)] hover:text-[var(--ns-ink)]"
                  }`}
                >
                  {isFa ? cat.labelFa : cat.labelEn}
                </button>
              );
            })}
          </div>
        </div>

        {/* Hairline-divided Architectural Grid (no floating bubble cards!) */}
        <div className="ns-dish-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-s border-[var(--ns-border)] bg-[var(--ns-surface)]">
          {isCategorySwitching ? (
            Array.from({ length: 6 }).map((_, idx) => (
              <div key={idx} className="p-6 border-e border-b border-[var(--ns-border)]">
                <FoodSkeleton />
              </div>
            ))
          ) : (
            filteredFoods.map((rawFood) => {
              const food = getLocalizedWorldFood(rawFood, currentLang);
              const isGradeA = food.healthScore >= 80;
              return (
                <button
                  key={food.id}
                  type="button"
                  onClick={() => onSelectWorldFood(rawFood)}
                  className="ns-dish-tile text-start p-5 sm:p-6 border-e border-b border-[var(--ns-border)] flex flex-col justify-between gap-6 group hover:bg-[var(--ns-accent)] hover:text-white transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--ns-accent)]"
                >
                  <div className="flex items-center justify-between gap-2 w-full">
                    <Badge
                      variant={isGradeA ? "success" : "carbs"}
                      className="rounded-[2px] group-hover:bg-white/20 group-hover:text-white"
                    >
                      {isGradeA ? "A" : "B"}
                    </Badge>
                    <span className="text-[11px] text-[var(--ns-ink-tertiary)] group-hover:text-white/80 truncate max-w-[160px]">
                      {food.origin}
                    </span>
                  </div>

                  <div className="flex flex-col gap-1">
                    <h4 className="font-display font-bold text-lg text-[var(--ns-ink)] group-hover:text-white leading-snug line-clamp-1">
                      {food.name}
                    </h4>
                  </div>

                  <div className="w-full pt-3 border-t border-[var(--ns-border)] group-hover:border-white/25 flex items-baseline justify-between gap-2 tabular-nums">
                    <span className="font-display font-extrabold text-xl text-[var(--ns-ink)] group-hover:text-white">
                      {formatNumber(food.calories, isFa)}
                      <span className="text-xs font-medium text-[var(--ns-ink-tertiary)] group-hover:text-white/75 ms-1">
                        {isFa ? "کالری" : "kcal"}
                      </span>
                    </span>
                    <span className="text-xs text-[var(--ns-ink-secondary)] group-hover:text-white/85">
                      {formatPriceDisplay(food.priceToman, food.priceUSD, userProfile)}
                    </span>
                  </div>
                </button>
              );
            })
          )}
        </div>
      </section>
    </div>
  );
};

export default ScannerConsoleView;
