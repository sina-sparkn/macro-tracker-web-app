import React, { useMemo, useState, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Dumbbell,
  Flame,
  Globe,
  Laptop,
  Minus,
  Moon,
  Plus,
  RotateCcw,
  Scale,
  Sun,
  TrendingDown,
  X
} from "./icons";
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
import { Button } from "./ui/button";

gsap.registerPlugin(useGSAP);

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

export const WelcomeOnboarding: React.FC<WelcomeOnboardingProps> = ({
  initialProfile,
  themeMode,
  isRecalculate = false,
  onSelectTheme,
  onToggleLanguage,
  onComplete,
  onSkipOrClose
}) => {
  const currentLang = initialProfile.language || "en";
  const isFa = currentLang === "fa";
  const containerRef = useRef<HTMLDivElement | null>(null);

  const [step, setStep] = useState<OnboardingStep>(1);

  // Step 1: Biometrics
  const [gender, setGender] = useState<GenderOption>(initialProfile.gender || "male");
  const [ageText, setAgeText] = useState<string>(String(initialProfile.age ?? 27));
  const [heightText, setHeightText] = useState<string>(String(initialProfile.heightCm ?? 174));
  const [weightText, setWeightText] = useState<string>(String(initialProfile.weightKg ?? 72));
  const [activityLevel, setActivityLevel] = useState<ActivityLevel>(
    initialProfile.activityLevel || "light"
  );

  // Step 2: Goal + Target Calories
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

  // Subtle curtain reveal whenever step changes
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add({ reduceMotion: "(prefers-reduced-motion: reduce)" }, (ctx) => {
        if (ctx.conditions?.reduceMotion) return;
        gsap.from(".ns-ob-line", {
          yPercent: 112,
          duration: 0.65,
          stagger: 0.06,
          ease: "power4.out",
          clearProps: "transform"
        });
        gsap.from(".ns-ob-body", {
          y: 12,
          autoAlpha: 0,
          duration: 0.4,
          ease: "power2.out",
          clearProps: "transform,opacity,visibility"
        });
      });
      return () => mm.revert();
    },
    { scope: containerRef, dependencies: [step, isFa], revertOnUpdate: true }
  );

  const handleSelectGoal = (goal: GoalPresetType) => {
    setSelectedGoal(goal);
    setHasCustomCalorieEdit(false);
    setCustomCalorieText(String(calculateRecommendedCalories(liveTdee, goal, gender)));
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
  const heightInvalid = heightText.trim() === "" || Number(heightText) < 100 || Number(heightText) > 250;
  const weightInvalid = weightText.trim() === "" || Number(weightText) < 30 || Number(weightText) > 300;
  const step1Valid = !ageInvalid && !heightInvalid && !weightInvalid;
  const calorieDeltaFromTdee = effectiveTargetCalories - liveTdee;

  const handleFinish = () => {
    onComplete({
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
    });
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
    { id: "sedentary", labelEn: "Sedentary", labelFa: "کم‌تحرک", descEn: "Desk job, minimal exercise", descFa: "کار نشسته، تحرک کم" },
    { id: "light", labelEn: "Light", labelFa: "سبک", descEn: "1–3 light workouts / week", descFa: "۱ تا ۳ روز ورزش سبک" },
    { id: "moderate", labelEn: "Moderate", labelFa: "متوسط", descEn: "3–5 workouts / week", descFa: "۳ تا ۵ روز تمرین در هفته" },
    { id: "active", labelEn: "Active", labelFa: "پرتحرک", descEn: "Daily intense training", descFa: "تمرین روزانه و پرتحرک" }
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
    { id: "weight-loss", titleEn: "Lose weight", titleFa: "کاهش وزن", descEn: "Controlled deficit preserving lean muscle.", descFa: "کسری کنترل‌شده کالری با حفظ عضله.", badgeEn: "~20% deficit", badgeFa: "حدود ۲۰٪ کسری", icon: TrendingDown },
    { id: "balanced", titleEn: "Maintain", titleFa: "تثبیت و تعادل", descEn: "Steady energy aligned with maintenance.", descFa: "انرژی پایدار هماهنگ با سوخت‌وساز.", badgeEn: "Maintenance", badgeFa: "کالری نگهداری", icon: Scale },
    { id: "muscle", titleEn: "Build muscle", titleFa: "عضله‌سازی", descEn: "Clean surplus with elevated protein.", descFa: "مازاد هدفمند با پروتئین بالا.", badgeEn: "+300 kcal", badgeFa: "+۳۰۰ کالری", icon: Dumbbell },
    { id: "keto", titleEn: "Keto / low-carb", titleFa: "کتوژنیک", descEn: "Very low carbs fueled by healthy fats.", descFa: "کربوهیدرات کم با چربی‌های سالم.", badgeEn: "~6% carbs", badgeFa: "حدود ۶٪ کربوهیدرات", icon: Flame }
  ];

  const bmiLabel = (cat: typeof liveBmi.category) => {
    if (isFa) {
      return cat === "underweight" ? "کم‌وزن" : cat === "normal" ? "نرمال" : cat === "overweight" ? "اضافه‌وزن" : "چاقی";
    }
    return cat === "underweight" ? "Underweight" : cat === "normal" ? "Normal" : cat === "overweight" ? "Overweight" : "Elevated";
  };

  const stepsMeta = [
    { id: 1 as const, labelEn: "Body profile", labelFa: "مشخصات بدنی" },
    { id: 2 as const, labelEn: "Goal & calories", labelFa: "هدف و کالری" },
    { id: 3 as const, labelEn: "Macro split", labelFa: "توزیع انرژی" }
  ];

  const NextArrow = isFa ? ArrowLeft : ArrowRight;
  const PrevArrow = isFa ? ArrowRight : ArrowLeft;

  const metricFields = [
    {
      label: isFa ? "قد" : "Height",
      unit: isFa ? "سانتی‌متر" : "cm",
      valueText: heightText,
      min: 100,
      max: 250,
      step: 1,
      invalid: heightInvalid,
      error: isFa ? "بین ۱۰۰ تا ۲۵۰" : "100–250 cm",
      onChange: setHeightText,
      onStep: (d: number) => handleStepMetric(setHeightText, heightText, d, 100, 250, 174),
      onBlur: () => { if (heightInvalid) setHeightText(String(parsedHeight)); }
    },
    {
      label: isFa ? "وزن" : "Weight",
      unit: isFa ? "کیلوگرم" : "kg",
      valueText: weightText,
      min: 30,
      max: 300,
      step: 0.5,
      invalid: weightInvalid,
      error: isFa ? "بین ۳۰ تا ۳۰۰" : "30–300 kg",
      onChange: setWeightText,
      onStep: (d: number) => handleStepMetric(setWeightText, weightText, d, 30, 300, 72),
      onBlur: () => { if (weightInvalid) setWeightText(String(parsedWeight)); }
    },
    {
      label: isFa ? "سن" : "Age",
      unit: isFa ? "سال" : "years",
      valueText: ageText,
      min: 12,
      max: 110,
      step: 1,
      invalid: ageInvalid,
      error: isFa ? "بین ۱۲ تا ۱۱۰" : "12–110 yrs",
      onChange: setAgeText,
      onStep: (d: number) => handleStepMetric(setAgeText, ageText, d, 12, 110, 27),
      onBlur: () => { if (ageInvalid) setAgeText(String(parsedAge)); }
    }
  ];

  const heroTitleLines: [string, string, string] =
    step === 1
      ? isFa ? ["مشخصات", "بدنی شما", "در یک گام."] : ["TELL US", "ABOUT", "YOUR BODY."]
      : step === 2
      ? isFa ? ["مسیر و", "هدف روزانه", "را برگزینید."] : ["CHOOSE", "YOUR DAILY", "DIRECTION."]
      : isFa ? ["برنامه شما", "آماده", "ردیابی است."] : ["YOUR PLAN", "IS READY", "TO TRACK."];

  const heroSubtitle =
    step === 1
      ? isFa
        ? "قد، وزن، سن و سطح فعالیت خود را وارد کنید تا نیاز انرژی پایه به صورت زنده محاسبه شود."
        : "Enter your measurements and activity level to calculate your live energy baseline."
      : step === 2
      ? isFa
        ? "هدف تغذیه‌ای خود را انتخاب کنید و در صورت تمایل سقف کالری روزانه را تنظیم نمایید."
        : "Select a direction below or dial in your exact daily calorie target."
      : isFa
        ? "توزیع پروتئین، کربوهیدرات و چربی بر اساس مشخصات بدنی شما تنظیم شده است."
        : "Your daily protein, carbs, and healthy fat split is balanced to your body metrics.";

  return (
    <div
      ref={containerRef}
      dir={isFa ? "rtl" : "ltr"}
      lang={isFa ? "fa" : "en"}
      className="fixed inset-0 z-50 overflow-y-auto bg-[var(--ns-bg)] text-[var(--ns-ink)] flex flex-col"
    >
      {/* FULL-BLEED TOP COMMAND BAR (MATCHES MAIN HEADER) */}
      <header className="sticky top-0 z-30 w-full apple-glass-bar border-b border-[var(--ns-border)] shrink-0">
        <div className="w-full px-4 sm:px-8 lg:px-10 h-16 flex items-center justify-between gap-4">
          <span className="font-display font-extrabold text-lg sm:text-xl tracking-tight text-[var(--ns-ink)] leading-none shrink-0">
            {isFa ? "نوتری‌اسکن" : "NUTRISCAN"}
          </span>

          {/* Flush Underline Step Rail */}
          <nav
            aria-label={isFa ? "مراحل راه‌اندازی" : "Setup steps"}
            className="hidden md:flex items-center h-full gap-1"
          >
            {stepsMeta.map((item) => {
              const active = step === item.id;
              const completed = step > item.id;
              const canClick = item.id < step || step1Valid;
              return (
                <button
                  key={item.id}
                  type="button"
                  disabled={!canClick}
                  onClick={() => canClick && setStep(item.id)}
                  className={`h-full px-4 inline-flex items-center gap-2 text-xs sm:text-sm border-b-2 transition-colors cursor-pointer disabled:cursor-default ${
                    active
                      ? "border-[var(--ns-accent)] text-[var(--ns-ink)] font-bold"
                      : completed
                      ? "border-transparent text-[var(--ns-ink)] hover:text-[var(--ns-accent)] font-medium"
                      : "border-transparent text-[var(--ns-ink-tertiary)] font-medium"
                  }`}
                >
                  <span className="tabular-nums text-[11px] font-bold">
                    {completed ? <Check className="w-3.5 h-3.5 text-[var(--ns-emerald)]" /> : formatNumber(item.id, isFa)}
                  </span>
                  <span>{isFa ? item.labelFa : item.labelEn}</span>
                </button>
              );
            })}
          </nav>

          {/* Controls */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <div
              role="radiogroup"
              aria-label={isFa ? "انتخاب پوسته" : "Theme"}
              className="hidden xs:inline-flex items-center border border-[var(--ns-border)] rounded-[4px] p-0.5 h-9"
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
                  className={`w-8 h-7 rounded-[2px] flex items-center justify-center transition-colors cursor-pointer ${
                    themeMode === id
                      ? "bg-[var(--ns-ink)] text-[var(--ns-surface)]"
                      : "text-[var(--ns-ink-secondary)] hover:text-[var(--ns-ink)]"
                  }`}
                >
                  <ThemeIcon className="w-3.5 h-3.5" />
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={onToggleLanguage}
              className="h-9 px-3 rounded-[4px] border border-[var(--ns-border)] hover:border-[var(--ns-ink)] inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--ns-ink)] transition-colors cursor-pointer"
            >
              <Globe className="w-3.5 h-3.5 text-[var(--ns-accent)]" />
              <span>{isFa ? "EN" : "FA"}</span>
            </button>

            {isRecalculate ? (
              <button
                type="button"
                onClick={onSkipOrClose}
                aria-label={isFa ? "بستن" : "Close"}
                className="w-9 h-9 rounded-[4px] border border-[var(--ns-border)] flex items-center justify-center text-[var(--ns-ink)] hover:bg-[var(--ns-ink)] hover:text-[var(--ns-surface)] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={onSkipOrClose}
                className="h-9 px-3 text-xs font-semibold text-[var(--ns-ink-secondary)] hover:text-[var(--ns-ink)] transition-colors cursor-pointer"
              >
                {isFa ? "رد شدن" : "Skip"}
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Mobile Step Strip */}
      <div className="md:hidden grid grid-cols-3 border-b border-[var(--ns-border)] bg-[var(--ns-surface)] shrink-0">
        {stepsMeta.map((item) => {
          const active = step === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => (item.id < step || step1Valid) && setStep(item.id)}
              className={`py-2.5 text-[11px] font-semibold border-b-2 transition-colors ${
                active ? "border-[var(--ns-accent)] text-[var(--ns-ink)]" : "border-transparent text-[var(--ns-ink-tertiary)]"
              }`}
            >
              {formatNumber(item.id, isFa)}. {isFa ? item.labelFa : item.labelEn}
            </button>
          );
        })}
      </div>

      {/* FULL-BLEED SPLIT MAIN STAGE */}
      <div className="flex-1 w-full grid grid-cols-1 lg:grid-cols-12 min-h-0">
        {/* LEFT 7 COLS: Monumental Headline & Flush Hairline Form */}
        <main className="lg:col-span-7 bg-[var(--ns-bg)] lg:border-e border-[var(--ns-border)] flex flex-col justify-between">
          <div className="flex flex-col">
            {/* Editorial Headline Block */}
            <div className="px-5 sm:px-8 lg:px-12 py-8 sm:py-10 border-b border-[var(--ns-border)] flex flex-col gap-4">
              <h1 className="font-display font-extrabold text-[var(--ns-ink)] tracking-tight leading-[0.95] text-[clamp(2.25rem,4.6vw,4.1rem)]">
                <span className="ns-reveal-mask">
                  <span className="ns-ob-line block">{heroTitleLines[0]}</span>
                </span>
                <span className="ns-reveal-mask">
                  <span className="ns-ob-line block">{heroTitleLines[1]}</span>
                </span>
                <span className="ns-reveal-mask">
                  <span className="ns-ob-line block text-[var(--ns-accent)]">{heroTitleLines[2]}</span>
                </span>
              </h1>
              <p className="text-sm text-[var(--ns-ink-secondary)] max-w-[52ch] leading-relaxed">
                {heroSubtitle}
              </p>
            </div>

            {/* STEP BODY */}
            <div className="ns-ob-body flex flex-col">
              {/* ---------- STEP 1: BODY PROFILE ---------- */}
              {step === 1 && (
                <>
                  {/* Gender Row */}
                  <div className="border-b border-[var(--ns-border)]">
                    <div className="px-5 sm:px-8 lg:px-12 py-2.5 text-[11px] font-semibold text-[var(--ns-ink-secondary)] border-b border-[var(--ns-border)] bg-[var(--ns-surface)]">
                      {isFa ? "جنسیت" : "Gender"}
                    </div>
                    <div role="radiogroup" className="grid grid-cols-3 divide-x divide-[var(--ns-border)] bg-[var(--ns-surface)]">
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
                                const nextTdee = calculateTDEE(calculateBMR(parsedWeight, parsedHeight, parsedAge, opt.id), activityLevel);
                                setCustomCalorieText(String(calculateRecommendedCalories(nextTdee, selectedGoal, opt.id)));
                              }
                            }}
                            className={`h-13 text-sm font-semibold transition-colors cursor-pointer ${
                              active
                                ? "bg-[var(--ns-ink)] text-[var(--ns-surface)]"
                                : "text-[var(--ns-ink)] hover:bg-[var(--ns-surface-secondary)]"
                            }`}
                          >
                            {isFa ? opt.labelFa : opt.labelEn}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Height / Weight / Age Hairline Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[var(--ns-border)] border-b border-[var(--ns-border)] bg-[var(--ns-surface)]">
                    {metricFields.map((f) => (
                      <div key={f.label} className="p-5 sm:p-6 flex flex-col gap-4">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-semibold text-[var(--ns-ink)]">{f.label}</span>
                          <span className="text-[var(--ns-ink-tertiary)]">{f.unit}</span>
                        </div>

                        <div className="flex items-center border border-[var(--ns-border-strong)] rounded-[3px] overflow-hidden">
                          <button
                            type="button"
                            onClick={() => f.onStep(-f.step)}
                            aria-label={`${isFa ? "کاهش" : "Decrease"} ${f.label}`}
                            className="w-10 h-11 flex items-center justify-center text-[var(--ns-ink)] hover:bg-[var(--ns-ink)] hover:text-[var(--ns-surface)] transition-colors cursor-pointer shrink-0"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <input
                            type="number"
                            inputMode="decimal"
                            min={f.min}
                            max={f.max}
                            value={f.valueText}
                            onChange={(e) => f.onChange(e.target.value)}
                            onBlur={f.onBlur}
                            aria-label={f.label}
                            className="w-full h-11 text-center text-xl font-bold tabular-nums !border-0 !border-x !border-[var(--ns-border)] !rounded-none !bg-transparent focus:!ring-0 focus:!shadow-none"
                          />
                          <button
                            type="button"
                            onClick={() => f.onStep(f.step)}
                            aria-label={`${isFa ? "افزایش" : "Increase"} ${f.label}`}
                            className="w-10 h-11 flex items-center justify-center text-[var(--ns-ink)] hover:bg-[var(--ns-ink)] hover:text-[var(--ns-surface)] transition-colors cursor-pointer shrink-0"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        {f.invalid && (
                          <span className="text-[11px] text-[var(--ns-ruby)] font-medium">{f.error}</span>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Activity Level Hairline Row */}
                  <div className="border-b border-[var(--ns-border)] bg-[var(--ns-surface)]">
                    <div className="px-5 sm:px-8 lg:px-12 py-2.5 text-[11px] font-semibold text-[var(--ns-ink-secondary)] border-b border-[var(--ns-border)]">
                      {isFa ? "سطح فعالیت روزانه" : "Daily activity level"}
                    </div>
                    <div role="radiogroup" className="grid grid-cols-2 sm:grid-cols-4 divide-x divide-y sm:divide-y-0 divide-[var(--ns-border)]">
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
                                setCustomCalorieText(String(calculateRecommendedCalories(nextTdee, selectedGoal, gender)));
                              }
                            }}
                            className={`p-5 text-start flex flex-col gap-1.5 transition-colors cursor-pointer ${
                              active
                                ? "bg-[var(--ns-accent)] text-white"
                                : "hover:bg-[var(--ns-surface-secondary)] text-[var(--ns-ink)]"
                            }`}
                          >
                            <span className="font-bold text-sm">{isFa ? opt.labelFa : opt.labelEn}</span>
                            <span className={`text-xs leading-snug ${active ? "text-white/80" : "text-[var(--ns-ink-secondary)]"}`}>
                              {isFa ? opt.descFa : opt.descEn}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </>
              )}

              {/* ---------- STEP 2: GOAL & CALORIES ---------- */}
              {step === 2 && (
                <>
                  <div role="radiogroup" className="grid grid-cols-1 sm:grid-cols-2 border-b border-[var(--ns-border)] divide-y sm:divide-y-0 bg-[var(--ns-surface)]">
                    {goalOptions.map((goal, idx) => {
                      const active = selectedGoal === goal.id;
                      const Icon = goal.icon;
                      const rec = calculateRecommendedCalories(liveTdee, goal.id, gender);
                      return (
                        <button
                          key={goal.id}
                          type="button"
                          role="radio"
                          aria-checked={active}
                          onClick={() => handleSelectGoal(goal.id)}
                          className={`p-6 sm:p-7 text-start flex flex-col justify-between gap-5 transition-colors cursor-pointer ${
                            idx % 2 === 0 ? "sm:border-e border-[var(--ns-border)]" : ""
                          } ${idx < 2 ? "sm:border-b border-[var(--ns-border)]" : ""} ${
                            active
                              ? "bg-[var(--ns-accent)] text-white"
                              : "hover:bg-[var(--ns-surface-secondary)] text-[var(--ns-ink)]"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2 w-full">
                            <div className="flex items-center gap-2.5">
                              <Icon className={`w-4 h-4 ${active ? "text-white" : "text-[var(--ns-accent)]"}`} />
                              <span className="font-bold text-base">{isFa ? goal.titleFa : goal.titleEn}</span>
                            </div>
                            <span className={`text-sm font-bold tabular-nums ${active ? "text-white" : "text-[var(--ns-ink)]"}`}>
                              {formatNumber(rec, isFa)} kcal
                            </span>
                          </div>
                          <p className={`text-xs leading-relaxed ${active ? "text-white/85" : "text-[var(--ns-ink-secondary)]"}`}>
                            {isFa ? goal.descFa : goal.descEn}
                          </p>
                          <div className={`text-[11px] font-medium flex items-center justify-between pt-3 border-t ${active ? "border-white/25 text-white/90" : "border-[var(--ns-border)] text-[var(--ns-ink-tertiary)]"}`}>
                            <span>{isFa ? goal.badgeFa : goal.badgeEn}</span>
                            {active && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Direct Calorie Target */}
                  <div className="px-5 sm:px-8 lg:px-12 py-7 border-b border-[var(--ns-border)] bg-[var(--ns-surface)] flex flex-col gap-5">
                    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                      <div>
                        <label htmlFor="onboarding-target-calories" className="text-sm font-bold text-[var(--ns-ink)] block">
                          {isFa ? "سقف کالری روزانه" : "Daily calorie target"}
                        </label>
                        <span className="text-xs text-[var(--ns-ink-secondary)] tabular-nums">
                          {isFa
                            ? `پیشنهاد: ${formatNumber(recommendedForGoal, true)} کالری`
                            : `Recommended: ${formatNumber(recommendedForGoal, false)} kcal`}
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
                          className="w-28 h-10 px-3 text-center text-lg font-bold tabular-nums rounded-[3px]"
                        />
                        <span className="text-xs text-[var(--ns-ink-secondary)]">{isFa ? "کالری" : "kcal"}</span>
                        {hasCustomCalorieEdit && effectiveTargetCalories !== recommendedForGoal && (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => {
                              setHasCustomCalorieEdit(false);
                              setCustomCalorieText(String(recommendedForGoal));
                            }}
                            className="h-10 px-3 text-xs rounded-[3px]"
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
                      ariaLabel={isFa ? "کالری هدف روزانه" : "Daily calorie target"}
                      isFa={isFa}
                    />
                  </div>
                </>
              )}

              {/* ---------- STEP 3: MACRO BREAKDOWN ---------- */}
              {step === 3 && (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[var(--ns-border)] border-b border-[var(--ns-border)] bg-[var(--ns-surface)]">
                    {[
                      { label: isFa ? "پروتئین" : "Protein", grams: distribution.proteinGrams, pct: distribution.proteinPct, kcal: distribution.proteinKcal, perKg: distribution.proteinPerKg, color: "var(--ns-cobalt)" },
                      { label: isFa ? "کربوهیدرات" : "Carbs", grams: distribution.carbsGrams, pct: distribution.carbsPct, kcal: distribution.carbsKcal, perKg: distribution.carbsPerKg, color: "var(--ns-saffron)" },
                      { label: isFa ? "چربی سالم" : "Healthy fat", grams: distribution.fatGrams, pct: distribution.fatPct, kcal: distribution.fatKcal, perKg: distribution.fatPerKg, color: "var(--ns-ruby)" }
                    ].map((m) => (
                      <div key={m.label} className="p-6 flex flex-col justify-between gap-5">
                        <div className="flex items-center justify-between">
                          <span className="h-[3px] w-8" style={{ backgroundColor: m.color }} />
                          <span className="text-xs font-bold tabular-nums" style={{ color: m.color }}>
                            {formatNumber(m.pct, isFa)}%
                          </span>
                        </div>
                        <div>
                          <span className="text-xs text-[var(--ns-ink-secondary)] block mb-1">{m.label}</span>
                          <div className="text-3xl font-bold tabular-nums text-[var(--ns-ink)] leading-none">
                            {formatNumber(m.grams, isFa)}
                            <span className="text-sm font-normal text-[var(--ns-ink-tertiary)] ms-1">
                              {isFa ? "گرم/روز" : "g/day"}
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center justify-between text-[11px] text-[var(--ns-ink-tertiary)] tabular-nums pt-3 border-t border-[var(--ns-border)]">
                          <span>{formatNumber(m.kcal, isFa)} kcal</span>
                          <span>{formatNumber(m.perKg, isFa, 1)} g/kg</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="grid grid-cols-3 divide-x divide-[var(--ns-border)] border-b border-[var(--ns-border)] bg-[var(--ns-surface)]">
                    <div className="p-5 sm:p-6 flex flex-col gap-1">
                      <span className="text-xs text-[var(--ns-ink-secondary)]">{isFa ? "فیبر" : "Fiber"}</span>
                      <span className="text-xl font-bold tabular-nums text-[var(--ns-ink)]">
                        {formatNumber(distribution.fiberGrams, isFa)}g
                      </span>
                    </div>
                    <div className="p-5 sm:p-6 flex flex-col gap-1">
                      <span className="text-xs text-[var(--ns-ink-secondary)]">{isFa ? "آب روزانه" : "Hydration"}</span>
                      <span className="text-xl font-bold tabular-nums text-[var(--ns-aqua)]">
                        {formatNumber(distribution.waterGlasses, isFa)} {isFa ? "لیوان" : "gl"}
                      </span>
                    </div>
                    <div className="p-5 sm:p-6 flex flex-col gap-1">
                      <span className="text-xs text-[var(--ns-ink-secondary)]">{isFa ? "سقف سدیم" : "Sodium cap"}</span>
                      <span className="text-xl font-bold tabular-nums text-[var(--ns-ink)]">
                        {formatNumber(distribution.sodiumMg, isFa)} mg
                      </span>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Step Footer Navigation */}
          <div className="px-5 sm:px-8 lg:px-12 py-6 flex items-center justify-between gap-3 bg-[var(--ns-bg)]">
            {step > 1 ? (
              <Button
                variant="outline"
                size="lg"
                onClick={() => setStep((step - 1) as OnboardingStep)}
                className="h-12 px-6 rounded-[4px] gap-2"
              >
                <PrevArrow className="w-4 h-4" />
                <span>{isFa ? "بازگشت" : "Back"}</span>
              </Button>
            ) : (
              <span className="text-xs text-[var(--ns-ink-tertiary)]">
                {isFa ? "مرحله ۱ از ۳" : "Step 1 of 3"}
              </span>
            )}

            {step < 3 ? (
              <Button
                size="lg"
                disabled={step === 1 && !step1Valid}
                onClick={() => {
                  if (step === 1 && !hasCustomCalorieEdit) {
                    setCustomCalorieText(String(recommendedForGoal));
                  }
                  setStep((step + 1) as OnboardingStep);
                }}
                className="h-12 px-8 rounded-[4px] font-bold gap-2"
              >
                <span>
                  {step === 1
                    ? isFa ? "ادامه: انتخاب هدف" : "Continue to goal"
                    : isFa ? "مشاهده توزیع انرژی" : "View macro split"}
                </span>
                <NextArrow className="w-4 h-4" />
              </Button>
            ) : (
              <Button size="lg" onClick={handleFinish} className="h-12 px-8 rounded-[4px] font-bold gap-2">
                <Check className="w-4 h-4 stroke-[2.5]" />
                <span>
                  {isRecalculate
                    ? isFa ? "اعمال برنامه جدید" : "Apply new plan"
                    : isFa ? "شروع ردیابی" : "Start tracking"}
                </span>
              </Button>
            )}
          </div>
        </main>

        {/* RIGHT 5 COLS: LIVE SOLID KLEIN ULTRAMARINE READOUT SLAB */}
        <aside className="lg:col-span-5 ns-cobalt-slab p-6 sm:p-8 lg:p-12 flex flex-col justify-between gap-10 text-white">
          <div className="relative z-10 flex items-center justify-between text-xs text-white/75 border-b border-white/20 pb-4">
            <span className="font-medium">
              {step === 1
                ? isFa ? "کالری نگهداری (TDEE)" : "Estimated maintenance (TDEE)"
                : step === 2
                ? isFa ? "هدف کالری روزانه" : "Daily calorie target"
                : isFa ? "برنامه متوازن روزانه" : "Daily macro target"}
            </span>
            <span className="font-bold text-white tabular-nums">
              {formatNumber(step, isFa)} / {formatNumber(3, isFa)}
            </span>
          </div>

          <div className="relative z-10 flex flex-col gap-3">
            <div className="font-extrabold tabular-nums leading-[0.95] tracking-tight text-[clamp(3.25rem,6vw,5.25rem)]">
              {formatNumber(step === 1 ? liveTdee : step === 2 ? effectiveTargetCalories : distribution.targetCalories, isFa)}
            </div>
            <div className="text-sm text-white/80 tabular-nums">
              {step === 1
                ? isFa
                  ? "کیلوکالری در روز بر اساس مشخصات فعلی"
                  : "kcal per day at your current activity level"
                : step === 2
                ? calorieDeltaFromTdee === 0
                  ? isFa ? "برابر با کالری نگهداری شما" : "Matches your estimated maintenance"
                  : calorieDeltaFromTdee < 0
                  ? isFa ? `${formatNumber(Math.abs(calorieDeltaFromTdee), true)} کالری کسری روزانه` : `${formatNumber(Math.abs(calorieDeltaFromTdee), false)} kcal below maintenance`
                  : isFa ? `${formatNumber(calorieDeltaFromTdee, true)} کالری مازاد روزانه` : `${formatNumber(calorieDeltaFromTdee, false)} kcal above maintenance`
                : isFa
                  ? `${formatNumber(distribution.totalMacroKcal, true)} کالری محاسبه‌شده`
                  : `${formatNumber(distribution.totalMacroKcal, false)} kcal balanced across macros`}
            </div>

            {/* Live Macro Split Bar on Steps 2–3, Step Bar on Step 1 */}
            <div className="w-full h-2 flex overflow-hidden mt-2 bg-white/20">
              {step === 1 ? (
                <div className="h-full bg-white transition-all duration-500" style={{ width: "33.3%" }} />
              ) : (
                <>
                  <div style={{ width: `${distribution.proteinPct}%` }} className="h-full bg-white transition-[width] duration-300" />
                  <div style={{ width: `${distribution.carbsPct}%` }} className="h-full bg-white/65 transition-[width] duration-300" />
                  <div style={{ width: `${distribution.fatPct}%` }} className="h-full bg-white/35 transition-[width] duration-300" />
                </>
              )}
            </div>
          </div>

          <div className="relative z-10 grid grid-cols-3 gap-4 border-t border-white/20 pt-5 tabular-nums">
            {step === 1 ? (
              <>
                <div className="flex flex-col gap-1">
                  <span className="text-[11px] text-white/75">{isFa ? "متابولیسم پایه" : "Basal (BMR)"}</span>
                  <span className="text-xl font-bold leading-none">{formatNumber(liveBmr, isFa)}</span>
                  <span className="text-[10px] text-white/65">kcal</span>
                </div>
                <div className="flex flex-col gap-1 border-s border-white/20 ps-4">
                  <span className="text-[11px] text-white/75">{isFa ? "شاخص BMI" : "Body mass"}</span>
                  <span className="text-xl font-bold leading-none">{formatNumber(liveBmi.bmi, isFa, 1)}</span>
                  <span className="text-[10px] text-white/65">{bmiLabel(liveBmi.category)}</span>
                </div>
                <div className="flex flex-col gap-1 border-s border-white/20 ps-4">
                  <span className="text-[11px] text-white/75">{isFa ? "قد / وزن" : "Profile"}</span>
                  <span className="text-base font-bold leading-tight">{formatNumber(parsedWeight, isFa)} kg</span>
                  <span className="text-[10px] text-white/65">{formatNumber(parsedHeight, isFa)} cm</span>
                </div>
              </>
            ) : (
              <>
                <div className="flex flex-col gap-1">
                  <span className="text-[11px] text-white/75">{isFa ? "پروتئین" : "Protein"}</span>
                  <span className="text-xl font-bold leading-none">{formatNumber(distribution.proteinGrams, isFa)}g</span>
                  <span className="text-[10px] text-white/65">{formatNumber(distribution.proteinPct, isFa)}%</span>
                </div>
                <div className="flex flex-col gap-1 border-s border-white/20 ps-4">
                  <span className="text-[11px] text-white/75">{isFa ? "کربوهیدرات" : "Carbs"}</span>
                  <span className="text-xl font-bold leading-none">{formatNumber(distribution.carbsGrams, isFa)}g</span>
                  <span className="text-[10px] text-white/65">{formatNumber(distribution.carbsPct, isFa)}%</span>
                </div>
                <div className="flex flex-col gap-1 border-s border-white/20 ps-4">
                  <span className="text-[11px] text-white/75">{isFa ? "چربی" : "Fat"}</span>
                  <span className="text-xl font-bold leading-none">{formatNumber(distribution.fatGrams, isFa)}g</span>
                  <span className="text-[10px] text-white/65">{formatNumber(distribution.fatPct, isFa)}%</span>
                </div>
              </>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
};

export default WelcomeOnboarding;
