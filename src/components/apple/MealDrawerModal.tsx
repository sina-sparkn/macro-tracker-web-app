import React from "react";
import { Plus } from "../icons";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription
} from "../ui/dialog";
import { Input } from "../ui/input";
import { Button } from "../ui/button";

interface MealDrawerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (e: React.FormEvent) => void;
  isFa: boolean;
  manualDate: string;
  setManualDate: (v: string) => void;
  manualTime: string;
  setManualTime: (v: string) => void;
  manualProductName: string;
  setManualProductName: (v: string) => void;
  manualBrand: string;
  setManualBrand: (v: string) => void;
  manualCalories: string;
  setManualCalories: (v: string) => void;
  manualProtein: string;
  setManualProtein: (v: string) => void;
  manualCarbs: string;
  setManualCarbs: (v: string) => void;
  manualFat: string;
  setManualFat: (v: string) => void;
  manualSodium: string;
  setManualSodium: (v: string) => void;
  manualServingSize: string;
  setManualServingSize: (v: string) => void;
  manualPriceToman: string;
  setManualPriceToman: (v: string) => void;
}

export const MealDrawerModal: React.FC<MealDrawerModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  isFa,
  manualDate,
  setManualDate,
  manualTime,
  setManualTime,
  manualProductName,
  setManualProductName,
  manualBrand,
  setManualBrand,
  manualCalories,
  setManualCalories,
  manualProtein,
  setManualProtein,
  manualCarbs,
  setManualCarbs,
  manualFat,
  setManualFat,
  manualServingSize,
  setManualServingSize,
  manualPriceToman,
  setManualPriceToman
}) => {
  return (
    <Dialog open={isOpen} onOpenChange={(open) => { if (!open) onClose(); }}>
      <DialogContent
        dir={isFa ? "rtl" : "ltr"}
        className="max-w-2xl w-[94vw] max-h-[90dvh] p-0 gap-0 overflow-hidden flex flex-col rounded-[4px] border-[var(--ns-border-strong)] bg-[var(--ns-surface)]"
      >
        {/* TOP SPLIT HEADER */}
        <div className="grid grid-cols-1 sm:grid-cols-12 border-b border-[var(--ns-border)] shrink-0">
          <DialogHeader className="sm:col-span-8 p-5 sm:p-6 pe-14 sm:pe-6 text-start space-y-1">
            <span className="text-xs font-semibold text-[var(--ns-accent)]">
              {isFa ? "ثبت دستی" : "Manual entry"}
            </span>
            <DialogTitle className="font-display font-extrabold text-2xl tracking-tight text-[var(--ns-ink)] leading-tight">
              {isFa ? "ثبت وعده در تاریخ دلخواه" : "Record meal"}
            </DialogTitle>
            <DialogDescription className="text-xs text-[var(--ns-ink-secondary)]">
              {isFa ? "ثبت مستقیم وعده غذایی در دفترچه" : "Log a past or planned meal directly to your diary"}
            </DialogDescription>
          </DialogHeader>

          {/* Live Calories Readout Slab */}
          <div className="sm:col-span-4 ns-cobalt-slab p-5 sm:p-6 flex sm:flex-col justify-between items-baseline sm:items-start text-white border-t sm:border-t-0 border-[var(--ns-border)]">
            <span className="relative z-10 text-xs text-white/75">
              {isFa ? "کالری ثبتی" : "Meal energy"}
            </span>
            <div className="relative z-10 flex items-baseline gap-1.5 sm:mt-2">
              <span className="font-display font-extrabold text-3xl sm:text-4xl tabular-nums leading-none">
                {manualCalories || "0"}
              </span>
              <span className="text-xs text-white/80">{isFa ? "کالری" : "kcal"}</span>
            </div>
          </div>
        </div>

        {/* ARCHITECTURAL FORM */}
        <form onSubmit={onSubmit} className="overflow-y-auto flex-1 flex flex-col">
          {/* Date & Time */}
          <div className="grid grid-cols-1 sm:grid-cols-2 border-b border-[var(--ns-border)] divide-y sm:divide-y-0 sm:divide-x divide-[var(--ns-border)]">
            <div className="p-4 sm:px-6 flex flex-col gap-1.5">
              <label className="text-xs font-medium text-[var(--ns-ink-secondary)]">
                {isFa ? "تاریخ ثبت" : "Date"}
              </label>
              <Input
                type="date"
                required
                value={manualDate}
                onChange={(e) => setManualDate(e.target.value)}
                className="h-10 rounded-[3px] text-sm sm:text-xs"
              />
            </div>
            <div className="p-4 sm:px-6 flex flex-col gap-1.5">
              <label className="text-xs font-medium text-[var(--ns-ink-secondary)]">
                {isFa ? "ساعت مصرف" : "Time"}
              </label>
              <Input
                type="time"
                required
                value={manualTime}
                onChange={(e) => setManualTime(e.target.value)}
                className="h-10 rounded-[3px] text-sm sm:text-xs"
              />
            </div>
          </div>

          {/* Meal Name & Origin */}
          <div className="grid grid-cols-1 sm:grid-cols-2 border-b border-[var(--ns-border)] divide-y sm:divide-y-0 sm:divide-x divide-[var(--ns-border)]">
            <div className="p-4 sm:px-6 flex flex-col gap-1.5">
              <label className="text-xs font-medium text-[var(--ns-ink-secondary)]">
                {isFa ? "نام وعده غذایی *" : "Meal name *"}
              </label>
              <Input
                type="text"
                required
                value={manualProductName}
                onChange={(e) => setManualProductName(e.target.value)}
                placeholder={isFa ? "مثال: چلو جوجه کباب" : "e.g. Grilled chicken & rice"}
                className="h-10 rounded-[3px] text-sm sm:text-xs"
              />
            </div>
            <div className="p-4 sm:px-6 flex flex-col gap-1.5">
              <label className="text-xs font-medium text-[var(--ns-ink-secondary)]">
                {isFa ? "برند یا منشأ" : "Brand / origin"}
              </label>
              <Input
                type="text"
                value={manualBrand}
                onChange={(e) => setManualBrand(e.target.value)}
                placeholder={isFa ? "مثال: خانگی / رستورانی" : "e.g. Homemade / restaurant"}
                className="h-10 rounded-[3px] text-sm sm:text-xs"
              />
            </div>
          </div>

          {/* Macro Input Strip with Pigment Bars */}
          <div className="grid grid-cols-2 sm:grid-cols-4 border-b border-[var(--ns-border)] divide-x divide-y sm:divide-y-0 divide-[var(--ns-border)]">
            <div className="p-4 sm:px-5 flex flex-col gap-2">
              <span className="h-[3px] w-7 bg-[var(--ns-accent)]" />
              <label className="text-[11px] font-medium text-[var(--ns-ink-secondary)]">
                {isFa ? "کالری *" : "Calories *"}
              </label>
              <Input
                type="number"
                required
                min="0"
                value={manualCalories}
                onChange={(e) => setManualCalories(e.target.value)}
                className="h-10 rounded-[3px] font-display text-base font-bold tabular-nums"
              />
            </div>
            <div className="p-4 sm:px-5 flex flex-col gap-2">
              <span className="h-[3px] w-7 bg-[var(--ns-cobalt)]" />
              <label className="text-[11px] font-medium text-[var(--ns-ink-secondary)]">
                {isFa ? "پروتئین (g)" : "Protein (g)"}
              </label>
              <Input
                type="number"
                min="0"
                step="0.1"
                value={manualProtein}
                onChange={(e) => setManualProtein(e.target.value)}
                className="h-10 rounded-[3px] font-display text-base font-bold tabular-nums"
              />
            </div>
            <div className="p-4 sm:px-5 flex flex-col gap-2">
              <span className="h-[3px] w-7 bg-[var(--ns-saffron)]" />
              <label className="text-[11px] font-medium text-[var(--ns-ink-secondary)]">
                {isFa ? "کربوهیدرات (g)" : "Carbs (g)"}
              </label>
              <Input
                type="number"
                min="0"
                step="0.1"
                value={manualCarbs}
                onChange={(e) => setManualCarbs(e.target.value)}
                className="h-10 rounded-[3px] font-display text-base font-bold tabular-nums"
              />
            </div>
            <div className="p-4 sm:px-5 flex flex-col gap-2">
              <span className="h-[3px] w-7 bg-[var(--ns-ruby)]" />
              <label className="text-[11px] font-medium text-[var(--ns-ink-secondary)]">
                {isFa ? "چربی (g)" : "Fat (g)"}
              </label>
              <Input
                type="number"
                min="0"
                step="0.1"
                value={manualFat}
                onChange={(e) => setManualFat(e.target.value)}
                className="h-10 rounded-[3px] font-display text-base font-bold tabular-nums"
              />
            </div>
          </div>

          {/* Serving Size & Price */}
          <div className="grid grid-cols-1 sm:grid-cols-2 border-b border-[var(--ns-border)] divide-y sm:divide-y-0 sm:divide-x divide-[var(--ns-border)]">
            <div className="p-4 sm:px-6 flex flex-col gap-1.5">
              <label className="text-xs font-medium text-[var(--ns-ink-secondary)]">
                {isFa ? "اندازه سهم" : "Serving size"}
              </label>
              <Input
                type="text"
                value={manualServingSize}
                onChange={(e) => setManualServingSize(e.target.value)}
                placeholder={isFa ? "۱ بشقاب (۳۵۰ گرم)" : "1 plate (350g)"}
                className="h-10 rounded-[3px] text-sm sm:text-xs font-semibold"
              />
            </div>
            <div className="p-4 sm:px-6 flex flex-col gap-1.5">
              <label className="text-xs font-medium text-[var(--ns-ink-secondary)]">
                {isFa ? "برآورد هزینه (تومان)" : "Estimated price (Toman)"}
              </label>
              <Input
                type="number"
                min="0"
                step="1000"
                value={manualPriceToman}
                onChange={(e) => setManualPriceToman(e.target.value)}
                className="h-10 rounded-[3px] text-sm sm:text-xs tabular-nums"
              />
            </div>
          </div>

          {/* Sharp Architectural Footer */}
          <div className="px-5 sm:px-6 py-4 bg-[var(--ns-surface)] flex items-center justify-between gap-3 shrink-0">
            <Button
              variant="outline"
              type="button"
              onClick={onClose}
              className="h-12 px-5 text-xs sm:text-sm font-semibold rounded-[4px]"
            >
              {isFa ? "انصراف" : "Cancel"}
            </Button>
            <Button
              type="submit"
              className="flex-1 h-12 px-6 text-xs sm:text-sm font-bold rounded-[4px]"
            >
              <Plus className="w-4 h-4 stroke-[2.5]" />
              <span>{isFa ? "ذخیره در یادداشت" : "Save meal to diary"}</span>
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};
