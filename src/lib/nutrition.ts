import { UserProfile, NutritionTargets } from '@/types';

export function calculateNutrition(profile: UserProfile): NutritionTargets {
  const { age, gender, height, weight, goalWeight, activityLevel, goal } = profile;

  // Mifflin-St Jeor Equation for BMR
  let bmr: number;
  if (gender === 'male') {
    bmr = 10 * weight + 6.25 * height - 5 * age + 5;
  } else {
    bmr = 10 * weight + 6.25 * height - 5 * age - 161;
  }

  // Activity factors
  const activityFactors = {
    sedentary: 1.2,
    light: 1.375,
    moderate: 1.55,
    very_active: 1.725,
  };

  const tdee = Math.round(bmr * activityFactors[activityLevel]);

  // Goal adjustments
  const goalAdjustments = {
    lose_fat: -500,
    build_muscle: 300,
    maintain: 0,
  };

  const calories = Math.round(tdee + goalAdjustments[goal]);

  // Macro calculations
  let proteinPerKg: number;
  if (goal === 'lose_fat') proteinPerKg = 2.2;
  else if (goal === 'build_muscle') proteinPerKg = 2.0;
  else proteinPerKg = 1.8;

  const protein = Math.round(weight * proteinPerKg);
  const fat = Math.round(weight * 0.9);
  const carbs = Math.round((calories - (protein * 4 + fat * 9)) / 4);

  // Water calculation (35ml per kg + extra for activity)
  const water = Math.round((weight * 0.035 + (activityLevel === 'very_active' ? 0.5 : 0)) * 10) / 10;

  // Days to goal (rough estimate: 7700 kcal per kg fat)
  const weightDiff = Math.abs(weight - goalWeight);
  const dailyDeficit = Math.abs(goalAdjustments[goal]);
  const daysToGoal = dailyDeficit > 0 ? Math.round((weightDiff * 7700) / dailyDeficit) : 0;

  return {
    calories,
    protein,
    carbs,
    fat,
    water,
    daysToGoal,
    bmr: Math.round(bmr),
    tdee: Math.round(tdee),
  };
}

export function formatNumber(num: number, language: 'ar' | 'en'): string {
  if (language === 'ar') {
    return num.toLocaleString('ar-EG');
  }
  return num.toLocaleString('en-US');
}