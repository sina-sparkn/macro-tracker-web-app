import * as React from "react";

export interface IconProps extends React.HTMLAttributes<HTMLSpanElement> {
  size?: number | string;
  strokeWidth?: number | string;
  filled?: boolean;
}

/**
 * NutriScan icon wrapper backed by Google Material Symbols Sharp (Apache-2.0).
 * Delivers razor-sharp 90° geometric corners across both English LTR and Persian RTL.
 */
function makeSharpIcon(displayName: string, glyph: string, defaultFill = false) {
  const Comp = React.forwardRef<HTMLSpanElement, IconProps>(
    ({ size, strokeWidth, filled = defaultFill, className = "", style, ...props }, ref) => {
      // Scale font-size intelligently if Tailwind w-*/h-* classes are passed
      const fontSize =
        size !== undefined
          ? typeof size === "number"
            ? `${size}px`
            : size
          : className.includes("w-3 ") || className.includes("w-3.5")
          ? "14px"
          : className.includes("w-6")
          ? "24px"
          : className.includes("w-7")
          ? "28px"
          : className.includes("w-5")
          ? "20px"
          : "18px";

      const weight =
        strokeWidth !== undefined
          ? Math.min(600, Math.max(300, Math.round(Number(strokeWidth) * 200)))
          : 400;

      return (
        <span
          ref={ref}
          dir="ltr"
          aria-hidden="true"
          className={`material-symbols-sharp ${filled ? "ns-icon-fill" : ""} ${className}`}
          style={{
            fontSize,
            fontVariationSettings: `'FILL' ${filled ? 1 : 0}, 'wght' ${weight}, 'GRAD' 0, 'opsz' 24`,
            ...style
          }}
          {...props}
        >
          {glyph}
        </span>
      );
    }
  );
  Comp.displayName = displayName;
  return Comp;
}

export const Activity = makeSharpIcon("Activity", "vital_signs");
export const AlertCircle = makeSharpIcon("AlertCircle", "error");
export const AlertTriangle = makeSharpIcon("AlertTriangle", "warning");
export const Apple = makeSharpIcon("Apple", "nutrition");
export const ArrowLeft = makeSharpIcon("ArrowLeft", "arrow_back");
export const ArrowRight = makeSharpIcon("ArrowRight", "arrow_forward");
export const BookOpen = makeSharpIcon("BookOpen", "menu_book");
export const Calculator = makeSharpIcon("Calculator", "calculate");
export const Camera = makeSharpIcon("Camera", "photo_camera");
export const Check = makeSharpIcon("Check", "check");
export const CheckCircle2 = makeSharpIcon("CheckCircle2", "check_box", true);
export const ChevronRight = makeSharpIcon("ChevronRight", "chevron_right");
export const Clock = makeSharpIcon("Clock", "schedule");
export const Coins = makeSharpIcon("Coins", "payments");
export const Cpu = makeSharpIcon("Cpu", "memory");
export const CreditCard = makeSharpIcon("CreditCard", "credit_card");
export const DollarSign = makeSharpIcon("DollarSign", "attach_money");
export const Droplet = makeSharpIcon("Droplet", "water_drop");
export const Droplets = makeSharpIcon("Droplets", "water_drop", true);
export const Dumbbell = makeSharpIcon("Dumbbell", "fitness_center");
export const Edit2 = makeSharpIcon("Edit2", "edit");
export const FileText = makeSharpIcon("FileText", "description");
export const Flame = makeSharpIcon("Flame", "local_fire_department", true);
export const Globe = makeSharpIcon("Globe", "language");
export const Heart = makeSharpIcon("Heart", "favorite");
export const History = makeSharpIcon("History", "history");
export const Info = makeSharpIcon("Info", "info");
export const Laptop = makeSharpIcon("Laptop", "computer");
export const Maximize2 = makeSharpIcon("Maximize2", "open_in_full");
export const Minus = makeSharpIcon("Minus", "remove");
export const Moon = makeSharpIcon("Moon", "dark_mode", true);
export const PieChart = makeSharpIcon("PieChart", "pie_chart");
export const Plus = makeSharpIcon("Plus", "add");
export const Receipt = makeSharpIcon("Receipt", "receipt_long");
export const RefreshCw = makeSharpIcon("RefreshCw", "refresh");
export const RotateCcw = makeSharpIcon("RotateCcw", "restart_alt");
export const Ruler = makeSharpIcon("Ruler", "straighten");
export const Scale = makeSharpIcon("Scale", "balance");
export const Search = makeSharpIcon("Search", "search");
export const Settings = makeSharpIcon("Settings", "settings");
export const ShieldCheck = makeSharpIcon("ShieldCheck", "verified_user");
export const Sliders = makeSharpIcon("Sliders", "tune");
export const Sparkles = makeSharpIcon("Sparkles", "auto_awesome", true);
export const Sun = makeSharpIcon("Sun", "light_mode", true);
export const Terminal = makeSharpIcon("Terminal", "terminal");
export const Trash2 = makeSharpIcon("Trash2", "delete");
export const TrendingDown = makeSharpIcon("TrendingDown", "trending_down");
export const Upload = makeSharpIcon("Upload", "upload");
export const User = makeSharpIcon("User", "person");
export const Utensils = makeSharpIcon("Utensils", "restaurant");
export const UtensilsCrossed = makeSharpIcon("UtensilsCrossed", "no_meals");
export const Wheat = makeSharpIcon("Wheat", "grain");
export const X = makeSharpIcon("X", "close");
export const Zap = makeSharpIcon("Zap", "bolt", true);
