import { UserProfile, NutritionTargets, WorkoutProgram } from '@/types';

const STORAGE_KEYS = {
  profile: 'fitbox_profile',
  nutrition: 'fitbox_nutrition',
  program: 'fitbox_program',
  weightLogs: 'fitbox_weight_logs',
  foodLogs: 'fitbox_food_logs',
  language: 'fitbox_language',
  completedOnboarding: 'fitbox_completed_onboarding',
} as const;

export function saveProfile(profile: UserProfile): void {
  if (typeof window !== 'undefined') {
    localStorage.setItem(STORAGE_KEYS.profile, JSON.stringify(profile));
  }
}

export function getProfile(): UserProfile | null {
  if (typeof window !== 'undefined') {
    const data = localStorage.getItem(STORAGE_KEYS.profile);
    return data ? JSON.parse(data) : null;
  }
  return null;
}

export function saveNutrition(nutrition: NutritionTargets): void {
  if (typeof window !== 'undefined') {
    localStorage.setItem(STORAGE_KEYS.nutrition, JSON.stringify(nutrition));
  }
}

export function getNutrition(): NutritionTargets | null {
  if (typeof window !== 'undefined') {
    const data = localStorage.getItem(STORAGE_KEYS.nutrition);
    return data ? JSON.parse(data) : null;
  }
  return null;
}

export function saveProgram(program: WorkoutProgram): void {
  if (typeof window !== 'undefined') {
    localStorage.setItem(STORAGE_KEYS.program, JSON.stringify(program));
  }
}

export function getProgram(): WorkoutProgram | null {
  if (typeof window !== 'undefined') {
    const data = localStorage.getItem(STORAGE_KEYS.program);
    return data ? JSON.parse(data) : null;
  }
  return null;
}

export function saveLanguage(lang: 'ar' | 'en'): void {
  if (typeof window !== 'undefined') {
    localStorage.setItem(STORAGE_KEYS.language, lang);
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }
}

export function getLanguage(): 'ar' | 'en' {
  if (typeof window !== 'undefined') {
    return (localStorage.getItem(STORAGE_KEYS.language) as 'ar' | 'en') || 'en';
  }
  return 'en';
}

export function setCompletedOnboarding(): void {
  if (typeof window !== 'undefined') {
    localStorage.setItem(STORAGE_KEYS.completedOnboarding, 'true');
  }
}

export function isOnboardingCompleted(): boolean {
  if (typeof window !== 'undefined') {
    return localStorage.getItem(STORAGE_KEYS.completedOnboarding) === 'true';
  }
  return false;
}

export function clearAllData(): void {
  if (typeof window !== 'undefined') {
    Object.values(STORAGE_KEYS).forEach(key => localStorage.removeItem(key));
  }
}

export interface WeightLog {
  date: string;
  weight: number;
}

export function saveWeightLog(log: WeightLog): void {
  if (typeof window !== 'undefined') {
    const logs = getWeightLogs();
    const existingIndex = logs.findIndex(l => l.date === log.date);
    if (existingIndex >= 0) {
      logs[existingIndex] = log;
    } else {
      logs.push(log);
    }
    logs.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    localStorage.setItem(STORAGE_KEYS.weightLogs, JSON.stringify(logs));
  }
}

export function getWeightLogs(): WeightLog[] {
  if (typeof window !== 'undefined') {
    const data = localStorage.getItem(STORAGE_KEYS.weightLogs);
    return data ? JSON.parse(data) : [];
  }
  return [];
}

export interface FoodLog {
  id: string;
  date: string;
  image: string;
  analysis: {
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
  };
}

export function saveFoodLog(log: FoodLog): void {
  if (typeof window !== 'undefined') {
    const logs = getFoodLogs();
    logs.unshift(log);
    if (logs.length > 100) logs.pop();
    localStorage.setItem(STORAGE_KEYS.foodLogs, JSON.stringify(logs));
  }
}

export function getFoodLogs(): FoodLog[] {
  if (typeof window !== 'undefined') {
    const data = localStorage.getItem(STORAGE_KEYS.foodLogs);
    return data ? JSON.parse(data) : [];
  }
  return [];
}

export function getTodaysNutrition(): { calories: number; protein: number; carbs: number; fat: number } {
  const logs = getFoodLogs();
  const today = new Date().toISOString().split('T')[0];
  const todayLogs = logs.filter(l => l.date === today);
  
  return todayLogs.reduce(
    (acc, log) => ({
      calories: acc.calories + log.analysis.calories,
      protein: acc.protein + log.analysis.protein,
      carbs: acc.carbs + log.analysis.carbs,
      fat: acc.fat + log.analysis.fat,
    }),
    { calories: 0, protein: 0, carbs: 0, fat: 0 }
  );
}