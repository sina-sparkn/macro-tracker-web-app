import React from "react";
import { Plus, Minus, Sparkles } from "./icons";
import { ScannedLabel, UserProfile } from "../types";
import { formatNumber, formatPriceDisplay } from "../utils/formatters";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription
} from "./ui/dialog";
import { Button } from "./ui/button";

interface NutritionModalProps {
  scannedResult: ScannedLabel | null;
  portionServings: number;
  userProfile: UserProfile;
  setPortionServings: (val: number) => void;
  onClose: () => void;
  onLogToDiary: () => void;
}

export const NutritionModal: React.FC<NutritionModalProps> = ({
  scannedResult,
  portionServings,
  userProfile,
  setPortionServings,
  onClose,
  onLogToDiary
}) => {
  if (!scannedResult || scannedResult.isFood === false) return null;

  const currentLang = userProfile.language || "en";
  const isFa = currentLang === "fa";

  const calories = Math.round(scannedResult.calories * portionServings);
  const protein = Number((scannedResult.protein * portionServings).toFixed(1));
  const carbs = Number((scannedResult.totalCarbohydrate * portionServings).toFixed(1));
  const fat = Number((scannedResult.totalFat * portionServings).toFixed(1));
  const sodium = Math.round(scannedResult.sodium * portionServings);
  const cholesterol = Math.round((scannedResult.cholesterol || 0) * portionServings);
  const fiber = Number(((scannedResult.dietaryFiber || 0) * portionServings).toFixed(1));

  const formatModelName = (raw?: string) => {
    if (!raw) return null;
    if (raw === "offline-fallback") return isFa ? "حالت آفلاین" : "Offline demo";
    if (raw.startsWith("openai/")) return raw.replace("openai/", "OpenAI ");
    if (raw.startsWith("groq/")) return raw.replace("groq/", "Groq ");
    if (raw.startsWith("openrouter/")) return raw.replace("openrouter/", "OpenRouter ");
    if (raw.startsWith("gemini-")) return raw.replace(/^gemini-/, "Gemini ").replace(/-flash/, " Flash").replace(/-pro/, " Pro");
    return raw;
  };

  return (
    <Dialog open={!!scannedResult} onOpenChange={(open) => { if (!open) onClose(); }}>
      <DialogContent
        dir={isFa ? "rtl" : "ltr"}
        className="max-w-2xl w-[94vw] max-h-[90dvh] p-0 gap-0 overflow-hidden flex flex-col rounded-[4px] border-[var(--ns-border-strong)] bg-[var(--ns-surface)]"
      >
        {/* TOP SPLIT SPECIMEN HEADER (TITLE + ULTRAMARINE CALORIE SLAB) */}
        <div className="grid grid-cols-1 sm:grid-cols-12 border-b border-[var(--ns-border)] shrink-0">
          <DialogHeader className="sm:col-span-8 p-5 sm:p-7 pe-14 sm:pe-7 text-start flex flex-col justify-between gap-2 space-y-0">
            <div className="flex items-center gap-2 text-xs font-semibold text-[var(--ns-accent)]">
              <span>{isFa ? "مشخصات ارزش غذایی" : "Nutrition facts"}</span>
              {scannedResult.modelUsed && (
                <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[var(--ns-ink-tertiary)]">
                  <Sparkles className="w-3 h-3 text-[var(--ns-accent)]" />
                  <span>{formatModelName(scannedResult.modelUsed)}</span>
                </span>
              )}
            </div>

            <DialogTitle className="font-display font-extrabold text-2xl sm:text-3xl tracking-tight text-[var(--ns-ink)] leading-[1.08] break-words">
              {scannedResult.productName}
            </DialogTitle>

            <DialogDescription className="text-xs text-[var(--ns-ink-secondary)] leading-relaxed">
              {scannedResult.brand && <span>{scannedResult.brand}</span>}
            </DialogDescription>
          </DialogHeader>

          {/* Solid Ultramarine Calorie Slab */}
          <div className="sm:col-span-4 ns-cobalt-slab p-5 sm:p-6 flex sm:flex-col justify-between items-baseline sm:items-start text-white border-t sm:border-t-0 border-[var(--ns-border)]">
            <span className="relative z-10 text-xs text-white/75">
              {isFa ? "انرژی کل" : "Total energy"}
            </span>
            <div className="relative z-10 flex items-baseline gap-1.5 sm:mt-4">
              <span className="font-display font-extrabold text-4xl sm:text-5xl tabular-nums leading-none">
                {formatNumber(calories, isFa)}
              </span>
              <span className="text-xs text-white/80 font-medium">
                {isFa ? "کالری" : "kcal"}
              </span>
            </div>
          </div>
        </div>

        {/* SCROLLABLE SPECIMEN BODY */}
        <div className="overflow-y-auto flex-1 flex flex-col">
          {/* PORTION MULTIPLIER & SERVING SIZE BAR */}
          <div className="px-5 sm:px-7 py-4 border-b border-[var(--ns-border)] bg-[var(--ns-bg)] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex flex-col gap-1.5 min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-semibold text-[var(--ns-accent)]">
                  {isFa ? "اندازه هر سهم" : "Serving size"}
                </span>
              </div>
              <span className="font-display font-bold text-base sm:text-lg text-[var(--ns-ink)] leading-snug break-words">
                {scannedResult.servingSize || (isFa ? "۱ سهم" : "1 serving")}
              </span>
              <span className="text-[11px] text-[var(--ns-ink-tertiary)]">
                {isFa
                  ? "مقادیر پایین بر اساس ضریب سهم زیر محاسبه می‌شوند"
                  : "All values below scale by the multiplier"}
              </span>
            </div>

            <div className="inline-flex items-center self-start sm:self-center border border-[var(--ns-border-strong)] rounded-[3px] bg-[var(--ns-surface)] shrink-0">
              <button
                type="button"
                onClick={() => setPortionServings(Math.max(0.5, portionServings - 0.5))}
                disabled={portionServings <= 0.5}
                aria-label={isFa ? "کاهش سهم" : "Decrease portion"}
                className="w-9 h-9 flex items-center justify-center text-[var(--ns-ink)] hover:bg-[var(--ns-ink)] hover:text-[var(--ns-surface)] disabled:opacity-30 transition-colors cursor-pointer"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="font-display font-bold text-sm text-[var(--ns-ink)] min-w-[46px] text-center tabular-nums border-x border-[var(--ns-border)] h-9 flex items-center justify-center">
                {isFa ? `${formatNumber(portionServings, true, 1)}×` : `${portionServings}×`}
              </span>
              <button
                type="button"
                onClick={() => setPortionServings(portionServings + 0.5)}
                aria-label={isFa ? "افزایش سهم" : "Increase portion"}
                className="w-9 h-9 flex items-center justify-center text-[var(--ns-ink)] hover:bg-[var(--ns-ink)] hover:text-[var(--ns-surface)] transition-colors cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* 3-COLUMN MACRO SPECIMEN STRIP */}
          <div className="grid grid-cols-3 divide-x divide-[var(--ns-border)] border-b border-[var(--ns-border)]">
            <div className="p-5 sm:px-7 sm:py-6 flex flex-col gap-2">
              <span className="h-[3px] w-8 bg-[var(--ns-cobalt)]" />
              <span className="text-xs text-[var(--ns-ink-secondary)]">
                {isFa ? "پروتئین" : "Protein"}
              </span>
              <span className="font-display font-extrabold text-2xl sm:text-3xl text-[var(--ns-ink)] tabular-nums leading-none">
                {formatNumber(protein, isFa, 1)}
                <span className="text-xs font-medium text-[var(--ns-ink-tertiary)] ms-1">
                  {isFa ? "گرم" : "g"}
                </span>
              </span>
            </div>

            <div className="p-5 sm:px-7 sm:py-6 flex flex-col gap-2">
              <span className="h-[3px] w-8 bg-[var(--ns-saffron)]" />
              <span className="text-xs text-[var(--ns-ink-secondary)]">
                {isFa ? "کربوهیدرات" : "Carbs"}
              </span>
              <span className="font-display font-extrabold text-2xl sm:text-3xl text-[var(--ns-ink)] tabular-nums leading-none">
                {formatNumber(carbs, isFa, 1)}
                <span className="text-xs font-medium text-[var(--ns-ink-tertiary)] ms-1">
                  {isFa ? "گرم" : "g"}
                </span>
              </span>
            </div>

            <div className="p-5 sm:px-7 sm:py-6 flex flex-col gap-2">
              <span className="h-[3px] w-8 bg-[var(--ns-ruby)]" />
              <span className="text-xs text-[var(--ns-ink-secondary)]">
                {isFa ? "چربی" : "Fat"}
              </span>
              <span className="font-display font-extrabold text-2xl sm:text-3xl text-[var(--ns-ink)] tabular-nums leading-none">
                {formatNumber(fat, isFa, 1)}
                <span className="text-xs font-medium text-[var(--ns-ink-tertiary)] ms-1">
                  {isFa ? "گرم" : "g"}
                </span>
              </span>
            </div>
          </div>

          {/* MICROS & COST SPLIT */}
          <div className="grid grid-cols-1 sm:grid-cols-12 border-b border-[var(--ns-border)]">
            <div className={`${!userProfile.hidePrices ? "sm:col-span-7 sm:border-e border-b sm:border-b-0" : "sm:col-span-12"} border-[var(--ns-border)] divide-y divide-[var(--ns-border)] text-xs`}>
              <div className="px-5 sm:px-7 py-3 flex items-center justify-between">
                <span className="text-[var(--ns-ink-secondary)]">{isFa ? "سدیم" : "Sodium"}</span>
                <span className="font-display font-bold text-sm text-[var(--ns-ink)] tabular-nums">
                  {isFa ? `${formatNumber(sodium, true)} میلی‌گرم` : `${formatNumber(sodium, false)} mg`}
                </span>
              </div>
              <div className="px-5 sm:px-7 py-3 flex items-center justify-between">
                <span className="text-[var(--ns-ink-secondary)]">{isFa ? "کلسترول" : "Cholesterol"}</span>
                <span className="font-display font-bold text-sm text-[var(--ns-ink)] tabular-nums">
                  {isFa ? `${formatNumber(cholesterol, true)} میلی‌گرم` : `${formatNumber(cholesterol, false)} mg`}
                </span>
              </div>
              <div className="px-5 sm:px-7 py-3 flex items-center justify-between">
                <span className="text-[var(--ns-ink-secondary)]">{isFa ? "فیبر غذایی" : "Dietary fiber"}</span>
                <span className="font-display font-bold text-sm text-[var(--ns-ink)] tabular-nums">
                  {isFa ? `${formatNumber(fiber, true, 1)} گرم` : `${formatNumber(fiber, false, 1)} g`}
                </span>
              </div>
            </div>

            {!userProfile.hidePrices && (
              <div className="sm:col-span-5 px-5 sm:px-7 py-4 flex flex-col justify-between gap-2">
                <span className="text-xs text-[var(--ns-ink-secondary)]">
                  {isFa ? "برآورد هزینه این سهم" : "Estimated cost"}
                </span>
                <span className="font-display font-extrabold text-3xl text-[var(--ns-ink)] tabular-nums leading-none">
                  {formatPriceDisplay(
                    scannedResult.estimatedPrice?.amountToman,
                    scannedResult.estimatedPrice?.amountUSD,
                    userProfile,
                    portionServings
                  )}
                </span>
                <span className="text-[11px] text-[var(--ns-ink-tertiary)]">
                  {isFa ? "میانگین قیمت بازار روز" : "Scaled by serving multiplier"}
                </span>
              </div>
            )}
          </div>

          {/* ANALYSIS & INGREDIENTS */}
          {(scannedResult.summary || (scannedResult.ingredientsList && scannedResult.ingredientsList.length > 0)) && (
            <div className="divide-y divide-[var(--ns-border)]">
              {scannedResult.summary && (
                <div className="px-5 sm:px-7 py-4 text-xs sm:text-sm leading-relaxed">
                  <span className="font-display font-bold text-[var(--ns-ink)] block mb-1">
                    {isFa ? "تحلیل غذایی" : "Food analysis"}
                  </span>
                  <p className="text-[var(--ns-ink-secondary)]">{scannedResult.summary}</p>
                </div>
              )}

              {scannedResult.ingredientsList && scannedResult.ingredientsList.length > 0 && (
                <div className="px-5 sm:px-7 py-4 text-xs leading-relaxed">
                  <span className="font-display font-bold text-[var(--ns-ink)] block mb-1">
                    {isFa ? "مواد تشکیل‌دهنده" : "Ingredients"}
                  </span>
                  <p className="text-[var(--ns-ink-secondary)]">
                    {scannedResult.ingredientsList.join(", ")}
                  </p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* SHARP ARCHITECTURAL FOOTER */}
        <div className="px-5 sm:px-7 py-4 border-t border-[var(--ns-border)] bg-[var(--ns-surface)] flex items-center justify-between gap-3 shrink-0">
          <Button
            variant="outline"
            onClick={onClose}
            className="h-12 px-5 text-xs sm:text-sm font-semibold rounded-[4px]"
          >
            {isFa ? "انصراف" : "Cancel"}
          </Button>

          <Button
            onClick={onLogToDiary}
            className="flex-1 h-12 px-6 text-xs sm:text-sm font-bold rounded-[4px]"
          >
            <Plus className="w-4 h-4 stroke-[2.5]" />
            <span>
              {isFa
                ? `ثبت در یادداشت (${formatNumber(calories, true)} کالری)`
                : `Add to diary (${formatNumber(calories, false)} kcal)`}
            </span>
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default NutritionModal;
