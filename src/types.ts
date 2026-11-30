export interface Vitamin {
  name: string;
  value: string;
  percentDV?: number;
}

export interface IngredientCost {
  name: string;
  amount: string;
  costToman: number;
  costUSD: number;
}

export interface EstimatedPrice {
  amountToman: number;
  amountUSD: number;
  confidence?: "high" | "medium" | "low";
}

export interface NotFoodState {
  reason: string;
  detectedObject?: string;
  preview?: string;
}

export interface ModelsBusyState {
  message: string;
}

export interface ScannedLabel {
  isFood?: boolean;
  notFoodReason?: string;
  detectedObject?: string;
  productName: string;
  brand: string;
  foodType?: "dish" | "packaged_food" | "beverage" | "not_food";
  cuisine?: string;
  servingSize: string;
  servingsPerContainer: number;
  calories: number;
  totalFat: number;
  saturatedFat?: number;
  transFat?: number;
  cholesterol?: number;
  sodium: number;
  totalCarbohydrate: number;
  dietaryFiber?: number;
  totalSugars?: number;
  addedSugars?: number;
  protein: number;
  vitamins?: Vitamin[];
  healthScore: number; // 1 to 100
  healthRatingLabel: string; // 'A - Excellent', 'B - Good', etc.
  summary: string;
  nutritionalHighlights: string[];
  nutritionalWarnings: string[];
  ingredientsList?: string[];
  estimatedPrice?: EstimatedPrice;
  ingredientCosts?: IngredientCost[];
  culturalNotes?: string;
  priceDisclaimer?: string;
  scannedAt?: string;
  id?: string;
  isDemoFallback?: boolean;
  apiKeyMissingNotice?: boolean;
  modelUsed?: string;
}

export interface FoodLogItem {
  id: string;
  entryDate?: string; // YYYY-MM-DD
  createdAt?: number;
  productName: string;
  brand: string;
  foodType?: "dish" | "packaged_food" | "beverage";
  cuisine?: string;
  loggedAt: string;
  servingsCount: number;
  servingSizeText: string;
  caloriesTotal: number;
  proteinTotal: number;
  carbsTotal: number;
  fatTotal: number;
  sodiumTotal: number;
  priceToman?: number;
  priceUSD?: number;
}

export interface DailyTotals {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  sodium: number;
  costTomanTotal: number;
  costUSDTotal: number;
}

export type ThemeMode = "system" | "light" | "dark";
export type EffectiveTheme = "light" | "dark";

export type GenderOption = "male" | "female" | "other";
export type ActivityLevel = "sedentary" | "light" | "moderate" | "active";
export type GoalPresetType = "weight-loss" | "muscle" | "keto" | "balanced";

export interface UserProfile {
  name: string;
  calorieGoal: number;
  proteinGoal: number; // in grams
  carbsGoal: number; // in grams
  fatGoal: number; // in grams
  sodiumGoal: number; // in mg
  waterGoalGlasses?: number; // in glasses (1 glass = 250ml)
  fiberGoal?: number; // in grams
  heightCm?: number;
  weightKg?: number;
  age?: number;
  gender?: GenderOption;
  activityLevel?: ActivityLevel;
  bmr?: number;
  tdee?: number;
  onboardingCompleted?: boolean;
  language?: string; // 'en' | 'fa' | 'es'
  currency?: "IRT" | "USD"; // Toman or USD
  themePreference?: ThemeMode; // 'system' | 'light' | 'dark'
  dailyBudgetToman?: number;
  dailyBudgetUSD?: number;
  exchangeRateTomanPerUSD?: number; // Auto-synced USD to Toman rate
  pricingTier?: "home" | "market" | "restaurant"; // Domestic price tier (0.8x, 1.0x, 1.35x)
  hidePrices?: boolean; // Optional calorie-only mode
  autoRateSourceEn?: string;
  autoRateSourceFa?: string;
  autoRateUpdatedAt?: string;
  isLiveRateFeed?: boolean;
  activePreset?: GoalPresetType | "custom";
  customAiApiKey?: string;
  preferredAiModel?: string;
}
