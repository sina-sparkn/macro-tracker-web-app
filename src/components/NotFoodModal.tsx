import React from "react";
import { UtensilsCrossed, Camera, Info } from "./icons";
import { NotFoodState, UserProfile } from "../types";
import { TRANSLATIONS } from "../translations";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription
} from "./ui/dialog";
import { Button } from "./ui/button";

interface NotFoodModalProps {
  isOpen: boolean;
  notFoodState: NotFoodState | null;
  userProfile: UserProfile;
  onClose: () => void;
  onScanAgain?: () => void;
}

export const NotFoodModal: React.FC<NotFoodModalProps> = ({
  isOpen,
  notFoodState,
  userProfile,
  onClose,
  onScanAgain
}) => {
  if (!notFoodState) return null;

  const currentLang = userProfile.language || "en";
  const isFa = currentLang === "fa";
  const t = TRANSLATIONS[currentLang] || TRANSLATIONS.en;

  const detectedName =
    notFoodState.detectedObject &&
    notFoodState.detectedObject !== "Not Food" &&
    notFoodState.detectedObject !== "غیرخوراکی" &&
    notFoodState.detectedObject !== "Not a food item"
      ? notFoodState.detectedObject
      : null;

  const handleScanAgain = () => {
    onClose();
    onScanAgain?.();
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => { if (!open) onClose(); }}>
      <DialogContent
        dir={isFa ? "rtl" : "ltr"}
        className="max-w-md w-[92vw] sm:w-full p-0 gap-0 overflow-hidden rounded-[4px] border-[var(--ns-border-strong)] bg-[var(--ns-surface)] shadow-2xl"
      >
        {/* Top Signal Bar */}
        <div className="h-1 w-full bg-[var(--ns-ruby)]" />

        <div className="p-6 flex flex-col gap-5">
          <DialogHeader className="text-start space-y-2 pe-10">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--ns-ruby)]">
              <UtensilsCrossed className="w-4 h-4" />
              <span>{t.notFoodBadge || (isFa ? "شیء غیرخوراکی" : "Non-food item")}</span>
            </div>
            <DialogTitle className="font-display font-extrabold text-2xl tracking-tight text-[var(--ns-ink)] leading-tight">
              {isFa ? "ماده غذایی شناسایی نشد" : "No food detected"}
            </DialogTitle>
            <DialogDescription className="text-xs sm:text-sm text-[var(--ns-ink-secondary)] leading-relaxed">
              {notFoodState.reason || t.notFoodTitle}
            </DialogDescription>
          </DialogHeader>

          {notFoodState.preview && (
            <div className="relative w-full overflow-hidden border border-[var(--ns-border)] bg-[var(--ns-bg)] aspect-[16/10] max-h-48">
              <img
                src={notFoodState.preview}
                alt={detectedName || "Non-food item"}
                className="w-full h-full object-cover"
              />
              {detectedName && (
                <div className="absolute bottom-0 inset-x-0 px-3 py-2 bg-black/75 text-white text-xs flex items-center justify-between gap-2">
                  <span className="text-white/70">{t.detectedObject || (isFa ? "تشخیص:" : "Detected:")}</span>
                  <span className="font-semibold truncate">{detectedName}</span>
                </div>
              )}
            </div>
          )}

          {!notFoodState.preview && detectedName && (
            <div className="px-4 py-3 border border-[var(--ns-border)] bg-[var(--ns-bg)] flex items-center justify-between text-xs">
              <span className="text-[var(--ns-ink-secondary)]">
                {t.detectedObject || (isFa ? "مورد مشاهده‌شده:" : "Detected:")}
              </span>
              <span className="font-semibold text-[var(--ns-ruby)]">{detectedName}</span>
            </div>
          )}

          <div className="pt-3 border-t border-[var(--ns-border)] flex items-start gap-2.5 text-xs text-[var(--ns-ink-secondary)] leading-relaxed">
            <Info className="w-4 h-4 text-[var(--ns-ink-tertiary)] shrink-0 mt-0.5" />
            <span>
              {isFa
                ? "نوتری‌اسکن برای تحلیل غذاها، نوشیدنی‌ها و برچسب‌های تغذیه‌ای طراحی شده است."
                : "NutriScan analyzes meals, beverages, edible foods, and nutrition labels. Photograph an edible item to read macros."}
            </span>
          </div>
        </div>

        <div className="px-6 py-4 border-t border-[var(--ns-border)] flex items-center gap-3">
          <Button
            variant="outline"
            onClick={onClose}
            className="h-11 px-4 text-xs font-semibold rounded-[4px]"
          >
            {isFa ? "بستن" : "Dismiss"}
          </Button>
          <Button
            onClick={handleScanAgain}
            className="flex-1 h-11 text-xs sm:text-sm font-bold rounded-[4px]"
          >
            <Camera className="w-4 h-4" />
            <span>{isFa ? "ثبت تصویر جدید" : "Take another photo"}</span>
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default NotFoodModal;
