import { ActivityLevel, GenderOption, GoalPresetType } from "../types";

export interface BiometricInputs {
  heightCm: number;
  weightKg: number;
  age: number;
  gender: GenderOption;
  activityLevel: ActivityLevel;
}

export interface MacroDistributionResult {
  bmr: number;
  tdee: number;
  bmi: number;
  bmiCategory: "underweight" | "normal" | "overweight" | "obese";
  recommendedCalories: number;
  targetCalories: number;
  proteinGrams: number;
  carbsGrams: number;
  fatGrams: number;
  proteinKcal: number;
  carbsKcal: number;
  fatKcal: number;
  totalMacroKcal: number;
  proteinPct: number;
  carbsPct: number;
  fatPct: number;
  proteinPerKg: number;
  carbsPerKg: number;
  fatPerKg: number;
  fiberGrams: number;
  waterGlasses: number;
  sodiumMg: number;
}

const ACTIVITY_MULTIPLIERS: Record<ActivityLevel, number> = {
  sedentary: 1.2,
  light: 1.375,
  moderate: 1.55,
  active: 1.725
};

function clamp(val: number, min: number, max: number): number {
  return Math.min(Math.max(val, min), max);
}

/**
 * Basal Metabolic Rate using the Mifflin-St Jeor equation.
 */
export function calculateBMR(
  weightKg: number,
  heightCm: number,
  age: number,
  gender: GenderOption
): number {
  const safeWeight = clamp(weightKg, 30, 300);
  const safeHeight = clamp(heightCm, 100, 250);
  const safeAge = clamp(age, 12, 110);
  const sexOffset = gender === "male" ? 5 : gender === "female" ? -161 : -78;
  return Math.round(10 * safeWeight + 6.25 * safeHeight - 5 * safeAge + sexOffset);
}

/**
 * Total Daily Energy Expenditure based on BMR and lifestyle activity multiplier.
 */
export function calculateTDEE(bmr: number, activityLevel: ActivityLevel): number {
  const multiplier = ACTIVITY_MULTIPLIERS[activityLevel] ?? ACTIVITY_MULTIPLIERS.light;
  return Math.round((bmr * multiplier) / 10) * 10;
}

/**
 * Computes BMI and standard clinical classification.
 */
export function calculateBMI(
  weightKg: number,
  heightCm: number
): { bmi: number; category: MacroDistributionResult["bmiCategory"] } {
  const heightM = clamp(heightCm, 100, 250) / 100;
  const bmi = Number((clamp(weightKg, 30, 300) / (heightM * heightM)).toFixed(1));
  let category: MacroDistributionResult["bmiCategory"] = "normal";
  if (bmi < 18.5) category = "underweight";
  else if (bmi < 25) category = "normal";
  else if (bmi < 30) category = "overweight";
  else category = "obese";
  return { bmi, category };
}

/**
 * Suggests an initial daily calorie target given TDEE, goal, and biological baseline.
 */
export function calculateRecommendedCalories(
  tdee: number,
  goal: GoalPresetType,
  gender: GenderOption
): number {
  const safeFloor = gender === "female" ? 1200 : 1400;
  let raw = tdee;

  switch (goal) {
    case "weight-loss":
      raw = Math.max(safeFloor, Math.round(tdee * 0.8));
      break;
    case "muscle":
      raw = tdee + 300;
      break;
    case "keto":
      raw = Math.max(safeFloor + 100, Math.round(tdee * 0.9));
      break;
    case "balanced":
    default:
      raw = tdee;
      break;
  }

  return Math.round(clamp(raw, 1000, 5000) / 10) * 10;
}

interface GoalMacroPolicy {
  proteinPerKg: number;
  proteinShareRange: [number, number];
  fatShareTarget: number;
  fatShareRange: [number, number];
  minFatPerKg: number;
}

const GOAL_MACRO_POLICIES: Record<Exclude<GoalPresetType, "keto">, GoalMacroPolicy> = {
  "weight-loss": {
    proteinPerKg: 1.85,
    proteinShareRange: [0.24, 0.38],
    fatShareTarget: 0.27,
    fatShareRange: [0.22, 0.35],
    minFatPerKg: 0.6
  },
  muscle: {
    proteinPerKg: 2.0,
    proteinShareRange: [0.22, 0.35],
    fatShareTarget: 0.25,
    fatShareRange: [0.2, 0.32],
    minFatPerKg: 0.7
  },
  balanced: {
    proteinPerKg: 1.45,
    proteinShareRange: [0.18, 0.3],
    fatShareTarget: 0.28,
    fatShareRange: [0.22, 0.35],
    minFatPerKg: 0.65
  }
};

/**
 * Generates an evidence-based, calorie-reconciled macronutrient and micronutrient
 * baseline distribution tailored to body metrics, goal, and target calories.
 */
export function calculateMacroDistribution(
  biometrics: BiometricInputs,
  goal: GoalPresetType,
  customTargetCalories?: number
): MacroDistributionResult {
  const safeWeight = clamp(biometrics.weightKg, 30, 300);
  const safeHeight = clamp(biometrics.heightCm, 100, 250);
  const safeAge = clamp(biometrics.age, 12, 110);

  const bmr = calculateBMR(safeWeight, safeHeight, safeAge, biometrics.gender);
  const tdee = calculateTDEE(bmr, biometrics.activityLevel);
  const { bmi, category: bmiCategory } = calculateBMI(safeWeight, safeHeight);
  const recommendedCalories = calculateRecommendedCalories(tdee, goal, biometrics.gender);
  const targetCalories = clamp(
    Math.round(customTargetCalories ?? recommendedCalories),
    900,
    6000
  );

  // Use lean-adjusted reference weight when BMI > 28 so protein targets remain realistic
  const heightM = safeHeight / 100;
  const referenceWeightAt25 = 25 * heightM * heightM;
  const effectiveWeight =
    bmi > 28
      ? referenceWeightAt25 + 0.4 * (safeWeight - referenceWeightAt25)
      : safeWeight;

  // Older adults (50+) benefit from slightly higher protein density to preserve lean tissue
  const ageProteinBonus = safeAge >= 50 ? 0.15 : 0;

  let proteinGrams = 0;
  let fatGrams = 0;
  let carbsGrams = 0;

  if (goal === "keto") {
    // Strict ketogenic cap: 5-7% of calories from carbs (20g - 40g)
    carbsGrams = Math.round(clamp((targetCalories * 0.06) / 4, 20, 40));

    const minProtein = (targetCalories * 0.2) / 4;
    const maxProtein = (targetCalories * 0.3) / 4;
    const rawProtein = effectiveWeight * (1.6 + ageProteinBonus);
    proteinGrams = Math.round(clamp(rawProtein, minProtein, maxProtein));

    const remainingKcal = Math.max(0, targetCalories - proteinGrams * 4 - carbsGrams * 4);
    fatGrams = Math.max(20, Math.round(remainingKcal / 9));

    // Reconcile rounding error on fat or protein so macro energy aligns cleanly with targetCalories
    const diff = targetCalories - (proteinGrams * 4 + carbsGrams * 4 + fatGrams * 9);
    if (Math.abs(diff) >= 4) {
      fatGrams = Math.max(20, fatGrams + Math.round(diff / 9));
    }
  } else {
    const policy = GOAL_MACRO_POLICIES[goal];

    const minProtein = (targetCalories * policy.proteinShareRange[0]) / 4;
    const maxProtein = (targetCalories * policy.proteinShareRange[1]) / 4;
    const rawProtein = effectiveWeight * (policy.proteinPerKg + ageProteinBonus);
    proteinGrams = Math.round(clamp(rawProtein, minProtein, maxProtein));

    const minFat = Math.max(
      effectiveWeight * policy.minFatPerKg,
      (targetCalories * policy.fatShareRange[0]) / 9
    );
    const maxFat = (targetCalories * policy.fatShareRange[1]) / 9;
    const rawFat = (targetCalories * policy.fatShareTarget) / 9;
    fatGrams = Math.round(clamp(rawFat, minFat, Math.max(minFat, maxFat)));

    const remainingKcal = Math.max(160, targetCalories - proteinGrams * 4 - fatGrams * 9);
    carbsGrams = Math.max(40, Math.round(remainingKcal / 4));

    // Fine-tune carbs by at most a few grams so total macro kcal matches targetCalories closely
    const delta = targetCalories - (proteinGrams * 4 + carbsGrams * 4 + fatGrams * 9);
    carbsGrams = Math.max(30, carbsGrams + Math.round(delta / 4));
  }

  const proteinKcal = proteinGrams * 4;
  const carbsKcal = carbsGrams * 4;
  const fatKcal = fatGrams * 9;
  const totalMacroKcal = proteinKcal + carbsKcal + fatKcal;
  const denom = totalMacroKcal > 0 ? totalMacroKcal : 1;

  const proteinPct = Math.round((proteinKcal / denom) * 100);
  const carbsPct = Math.round((carbsKcal / denom) * 100);
  const fatPct = Math.max(0, 100 - proteinPct - carbsPct);

  // Hydration: ~33ml per kg, converted to 250ml glasses (clamped 6 - 10)
  const activityWaterBonus =
    biometrics.activityLevel === "active"
      ? 2
      : biometrics.activityLevel === "moderate"
      ? 1
      : 0;
  const waterGlasses = clamp(
    Math.round((safeWeight * 33) / 250) + activityWaterBonus,
    6,
    10
  );

  // Dietary fiber: ~14g per 1,000 kcal (Institute of Medicine), slightly lower on strict keto
  const fiberGrams =
    goal === "keto"
      ? clamp(Math.round(carbsGrams * 0.55), 14, 24)
      : clamp(Math.round((targetCalories / 1000) * 14), 20, 45);

  // Sodium baseline: 2300mg standard, slightly higher electrolyte allowance for keto
  const sodiumMg = goal === "keto" ? 2800 : 2300;

  return {
    bmr,
    tdee,
    bmi,
    bmiCategory,
    recommendedCalories,
    targetCalories,
    proteinGrams,
    carbsGrams,
    fatGrams,
    proteinKcal,
    carbsKcal,
    fatKcal,
    totalMacroKcal,
    proteinPct,
    carbsPct,
    fatPct,
    proteinPerKg: Number((proteinGrams / safeWeight).toFixed(1)),
    carbsPerKg: Number((carbsGrams / safeWeight).toFixed(1)),
    fatPerKg: Number((fatGrams / safeWeight).toFixed(1)),
    fiberGrams,
    waterGlasses,
    sodiumMg
  };
}
