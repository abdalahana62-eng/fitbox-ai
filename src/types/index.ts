export interface UserProfile {
  name?: string;
  age: number;
  gender: 'male' | 'female';
  height: number; // cm
  weight: number; // kg
  goalWeight: number; // kg
  activityLevel: 'sedentary' | 'light' | 'moderate' | 'very_active';
  goal: 'lose_fat' | 'build_muscle' | 'maintain';
  language: 'ar' | 'en';
}

export interface NutritionTargets {
  calories: number;
  protein: number; // grams
  carbs: number; // grams
  fat: number; // grams
  water: number; // liters
  daysToGoal: number;
  bmr: number;
  tdee: number;
}

export interface Exercise {
  id: string;
  name: string;
  nameAr: string;
  muscle: string;
  muscleAr: string;
  sets: number;
  reps: string;
  image: string;
  instructions: string;
  instructionsAr: string;
  equipment: 'bodyweight' | 'dumbbell' | 'barbell' | 'machine' | 'cable';
  difficulty: 'beginner' | 'intermediate' | 'advanced';
}

export interface WorkoutDay {
  day: number;
  dayAr: string;
  focus: string;
  focusAr: string;
  exercises: Exercise[];
}

export interface WorkoutProgram {
  id: string;
  name: string;
  nameAr: string;
  description: string;
  descriptionAr: string;
  duration: number; // weeks
  daysPerWeek: number;
  level: 'beginner' | 'intermediate' | 'advanced';
  equipment: string[];
  schedule: WorkoutDay[];
}

export interface FoodAnalysis {
  items: FoodItem[];
  totalCalories: number;
  totalProtein: number;
  totalCarbs: number;
  totalFat: number;
}

export interface FoodItem {
  name: string;
  nameAr: string;
  portion: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
}

export interface Language {
  code: 'ar' | 'en';
  name: string;
  nativeName: string;
  dir: 'rtl' | 'ltr';
}

export type Locale = 'ar' | 'en';

export interface TranslationMap {
  [key: string]: string | TranslationMap;
}

export const LANGUAGES: Language[] = [
  { code: 'ar', name: 'Arabic', nativeName: 'العربية', dir: 'rtl' },
  { code: 'en', name: 'English', nativeName: 'English', dir: 'ltr' },
];

export const ACTIVITY_LEVELS = {
  sedentary: { factor: 1.2, label: { en: 'Sedentary (office job)', ar: 'خامل (عمل مكتبي)' } },
  light: { factor: 1.375, label: { en: 'Light (1-3 days/week)', ar: 'خفيف (1-3 أيام/أسبوع)' } },
  moderate: { factor: 1.55, label: { en: 'Moderate (3-5 days/week)', ar: 'متوسط (3-5 أيام/أسبوع)' } },
  very_active: { factor: 1.725, label: { en: 'Very Active (6-7 days/week)', ar: 'نشط جداً (6-7 أيام/أسبوع)' } },
} as const;

export const GOALS = {
  lose_fat: { label: { en: 'Lose Fat', ar: 'إنقاص الدهون' }, calorieAdjustment: -500 },
  build_muscle: { label: { en: 'Build Muscle', ar: 'بناء عضلات' }, calorieAdjustment: 300 },
  maintain: { label: { en: 'Maintain', ar: 'الحفاظ على الوزن' }, calorieAdjustment: 0 },
} as const;