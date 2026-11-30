import React, { useMemo, useState } from "react";
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  Check,
  Droplets,
  Dumbbell,
  Flame,
  Globe,
  Laptop,
  Moon,
  RotateCcw,
  Ruler,
  Scale,
  ShieldCheck,
  Sparkles,
  Sun,
  TrendingDown,
  User,
  Wheat,
  Zap,
  Droplet,
  Minus,
  Plus,
  X
} from "lucide-react";
import {
  ActivityLevel,
  EffectiveTheme,
  GenderOption,
  GoalPresetType,
  ThemeMode,
  UserProfile
} from "../types";
import { formatNumber } from "../utils/formatters";
import {
  calculateBMR,
  calculateBMI,
  calculateMacroDistribution,
  calculateRecommendedCalories,
  calculateTDEE
} from "../utils/macroCalculator";
import { AppleSlider } from "./apple/AppleSlider";
import { ActivityRing } from "./apple/ActivityRing";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";

interface WelcomeOnboardingProps {
  initialProfile: UserProfile;
  themeMode: ThemeMode;
  effectiveTheme: EffectiveTheme;
  isRecalculate?: boolean;
  onSelectTheme: (mode: ThemeMode) => void;
  onToggleLanguage: () => void;
  onComplete: (updatedProfile: UserProfile) => void;
  onSkipOrClose: () => void;
}

type OnboardingStep = 1 | 2 | 3;

interface NumericMetricFieldProps {
  label: string;
  unit: string;
  valueText: string;
  min: number;
  max: number;
  step?: number;
  icon: React.ComponentType<{ className?: string }>;
  isFa: boolean;
  onTextChange: (next: string) => void;
  onStep: (delta: number) => void;
  onBlurNormalize: () => void;
  errorText?: string;
}

const NumericMetricField: React.FC<NumericMetricFieldProps> = ({
  label,
  unit,
  valueText,
  min,
  max,
  step = 1,
  icon: Icon,
  isFa,
  onTextChange,
  onStep,
  onBlurNormalize,
  errorText
}) => {
  const num = Number(valueText);
  return (
    <div className="p-4 rounded-2xl bg-[var(--apple-surface-secondary)] border border-[var(--apple-border)] flex flex-col gap-3 transition-colors">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-[var(--apple-surface)] border border-[var(--apple-border)] flex items-center justify-center text-[var(--apple-text-secondary)]">
            <Icon className="w-3.5 h-3.5" />
          </div>
          <span className="text-xs font-semibold text-[var(--apple-text-primary)]">{label}</span>
        </div>
        <span className="text-[11px] font-medium text-[var(--apple-text-tertiary)]">{unit}</span>
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => onStep(-step)}
          disabled={!isNaN(num) && num <= min}
          aria-label={`${isFa ? "کاهش" : "Decrease"} ${label}`}
          className="w-9 h-9 rounded-full bg-[var(--apple-surface)] border border-[var(--apple-border)] flex items-center justify-center text-[var(--apple-text-primary)] hover:border-[var(--apple-border-strong)] disabled:opacity-35 cursor-pointer shrink-0 transition-all active:scale-95"
        >
          <Minus className="w-3.5 h-3.5" />
        </button>

        <input
          type="number"
          inputMode="decimal"
          min={min}
          max={max}
          value={valueText}
          onChange={(e) => onTextChange(e.target.value)}
          onBlur={onBlurNormalize}
          aria-label={label}
          className="w-full h-10 px-3 text-center text-lg font-extrabold tabular-nums bg-[var(--apple-surface)] border border-[var(--apple-border)] rounded-xl text-[var(--apple-text-primary)] focus:outline-none focus:border-[var(--apple-accent)]"
        />

        <button
          type="button"
          onClick={() => onStep(step)}
          disabled={!isNaN(num) && num >= max}
          aria-label={`${isFa ? "افزایش" : "Increase"} ${label}`}
          className="w-9 h-9 rounded-full bg-[var(--apple-surface)] border border-[var(--apple-border)] flex items-center justify-center text-[var(--apple-text-primary)] hover:border-[var(--apple-border-strong)] disabled:opacity-35 cursor-pointer shrink-0 transition-all active:scale-95"
        >
          <Plus className="w-3.5 h-3.5" />
        </button>
      </div>

      {errorText && (
        <span className="text-[11px] text-[#ff3b30] font-medium">{errorText}</span>
      )}
    </div>
  );
};

export const WelcomeOnboarding: React.FC<WelcomeOnboardingProps> = ({
  initialProfile,
  themeMode,
  isRecalculate = false,
  onSelectTheme,
  onToggleLanguage,
  onComplete,
  onSkipOrClose
}) => {
  const currentLang = initialProfile.language || "fa";
  const isFa = currentLang === "fa";

  const [step, setStep] = useState<OnboardingStep>(1);

  // Step 1 state: Biometrics
  const [gender, setGender] = useState<GenderOption>(initialProfile.gender || "male");
  const [ageText, setAgeText] = useState<string>(String(initialProfile.age ?? 27));
  const [heightText, setHeightText] = useState<string>(String(initialProfile.heightCm ?? 174));
  const [weightText, setWeightText] = useState<string>(String(initialProfile.weightKg ?? 72));
  const [activityLevel, setActivityLevel] = useState<ActivityLevel>(
    initialProfile.activityLevel || "light"
  );

  // Step 2 state: Goal + Target Calorie
  const initialGoal: GoalPresetType =
    initialProfile.activePreset && initialProfile.activePreset !== "custom"
      ? initialProfile.activePreset
      : "balanced";
  const [selectedGoal, setSelectedGoal] = useState<GoalPresetType>(initialGoal);

  const parsedAge = Math.min(110, Math.max(12, Number(ageText) || 27));
  const parsedHeight = Math.min(250, Math.max(100, Number(heightText) || 174));
  const parsedWeight = Math.min(300, Math.max(30, Number(weightText) || 72));

  const liveBmr = useMemo(
    () => calculateBMR(parsedWeight, parsedHeight, parsedAge, gender),
    [parsedWeight, parsedHeight, parsedAge, gender]
  );
  const liveTdee = useMemo(
    () => calculateTDEE(liveBmr, activityLevel),
    [liveBmr, activityLevel]
  );
  const liveBmi = useMemo(
    () => calculateBMI(parsedWeight, parsedHeight),
    [parsedWeight, parsedHeight]
  );

  const recommendedForGoal = useMemo(
    () => calculateRecommendedCalories(liveTdee, selectedGoal, gender),
    [liveTdee, selectedGoal, gender]
  );

  const [hasCustomCalorieEdit, setHasCustomCalorieEdit] = useState<boolean>(false);
  const [customCalorieText, setCustomCalorieText] = useState<string>(
    String(
      isRecalculate && initialProfile.calorieGoal
        ? initialProfile.calorieGoal
        : calculateRecommendedCalories(liveTdee, initialGoal, gender)
    )
  );

  const effectiveTargetCalories = useMemo(() => {
    const raw = hasCustomCalorieEdit ? Number(customCalorieText) : recommendedForGoal;
    if (isNaN(raw) || raw < 900) return Math.max(900, recommendedForGoal);
    return Math.min(6000, Math.round(raw));
  }, [hasCustomCalorieEdit, customCalorieText, recommendedForGoal]);

  const distribution = useMemo(
    () =>
      calculateMacroDistribution(
        {
          heightCm: parsedHeight,
          weightKg: parsedWeight,
          age: parsedAge,
          gender,
          activityLevel
        },
        selectedGoal,
        effectiveTargetCalories
      ),
    [parsedHeight, parsedWeight, parsedAge, gender, activityLevel, selectedGoal, effectiveTargetCalories]
  );

  const handleSelectGoal = (goal: GoalPresetType) => {
    setSelectedGoal(goal);
    const rec = calculateRecommendedCalories(liveTdee, goal, gender);
    setHasCustomCalorieEdit(false);
    setCustomCalorieText(String(rec));
  };

  const handleStepMetric = (
    setter: React.Dispatch<React.SetStateAction<string>>,
    current: string,
    delta: number,
    min: number,
    max: number,
    fallback: number
  ) => {
    const val = Number(current);
    const base = isNaN(val) || current.trim() === "" ? fallback : val;
    const next = Math.min(max, Math.max(min, Math.round((base + delta) * 10) / 10));
    setter(String(next));
  };

  const ageInvalid = ageText.trim() === "" || Number(ageText) < 12 || Number(ageText) > 110;
  const heightInvalid =
    heightText.trim() === "" || Number(heightText) < 100 || Number(heightText) > 250;
  const weightInvalid =
    weightText.trim() === "" || Number(weightText) < 30 || Number(weightText) > 300;
  const step1Valid = !ageInvalid && !heightInvalid && !weightInvalid;

  const calorieDeltaFromTdee = effectiveTargetCalories - liveTdee;

  const handleFinish = () => {
    const updated: UserProfile = {
      ...initialProfile,
      heightCm: parsedHeight,
      weightKg: parsedWeight,
      age: parsedAge,
      gender,
      activityLevel,
      bmr: distribution.bmr,
      tdee: distribution.tdee,
      activePreset: selectedGoal,
      calorieGoal: distribution.targetCalories,
      proteinGoal: distribution.proteinGrams,
      carbsGoal: distribution.carbsGrams,
      fatGoal: distribution.fatGrams,
      fiberGoal: distribution.fiberGrams,
      waterGoalGlasses: distribution.waterGlasses,
      sodiumGoal: distribution.sodiumMg,
      onboardingCompleted: true
    };
    onComplete(updated);
  };

  const genderOptions: { id: GenderOption; labelEn: string; labelFa: string }[] = [
    { id: "male", labelEn: "Male", labelFa: "مرد" },
    { id: "female", labelEn: "Female", labelFa: "زن" },
    { id: "other", labelEn: "Other", labelFa: "سایر" }
  ];

  const activityOptions: {
    id: ActivityLevel;
    labelEn: string;
    labelFa: string;
    descEn: string;
    descFa: string;
  }[] = [
    {
      id: "sedentary",
      labelEn: "Sedentary",
      labelFa: "کم‌تحرک",
      descEn: "Desk job, minimal exercise",
      descFa: "کار نشسته، تحرک کم"
    },
    {
      id: "light",
      labelEn: "Light",
      labelFa: "سبک",
      descEn: "1–3 light workouts / week",
      descFa: "۱ تا ۳ روز ورزش سبک"
    },
    {
      id: "moderate",
      labelEn: "Moderate",
      labelFa: "متوسط",
      descEn: "3–5 workouts / week",
      descFa: "۳ تا ۵ روز تمرین در هفته"
    },
    {
      id: "active",
      labelEn: "Active",
      labelFa: "پرتحرک",
      descEn: "Daily intense training",
      descFa: "تمرین روزانه و پرتحرک"
    }
  ];

  const goalOptions: {
    id: GoalPresetType;
    titleEn: string;
    titleFa: string;
    descEn: string;
    descFa: string;
    badgeEn: string;
    badgeFa: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    {
      id: "weight-loss",
      titleEn: "Lose Weight",
      titleFa: "کاهش وزن",
      descEn: "Controlled calorie deficit while preserving lean muscle mass.",
      descFa: "کسری کنترل‌شده کالری با حفظ توده عضلانی و پروتئین بالا.",
      badgeEn: "~20% deficit",
      badgeFa: "حدود ۲۰٪ کسری",
      icon: TrendingDown
    },
    {
      id: "balanced",
      titleEn: "Maintain & Balance",
      titleFa: "تثبیت و تعادل",
      descEn: "Steady daily energy aligned with your maintenance needs.",
      descFa: "انرژی پایدار روزانه هماهنگ با سوخت‌وساز طبیعی بدن شما.",
      badgeEn: "Maintenance",
      badgeFa: "کالری نگهداری",
      icon: Scale
    },
    {
      id: "muscle",
      titleEn: "Build Muscle",
      titleFa: "عضله‌سازی",
      descEn: "Clean surplus with elevated protein and carbs for recovery.",
      descFa: "مازاد هدفمند انرژی با پروتئین و کربوهیدرات مناسب ریکاوری.",
      badgeEn: "+300 kcal",
      badgeFa: "+۳۰۰ کالری",
      icon: Dumbbell
    },
    {
      id: "keto",
      titleEn: "Keto / Low-Carb",
      titleFa: "کتوژنیک",
      descEn: "Very low carbohydrate intake fueled primarily by healthy fats.",
      descFa: "کربوهیدرات بسیار پایین با تامین انرژی از چربی‌های سالم.",
      badgeEn: "~6% carbs",
      badgeFa: "حدود ۶٪ کربوهیدرات",
      icon: Flame
    }
  ];

  const bmiLabel = (cat: typeof liveBmi.category) => {
    if (isFa) {
      switch (cat) {
        case "underweight":
          return "کم‌وزن";
        case "normal":
          return "نرمال";
        case "overweight":
          return "اضافه‌وزن";
        case "obese":
          return "چاقی";
      }
    }
    switch (cat) {
      case "underweight":
        return "Underweight";
      case "normal":
        return "Normal";
      case "overweight":
        return "Overweight";
      case "obese":
        return "Elevated";
    }
  };

  const stepsMeta = [
    { id: 1 as const, labelEn: "Body Profile", labelFa: "مشخصات بدنی" },
    { id: 2 as const, labelEn: "Goal & Calories", labelFa: "هدف و کالری" },
    { id: 3 as const, labelEn: "Macro Split", labelFa: "توزیع انرژی" }
  ];

  const NextArrow = isFa ? ArrowLeft : ArrowRight;
  const PrevArrow = isFa ? ArrowRight : ArrowLeft;

  return (
    <div
      dir={isFa ? "rtl" : "ltr"}
      lang={isFa ? "fa" : "en"}
      className="fixed inset-0 z-50 overflow-y-auto bg-[var(--apple-bg)] text-[var(--apple-text-primary)] flex flex-col"
    >
      {/* Top Bar */}
      <header className="sticky top-0 z-20 apple-glass-bar border-b">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-2xl bg-gradient-to-br from-[#ff6947] to-[#ff3b30] flex items-center justify-center p-1.5 shadow-sm shadow-[#ff3b30]/20">
              <img
                src="/apple-scan-logo.png"
                alt="NutriScan"
                className="w-full h-full object-contain filter brightness-0 invert"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-sm sm:text-base tracking-tight">
                {isFa ? "نوتری‌اسکن" : "NutriScan"}
              </span>
              <span className="text-[11px] text-[var(--apple-text-tertiary)] hidden sm:inline">
                {isFa ? "راه‌اندازی پروفایل تغذیه" : "Personal Nutrition Setup"}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Compact theme toggle */}
            <div
              role="radiogroup"
              aria-label={isFa ? "انتخاب پوسته" : "Theme"}
              className="apple-segmented-container p-1 h-9 items-center hidden xs:inline-flex"
            >
              {(
                [
                  { id: "light" as const, icon: Sun, label: isFa ? "روشن" : "Light" },
                  { id: "dark" as const, icon: Moon, label: isFa ? "تیره" : "Dark" },
                  { id: "system" as const, icon: Laptop, label: isFa ? "سیستم" : "System" }
                ]
              ).map(({ id, icon: ThemeIcon, label }) => (
                <button
                  key={id}
                  type="button"
                  role="radio"
                  aria-checked={themeMode === id}
                  aria-label={label}
                  onClick={() => onSelectTheme(id)}
                  className={`p-1.5 rounded-full transition-all cursor-pointer ${
                    themeMode === id
                      ? "bg-[var(--apple-surface)] text-[var(--apple-text-primary)] shadow-sm"
                      : "text-[var(--apple-text-secondary)] hover:text-[var(--apple-text-primary)]"
                  }`}
                >
                  <ThemeIcon className="w-3.5 h-3.5" />
                </button>
              ))}
            </div>

            <Button
              variant="secondary"
              size="sm"
              onClick={onToggleLanguage}
              className="rounded-full px-3 text-xs font-semibold gap-1.5"
            >
              <Globe className="w-3.5 h-3.5 text-[var(--apple-text-secondary)]" />
              <span>{isFa ? "ENG" : "فا"}</span>
            </Button>

            {isRecalculate ? (
              <Button
                variant="ghost"
                size="icon"
                onClick={onSkipOrClose}
                aria-label={isFa ? "بستن" : "Close"}
              >
                <X className="w-4 h-4" />
              </Button>
            ) : (
              <button
                type="button"
                onClick={onSkipOrClose}
                className="text-xs font-medium text-[var(--apple-text-secondary)] hover:text-[var(--apple-text-primary)] px-2.5 py-1.5 rounded-full hover:bg-[var(--apple-surface-secondary)] transition-colors cursor-pointer"
              >
                {isFa ? "رد شدن" : "Skip"}
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-3xl mx-auto px-4 sm:px-6 py-6 sm:py-10 flex flex-col gap-6">
        {/* Step Indicator */}
        <nav
          aria-label={isFa ? "مراحل راه‌اندازی" : "Setup steps"}
          className="flex items-center justify-between gap-2 p-1.5 rounded-2xl bg-[var(--apple-surface)] border border-[var(--apple-border)] shadow-xs"
        >
          {stepsMeta.map((item) => {
            const isActive = step === item.id;
            const isCompleted = step > item.id;
            const canClick = item.id < step || (item.id === 2 && step1Valid) || (item.id === 3 && step1Valid);

            return (
              <button
                key={item.id}
                type="button"
                disabled={!canClick}
                onClick={() => {
                  if (canClick) setStep(item.id);
                }}
                className={`flex-1 flex items-center justify-center gap-2 py-2 px-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer disabled:cursor-default ${
                  isActive
                    ? "bg-gradient-to-r from-[#ff6947] to-[#ff3b30] text-white shadow-sm"
                    : isCompleted
                    ? "text-[var(--apple-text-primary)] hover:bg-[var(--apple-surface-secondary)]"
                    : "text-[var(--apple-text-tertiary)]"
                }`}
              >
                <span
                  className={`w-5 h-5 rounded-full flex items-center justify-center text-[11px] font-bold shrink-0 ${
                    isActive
                      ? "bg-white/20 text-white"
                      : isCompleted
                      ? "bg-[#30d158]/15 text-[#30d158]"
                      : "bg-[var(--apple-surface-secondary)] text-[var(--apple-text-tertiary)]"
                  }`}
                >
                  {isCompleted ? <Check className="w-3 h-3 stroke-[3]" /> : formatNumber(item.id, isFa)}
                </span>
                <span className="truncate">{isFa ? item.labelFa : item.labelEn}</span>
              </button>
            );
          })}
        </nav>

        {/* STEP 1: BODY METRICS */}
        {step === 1 && (
          <section className="apple-card p-5 sm:p-8 flex flex-col gap-6">
            <div className="flex flex-col gap-1.5">
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[var(--apple-text-primary)]">
                {isRecalculate
                  ? isFa
                    ? "به‌روزرسانی مشخصات بدنی"
                    : "Update your body profile"
                  : isFa
                  ? "به نوتری‌اسکن خوش آمدید"
                  : "Welcome to NutriScan"}
              </h1>
              <p className="text-xs sm:text-sm text-[var(--apple-text-secondary)] leading-relaxed max-w-xl">
                {isFa
                  ? "قد، وزن، سن و جنسیت خود را وارد کنید تا نیاز انرژی پایه و توزیع دقیق درشت‌مغذی‌های روزانه‌تان محاسبه شود."
                  : "Share your height, weight, age, and gender so we can calculate your daily energy baseline and build an accurate macro split."}
              </p>
            </div>

            {/* Gender */}
            <div className="flex flex-col gap-2">
              <span className="text-xs font-semibold text-[var(--apple-text-secondary)]">
                {isFa ? "جنسیت" : "Gender"}
              </span>
              <div
                role="radiogroup"
                aria-label={isFa ? "جنسیت" : "Gender"}
                className="grid grid-cols-3 gap-2.5"
              >
                {genderOptions.map((opt) => {
                  const active = gender === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => {
                        setGender(opt.id);
                        if (!hasCustomCalorieEdit) {
                          const nextBmr = calculateBMR(parsedWeight, parsedHeight, parsedAge, opt.id);
                          const nextTdee = calculateTDEE(nextBmr, activityLevel);
                          setCustomCalorieText(
                            String(calculateRecommendedCalories(nextTdee, selectedGoal, opt.id))
                          );
                        }
                      }}
                      className={`py-3 px-3 rounded-2xl border-2 text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                        active
                          ? "border-[#ff3b30] bg-[#ff3b30]/8 text-[#ff3b30]"
                          : "border-[var(--apple-border)] bg-[var(--apple-surface-secondary)] text-[var(--apple-text-primary)] hover:border-[var(--apple-border-strong)]"
                      }`}
                    >
                      <User className="w-4 h-4 shrink-0" />
                      <span>{isFa ? opt.labelFa : opt.labelEn}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Height, Weight, Age */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              <NumericMetricField
                label={isFa ? "قد" : "Height"}
                unit={isFa ? "سانتی‌متر" : "cm"}
                valueText={heightText}
                min={100}
                max={250}
                step={1}
                icon={Ruler}
                isFa={isFa}
                onTextChange={setHeightText}
                onStep={(d) => handleStepMetric(setHeightText, heightText, d, 100, 250, 174)}
                onBlurNormalize={() => {
                  if (heightInvalid) setHeightText(String(parsedHeight));
                }}
                errorText={
                  heightInvalid
                    ? isFa
                      ? "قد بین ۱۰۰ تا ۲۵۰ سانتی‌متر"
                      : "Enter 100–250 cm"
                    : undefined
                }
              />

              <NumericMetricField
                label={isFa ? "وزن" : "Weight"}
                unit={isFa ? "کیلوگرم" : "kg"}
                valueText={weightText}
                min={30}
                max={300}
                step={0.5}
                icon={Scale}
                isFa={isFa}
                onTextChange={setWeightText}
                onStep={(d) => handleStepMetric(setWeightText, weightText, d, 30, 300, 72)}
                onBlurNormalize={() => {
                  if (weightInvalid) setWeightText(String(parsedWeight));
                }}
                errorText={
                  weightInvalid
                    ? isFa
                      ? "وزن بین ۳۰ تا ۳۰۰ کیلوگرم"
                      : "Enter 30–300 kg"
                    : undefined
                }
              />

              <NumericMetricField
                label={isFa ? "سن" : "Age"}
                unit={isFa ? "سال" : "years"}
                valueText={ageText}
                min={12}
                max={110}
                step={1}
                icon={Activity}
                isFa={isFa}
                onTextChange={setAgeText}
                onStep={(d) => handleStepMetric(setAgeText, ageText, d, 12, 110, 27)}
                onBlurNormalize={() => {
                  if (ageInvalid) setAgeText(String(parsedAge));
                }}
                errorText={
                  ageInvalid
                    ? isFa
                      ? "سن بین ۱۲ تا ۱۱۰ سال"
                      : "Enter 12–110 yrs"
                    : undefined
                }
              />
            </div>

            {/* Activity Level */}
            <div className="flex flex-col gap-2">
              <span className="text-xs font-semibold text-[var(--apple-text-secondary)]">
                {isFa ? "سطح فعالیت روزانه" : "Daily Activity Level"}
              </span>
              <div
                role="radiogroup"
                aria-label={isFa ? "سطح فعالیت" : "Activity level"}
                className="grid grid-cols-2 sm:grid-cols-4 gap-2.5"
              >
                {activityOptions.map((opt) => {
                  const active = activityLevel === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => {
                        setActivityLevel(opt.id);
                        if (!hasCustomCalorieEdit) {
                          const nextTdee = calculateTDEE(liveBmr, opt.id);
                          setCustomCalorieText(
                            String(calculateRecommendedCalories(nextTdee, selectedGoal, gender))
                          );
                        }
                      }}
                      className={`p-3 rounded-2xl border-2 text-start flex flex-col gap-1 transition-all cursor-pointer ${
                        active
                          ? "border-[#ff3b30] bg-[#ff3b30]/8"
                          : "border-[var(--apple-border)] bg-[var(--apple-surface-secondary)] hover:border-[var(--apple-border-strong)]"
                      }`}
                    >
                      <span
                        className={`text-xs font-bold ${
                          active ? "text-[#ff3b30]" : "text-[var(--apple-text-primary)]"
                        }`}
                      >
                        {isFa ? opt.labelFa : opt.labelEn}
                      </span>
                      <span className="text-[11px] text-[var(--apple-text-tertiary)] leading-snug">
                        {isFa ? opt.descFa : opt.descEn}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Live Metabolic Preview Strip */}
            <div className="p-4 rounded-2xl bg-[var(--apple-surface-secondary)] border border-[var(--apple-border)] grid grid-cols-3 gap-3 text-center">
              <div className="flex flex-col gap-0.5">
                <span className="text-[11px] text-[var(--apple-text-tertiary)]">
                  {isFa ? "متابولیسم پایه (BMR)" : "Basal Rate (BMR)"}
                </span>
                <span className="text-base sm:text-lg font-extrabold tabular-nums text-[var(--apple-text-primary)]">
                  {formatNumber(liveBmr, isFa)}{" "}
                  <span className="text-[11px] font-medium text-[var(--apple-text-secondary)]">
                    {isFa ? "کالری" : "kcal"}
                  </span>
                </span>
              </div>

              <div className="flex flex-col gap-0.5 border-x border-[var(--apple-border)] px-2">
                <span className="text-[11px] text-[var(--apple-text-tertiary)]">
                  {isFa ? "کالری نگهداری (TDEE)" : "Maintenance (TDEE)"}
                </span>
                <span className="text-base sm:text-lg font-extrabold tabular-nums text-[#ff3b30]">
                  {formatNumber(liveTdee, isFa)}{" "}
                  <span className="text-[11px] font-medium text-[var(--apple-text-secondary)]">
                    {isFa ? "کالری" : "kcal"}
                  </span>
                </span>
              </div>

              <div className="flex flex-col gap-0.5">
                <span className="text-[11px] text-[var(--apple-text-tertiary)]">
                  {isFa ? "شاخص توده بدنی (BMI)" : "Body Mass Index"}
                </span>
                <span className="text-base sm:text-lg font-extrabold tabular-nums text-[var(--apple-text-primary)]">
                  {formatNumber(liveBmi.bmi, isFa, 1)}{" "}
                  <span className="text-[11px] font-medium text-[var(--apple-text-secondary)]">
                    ({bmiLabel(liveBmi.category)})
                  </span>
                </span>
              </div>
            </div>

            <div className="flex items-center justify-end pt-1">
              <Button
                size="lg"
                disabled={!step1Valid}
                onClick={() => {
                  if (!hasCustomCalorieEdit) {
                    setCustomCalorieText(String(recommendedForGoal));
                  }
                  setStep(2);
                }}
                className="w-full sm:w-auto gap-2"
              >
                <span>{isFa ? "ادامه: انتخاب هدف" : "Continue to Goal"}</span>
                <NextArrow className="w-4 h-4" />
              </Button>
            </div>
          </section>
        )}

        {/* STEP 2: GOAL & TARGET CALORIE */}
        {step === 2 && (
          <section className="apple-card p-5 sm:p-8 flex flex-col gap-6">
            <div className="flex flex-col gap-1.5">
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[var(--apple-text-primary)]">
                {isFa ? "هدف شما چیست؟" : "What do you want to do?"}
              </h2>
              <p className="text-xs sm:text-sm text-[var(--apple-text-secondary)] leading-relaxed">
                {isFa
                  ? "مسیر مورد نظرتان را انتخاب کنید و در صورت تمایل کالری هدف روزانه را مستقیماً وارد یا تنظیم کنید."
                  : "Pick your primary direction, then review or enter your exact daily target calories."}
              </p>
            </div>

            {/* Goal Cards */}
            <div
              role="radiogroup"
              aria-label={isFa ? "انتخاب هدف" : "Select your goal"}
              className="grid grid-cols-1 sm:grid-cols-2 gap-3"
            >
              {goalOptions.map((goal) => {
                const active = selectedGoal === goal.id;
                const Icon = goal.icon;
                const goalRecKcal = calculateRecommendedCalories(liveTdee, goal.id, gender);

                return (
                  <button
                    key={goal.id}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => handleSelectGoal(goal.id)}
                    className={`p-4 rounded-2xl border-2 text-start flex flex-col gap-2.5 transition-all cursor-pointer ${
                      active
                        ? "border-[#ff3b30] bg-[var(--apple-surface)] shadow-md shadow-[#ff3b30]/12"
                        : "border-[var(--apple-border)] bg-[var(--apple-surface-secondary)] hover:border-[var(--apple-border-strong)]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 w-full">
                      <div className="flex items-center gap-2.5">
                        <div
                          className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${
                            active
                              ? "bg-[#ff3b30]/15 text-[#ff3b30]"
                              : "bg-[var(--apple-surface)] text-[var(--apple-text-secondary)]"
                          }`}
                        >
                          <Icon className="w-4 h-4 stroke-[2.2]" />
                        </div>
                        <span
                          className={`text-sm font-bold ${
                            active ? "text-[#ff3b30]" : "text-[var(--apple-text-primary)]"
                          }`}
                        >
                          {isFa ? goal.titleFa : goal.titleEn}
                        </span>
                      </div>

                      <Badge variant={active ? "default" : "secondary"} className="text-[11px] tabular-nums">
                        {formatNumber(goalRecKcal, isFa)} {isFa ? "کالری" : "kcal"}
                      </Badge>
                    </div>

                    <p className="text-xs text-[var(--apple-text-secondary)] leading-relaxed">
                      {isFa ? goal.descFa : goal.descEn}
                    </p>

                    <div className="flex items-center justify-between pt-1 border-t border-[var(--apple-border)] text-[11px]">
                      <span className="text-[var(--apple-text-tertiary)] font-medium">
                        {isFa ? goal.badgeFa : goal.badgeEn}
                      </span>
                      {active && (
                        <span className="inline-flex items-center gap-1 font-semibold text-[#ff3b30]">
                          <Check className="w-3 h-3 stroke-[3]" />
                          {isFa ? "انتخاب شد" : "Selected"}
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Target Calorie Direct Entry + Slider */}
            <div className="p-5 rounded-2xl bg-[var(--apple-surface-secondary)] border border-[var(--apple-border)] flex flex-col gap-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex flex-col gap-0.5">
                  <label
                    htmlFor="onboarding-target-calories"
                    className="text-sm font-bold text-[var(--apple-text-primary)]"
                  >
                    {isFa ? "کالری هدف روزانه شما" : "Your Daily Target Calories"}
                  </label>
                  <span className="text-xs text-[var(--apple-text-secondary)]">
                    {isFa
                      ? `پیشنهاد هوشمند بر اساس مشخصات شما: ${formatNumber(recommendedForGoal, true)} کالری`
                      : `Recommended for your profile: ${formatNumber(recommendedForGoal, false)} kcal`}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <input
                    id="onboarding-target-calories"
                    type="number"
                    inputMode="numeric"
                    min={900}
                    max={6000}
                    step={10}
                    value={customCalorieText}
                    onChange={(e) => {
                      setHasCustomCalorieEdit(true);
                      setCustomCalorieText(e.target.value);
                    }}
                    onBlur={() => {
                      const v = Number(customCalorieText);
                      if (isNaN(v) || v < 900) {
                        setCustomCalorieText(String(recommendedForGoal));
                        setHasCustomCalorieEdit(false);
                      } else if (v > 6000) {
                        setCustomCalorieText("6000");
                      }
                    }}
                    className="w-28 h-11 px-3 text-center text-lg font-extrabold tabular-nums bg-[var(--apple-surface)] border border-[var(--apple-border)] rounded-xl text-[var(--apple-text-primary)]"
                  />
                  <span className="text-xs font-semibold text-[var(--apple-text-secondary)]">
                    {isFa ? "کالری" : "kcal"}
                  </span>

                  {hasCustomCalorieEdit && effectiveTargetCalories !== recommendedForGoal && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        setHasCustomCalorieEdit(false);
                        setCustomCalorieText(String(recommendedForGoal));
                      }}
                      className="text-xs gap-1 px-2.5"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>{isFa ? "بازنشانی" : "Reset"}</span>
                    </Button>
                  )}
                </div>
              </div>

              <AppleSlider
                value={effectiveTargetCalories}
                min={1000}
                max={4500}
                step={25}
                onChange={(val) => {
                  setHasCustomCalorieEdit(true);
                  setCustomCalorieText(String(val));
                }}
                color="calorie"
                unit={isFa ? "کالری" : "kcal"}
                ariaLabel={isFa ? "کالری هدف روزانه" : "Daily Target Calories"}
                isFa={isFa}
              />

              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="text-[var(--apple-text-secondary)] tabular-nums">
                  {calorieDeltaFromTdee === 0
                    ? isFa
                      ? "دقیقاً برابر با کالری نگهداری روزانه شما"
                      : "Matches your estimated maintenance (TDEE)"
                    : calorieDeltaFromTdee < 0
                    ? isFa
                      ? `${formatNumber(Math.abs(calorieDeltaFromTdee), true)} کالری کمتر از نگهداری روزانه (${formatNumber(liveTdee, true)})`
                      : `${formatNumber(Math.abs(calorieDeltaFromTdee), false)} kcal below maintenance (${formatNumber(liveTdee, false)})`
                    : isFa
                    ? `${formatNumber(calorieDeltaFromTdee, true)} کالری بیشتر از نگهداری روزانه (${formatNumber(liveTdee, true)})`
                    : `${formatNumber(calorieDeltaFromTdee, false)} kcal above maintenance (${formatNumber(liveTdee, false)})`}
                </span>

                {effectiveTargetCalories < liveBmr && (
                  <span className="text-[11px] font-semibold text-amber-500">
                    {isFa
                      ? "توجه: کمتر از متابولیسم پایه (BMR)"
                      : "Note: Below resting BMR"}
                  </span>
                )}
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 pt-1">
              <Button variant="secondary" size="lg" onClick={() => setStep(1)} className="gap-2">
                <PrevArrow className="w-4 h-4" />
                <span>{isFa ? "بازگشت" : "Back"}</span>
              </Button>

              <Button size="lg" onClick={() => setStep(3)} className="gap-2">
                <Sparkles className="w-4 h-4" />
                <span>{isFa ? "مشاهده توزیع انرژی" : "View Macro Distribution"}</span>
                <NextArrow className="w-4 h-4" />
              </Button>
            </div>
          </section>
        )}

        {/* STEP 3: PERSONALIZED MACRO ENERGY DISTRIBUTION */}
        {step === 3 && (
          <section className="apple-card p-5 sm:p-8 flex flex-col gap-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex flex-col gap-1.5">
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#30d158]">
                  <ShieldCheck className="w-4 h-4" />
                  <span>
                    {isFa ? "محاسبه‌شده بر اساس مشخصات بدنی شما" : "Tailored to your body metrics"}
                  </span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[var(--apple-text-primary)]">
                  {isFa ? "توزیع انرژی روزانه شما" : "Your Daily Energy Distribution"}
                </h2>
                <p className="text-xs sm:text-sm text-[var(--apple-text-secondary)]">
                  {isFa
                    ? `${formatNumber(parsedHeight, true)} سانتی‌متر · ${formatNumber(parsedWeight, true)} کیلوگرم · ${formatNumber(parsedAge, true)} سال`
                    : `${parsedHeight} cm · ${parsedWeight} kg · ${parsedAge} yrs`}
                </p>
              </div>

              <div className="self-center sm:self-auto shrink-0">
                <ActivityRing
                  current={distribution.totalMacroKcal}
                  goal={distribution.targetCalories}
                  size={128}
                  strokeWidth={11}
                  isFa={isFa}
                >
                  <span className="text-[10px] font-semibold text-[var(--apple-text-secondary)]">
                    {isFa ? "هدف روزانه" : "Daily Target"}
                  </span>
                  <span className="text-xl font-extrabold tabular-nums text-[var(--apple-text-primary)]">
                    {formatNumber(distribution.targetCalories, isFa)}
                  </span>
                  <span className="text-[10px] text-[var(--apple-text-tertiary)]">
                    {isFa ? "کالری" : "kcal"}
                  </span>
                </ActivityRing>
              </div>
            </div>

            {/* Visual Energy Split Stacked Bar */}
            <div className="p-4 rounded-2xl bg-[var(--apple-surface-secondary)] border border-[var(--apple-border)] flex flex-col gap-3">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-[var(--apple-text-primary)]">
                  {isFa ? "سهم انرژی درشت‌مغذی‌ها" : "Macro Energy Split"}
                </span>
                <span className="text-[var(--apple-text-secondary)] tabular-nums">
                  {isFa
                    ? `${formatNumber(distribution.totalMacroKcal, true)} کالری دقیق`
                    : `${formatNumber(distribution.totalMacroKcal, false)} kcal balanced`}
                </span>
              </div>

              <div className="w-full h-3.5 rounded-full bg-black/[0.06] dark:bg-white/[0.08] overflow-hidden flex">
                <div
                  style={{ width: `${distribution.proteinPct}%` }}
                  className="h-full bg-[#0a84ff] transition-[width] duration-300"
                  title={`${isFa ? "پروتئین" : "Protein"}: ${distribution.proteinPct}%`}
                />
                <div
                  style={{ width: `${distribution.carbsPct}%` }}
                  className="h-full bg-[#ff9f0a] transition-[width] duration-300"
                  title={`${isFa ? "کربوهیدرات" : "Carbs"}: ${distribution.carbsPct}%`}
                />
                <div
                  style={{ width: `${distribution.fatPct}%` }}
                  className="h-full bg-[#ff375f] transition-[width] duration-300"
                  title={`${isFa ? "چربی" : "Fat"}: ${distribution.fatPct}%`}
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 text-xs tabular-nums">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#0a84ff]" />
                  <span className="text-[var(--apple-text-secondary)]">
                    {isFa ? "پروتئین" : "Protein"}
                  </span>
                  <strong className="text-[var(--apple-text-primary)]">
                    {formatNumber(distribution.proteinPct, isFa)}{isFa ? "٪" : "%"}
                  </strong>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#ff9f0a]" />
                  <span className="text-[var(--apple-text-secondary)]">
                    {isFa ? "کربوهیدرات" : "Carbs"}
                  </span>
                  <strong className="text-[var(--apple-text-primary)]">
                    {formatNumber(distribution.carbsPct, isFa)}{isFa ? "٪" : "%"}
                  </strong>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#ff375f]" />
                  <span className="text-[var(--apple-text-secondary)]">
                    {isFa ? "چربی" : "Fat"}
                  </span>
                  <strong className="text-[var(--apple-text-primary)]">
                    {formatNumber(distribution.fatPct, isFa)}{isFa ? "٪" : "%"}
                  </strong>
                </span>
              </div>
            </div>

            {/* Three Macro Breakdown Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {/* Protein */}
              <div className="p-4 rounded-2xl bg-[var(--macro-protein-bg)] border border-[#0a84ff]/25 flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-[#0a84ff]">
                    <Zap className="w-4 h-4 stroke-[2.2]" />
                    <span className="text-xs font-bold">{isFa ? "پروتئین" : "Protein"}</span>
                  </div>
                  <span className="text-xs font-bold text-[#0a84ff] tabular-nums">
                    {formatNumber(distribution.proteinPct, isFa)}{isFa ? "٪" : "%"}
                  </span>
                </div>
                <div className="text-2xl font-extrabold tabular-nums text-[var(--apple-text-primary)]">
                  {formatNumber(distribution.proteinGrams, isFa)}{" "}
                  <span className="text-xs font-semibold text-[var(--apple-text-secondary)]">
                    {isFa ? "گرم / روز" : "g / day"}
                  </span>
                </div>
                <div className="flex items-center justify-between text-[11px] text-[var(--apple-text-secondary)] tabular-nums pt-1 border-t border-[#0a84ff]/15">
                  <span>
                    {formatNumber(distribution.proteinKcal, isFa)} {isFa ? "کالری" : "kcal"}
                  </span>
                  <span>
                    {formatNumber(distribution.proteinPerKg, isFa, 1)}{" "}
                    {isFa ? "گرم/کیلوگرم" : "g/kg"}
                  </span>
                </div>
              </div>

              {/* Carbs */}
              <div className="p-4 rounded-2xl bg-[var(--macro-carbs-bg)] border border-[#ff9f0a]/25 flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-[#ff9f0a]">
                    <Wheat className="w-4 h-4 stroke-[2.2]" />
                    <span className="text-xs font-bold">{isFa ? "کربوهیدرات" : "Carbs"}</span>
                  </div>
                  <span className="text-xs font-bold text-[#ff9f0a] tabular-nums">
                    {formatNumber(distribution.carbsPct, isFa)}{isFa ? "٪" : "%"}
                  </span>
                </div>
                <div className="text-2xl font-extrabold tabular-nums text-[var(--apple-text-primary)]">
                  {formatNumber(distribution.carbsGrams, isFa)}{" "}
                  <span className="text-xs font-semibold text-[var(--apple-text-secondary)]">
                    {isFa ? "گرم / روز" : "g / day"}
                  </span>
                </div>
                <div className="flex items-center justify-between text-[11px] text-[var(--apple-text-secondary)] tabular-nums pt-1 border-t border-[#ff9f0a]/15">
                  <span>
                    {formatNumber(distribution.carbsKcal, isFa)} {isFa ? "کالری" : "kcal"}
                  </span>
                  <span>
                    {formatNumber(distribution.carbsPerKg, isFa, 1)}{" "}
                    {isFa ? "گرم/کیلوگرم" : "g/kg"}
                  </span>
                </div>
              </div>

              {/* Fat */}
              <div className="p-4 rounded-2xl bg-[var(--macro-fat-bg)] border border-[#ff375f]/25 flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-[#ff375f]">
                    <Droplet className="w-4 h-4 stroke-[2.2]" />
                    <span className="text-xs font-bold">{isFa ? "چربی سالم" : "Healthy Fat"}</span>
                  </div>
                  <span className="text-xs font-bold text-[#ff375f] tabular-nums">
                    {formatNumber(distribution.fatPct, isFa)}{isFa ? "٪" : "%"}
                  </span>
                </div>
                <div className="text-2xl font-extrabold tabular-nums text-[var(--apple-text-primary)]">
                  {formatNumber(distribution.fatGrams, isFa)}{" "}
                  <span className="text-xs font-semibold text-[var(--apple-text-secondary)]">
                    {isFa ? "گرم / روز" : "g / day"}
                  </span>
                </div>
                <div className="flex items-center justify-between text-[11px] text-[var(--apple-text-secondary)] tabular-nums pt-1 border-t border-[#ff375f]/15">
                  <span>
                    {formatNumber(distribution.fatKcal, isFa)} {isFa ? "کالری" : "kcal"}
                  </span>
                  <span>
                    {formatNumber(distribution.fatPerKg, isFa, 1)}{" "}
                    {isFa ? "گرم/کیلوگرم" : "g/kg"}
                  </span>
                </div>
              </div>
            </div>

            {/* Daily Micronutrient & Hydration Guidance */}
            <div className="grid grid-cols-3 gap-2.5 text-center">
              <div className="p-3 rounded-2xl bg-[var(--apple-surface-secondary)] border border-[var(--apple-border)] flex flex-col gap-0.5">
                <span className="text-[11px] text-[var(--apple-text-tertiary)]">
                  {isFa ? "فیبر پیشنهادی" : "Fiber Target"}
                </span>
                <span className="text-sm sm:text-base font-bold tabular-nums text-[#30d158]">
                  {formatNumber(distribution.fiberGrams, isFa)} {isFa ? "گرم" : "g"}
                </span>
              </div>

              <div className="p-3 rounded-2xl bg-[var(--apple-surface-secondary)] border border-[var(--apple-border)] flex flex-col gap-0.5">
                <span className="text-[11px] text-[var(--apple-text-tertiary)] inline-flex items-center justify-center gap-1">
                  <Droplets className="w-3 h-3 text-[#32ade6]" />
                  <span>{isFa ? "آب روزانه" : "Hydration"}</span>
                </span>
                <span className="text-sm sm:text-base font-bold tabular-nums text-[#32ade6]">
                  {formatNumber(distribution.waterGlasses, isFa)}{" "}
                  {isFa ? "لیوان" : "glasses"}
                </span>
              </div>

              <div className="p-3 rounded-2xl bg-[var(--apple-surface-secondary)] border border-[var(--apple-border)] flex flex-col gap-0.5">
                <span className="text-[11px] text-[var(--apple-text-tertiary)]">
                  {isFa ? "سقف سدیم" : "Sodium Limit"}
                </span>
                <span className="text-sm sm:text-base font-bold tabular-nums text-[var(--apple-text-primary)]">
                  {formatNumber(distribution.sodiumMg, isFa)}{" "}
                  <span className="text-[11px] font-medium text-[var(--apple-text-secondary)]">
                    mg
                  </span>
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 pt-1">
              <Button variant="secondary" size="lg" onClick={() => setStep(2)} className="gap-2">
                <PrevArrow className="w-4 h-4" />
                <span>{isFa ? "تنظیم هدف" : "Adjust Goal"}</span>
              </Button>

              <Button size="lg" onClick={handleFinish} className="gap-2 px-7">
                <Check className="w-4 h-4 stroke-[2.5]" />
                <span>
                  {isRecalculate
                    ? isFa
                      ? "اعمال برنامه جدید"
                      : "Apply New Plan"
                    : isFa
                    ? "شروع ردیابی تغذیه"
                    : "Start Tracking"}
                </span>
              </Button>
            </div>
          </section>
        )}
      </main>
    </div>
  );
};

export default WelcomeOnboarding;
