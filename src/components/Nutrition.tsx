'use client';

import { useState } from 'react';
import { Utensils, ShoppingCart, Zap, Flame, Droplet, ChevronDown, ChevronUp, Copy, Check, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { cn, formatNumber } from '@/lib/utils';
import { useNutrition, useProfile, useLanguage } from '@/hooks';
import { translations } from '@/lib/i18n';

const mealPlanPrompt = {
  en: `Act as my elite nutrition coach. My daily targets: {calories} calories, Protein: {protein}g, Carbs: {carbs}g, Fat: {fat}g. Goal: {goal}. Create a 7-day meal plan with 4 meals/day (Breakfast, Lunch, Snack, Dinner). Include exact grams and calories per meal. Make it practical, budget-friendly, and varied. Output as JSON with days array containing meals with name, calories, protein, carbs, fat, ingredients, instructions.`,
  ar: `تصرف كمدرب تغذية محترف. أهدافي اليومية: {calories} سعر، بروتين: {protein}جم، كربوهيدرات: {carbs}جم، دهون: {fat}جم. الهدف: {goal}. أنشئ خطة وجبات لمدة 7 أيام، 4 وجبات/يوم (فطور، غداء، وجبة خفيفة، عشاء). تضمين الجرامات والسعرات الدقيقة لكل وجبة. اجعلها عملية، اقتصادية، ومتنوعة. المخرجات بصيغة JSON مع مصفوفة الأيام تحتوي على وجبات مع الاسم، السعرات، البروتين، الكربوهيدرات، الدهون، المكونات، التعليمات.`
};

export function Nutrition() {
  const { nutrition } = useNutrition();
  const { profile } = useProfile();
  const { language } = useLanguage();
  const [generatedPlan, setGeneratedPlan] = useState<any>(null);
  const [generating, setGenerating] = useState(false);
  const [activeDay, setActiveDay] = useState(0);
  const [copied, setCopied] = useState(false);

  const t = (key: string) => translations[language][key as keyof typeof translations.en] || key;

  const generateMealPlan = async () => {
    if (!nutrition || !profile) return;
    
    setGenerating(true);
    try {
      const prompt = mealPlanPrompt[language]
        .replace('{calories}', nutrition.calories.toString())
        .replace('{protein}', nutrition.protein.toString())
        .replace('{carbs}', nutrition.carbs.toString())
        .replace('{fat}', nutrition.fat.toString())
        .replace('{goal}', profile.goal === 'lose_fat' ? 'fat loss' : profile.goal === 'build_muscle' ? 'muscle gain' : 'maintenance');

      // For demo, we'll generate a mock plan
      // In production, call your API route
      const mockPlan = generateMockPlan(nutrition, profile.goal, language);
      setGeneratedPlan(mockPlan);
    } catch (error) {
      console.error('Meal plan generation error:', error);
    } finally {
      setGenerating(false);
    }
  };

  if (!nutrition) {
    return (
      <div className="min-h-screen bg-dark-500 flex items-center justify-center p-4" dir={language === 'ar' ? 'rtl' : 'ltr'}>
        <Card className="neon max-w-md w-full p-8 text-center">
          <Utensils className="w-16 h-16 mx-auto mb-4 text-neon" />
          <h2 className="font-display font-bold text-2xl text-white mb-2">{t('nutritionPlan')}</h2>
          <p className="text-neutral-400 mb-6">{t('completeOnboardingFirst')}</p>
          <Button size="lg" className="w-full" onClick={() => window.location.href = '/'}>
            {t('goToOnboarding')}
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-dark-500 pb-24" dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <header className="sticky top-0 z-30 bg-dark-500/95 backdrop-blur-sm border-b border-border px-4 py-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <h1 className="font-display font-bold text-2xl text-white">{t('nutrition')}</h1>
          <div className="flex items-center gap-2">
            <span className="text-neutral-400 text-sm">{t('dailyTarget')}: {formatNumber(nutrition.calories)} {t('kcal')}</span>
          </div>
        </div>
      </header>

      <main className="p-4 pb-24 max-w-4xl mx-auto space-y-6">
        {/* Macro Summary */}
        <div className="grid grid-cols-4 gap-3">
          <MacroCard label={t('calories')} value={nutrition.calories} unit={t('kcal')} icon={<Zap />} color="neon" />
          <MacroCard label={t('protein')} value={nutrition.protein} unit="g" icon={<Flame />} color="neon" />
          <MacroCard label={t('carbs')} value={nutrition.carbs} unit="g" icon={<Zap />} color="blue" />
          <MacroCard label={t('fat')} value={nutrition.fat} unit="g" icon={<Droplet />} color="yellow" />
        </div>

        {/* Generate Button */}
        <Card className="neon">
          <div className="p-6 text-center">
            <h2 className="font-display font-bold text-xl text-white mb-2">{t('generateMealPlan')}</h2>
            <p className="text-neutral-400 mb-6">{t('aiMealPlanDescription')}</p>
            <Button 
              size="lg" 
              className="w-full md:w-auto"
              onClick={generateMealPlan}
              disabled={generating}
            >
              {generating ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin mr-2" />
                  {t('generating')}
                </>
              ) : (
                <>
                  <Utensils className="w-5 h-5 mr-2" />
                  {t('generateMealPlan')}
                </>
              )}
            </Button>
          </div>
        </Card>

        {/* Meal Plan Display */}
        {generatedPlan && (
          <div className="space-y-6">
            {/* Day Tabs */}
            <div className="flex overflow-x-auto gap-2 pb-4 -mx-4 px-4">
              {generatedPlan.days.map((day: any, index: number) => (
                <button
                  key={day.day}
                  onClick={() => setActiveDay(index)}
                  className={cn(
                    'px-4 py-2 rounded-xl font-medium text-sm whitespace-nowrap transition-all',
                    activeDay === index
                      ? 'bg-neon text-dark-500 shadow-neon-sm'
                      : 'bg-dark-100 text-neutral-300 hover:bg-neon/10 hover:text-neon'
                  )}
                >
                  {day.day} {day.focus || ''}
                </button>
              ))}
            </div>

            {/* Day Content */}
            <Card className="neon animate-fade-in">
              <div className="p-6">
                {generatedPlan.days[activeDay] && (
                  <DayMeals 
                    day={generatedPlan.days[activeDay]} 
                    language={language}
                    t={t}
                    onCopy={() => { setCopied(true); setTimeout(() => setCopied(false), 2000); }}
                  />
                )}
              </div>
            </Card>
          </div>
        )}

        {/* Shopping List */}
        {generatedPlan && (
          <Card className="neon animate-slide-up">
            <div className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <ShoppingCart className="w-7 h-7 text-neon" />
                <h2 className="font-display font-bold text-xl text-white">{t('shoppingList')}</h2>
              </div>
              <ShoppingList plan={generatedPlan} language={language} t={t} />
            </div>
          </Card>
        )}
      </main>
    </div>
  );
}

function MacroCard({ label, value, unit, icon, color }: any) {
  return (
    <Card className="neon p-4 text-center">
      <div className={cn('w-10 h-10 mx-auto mb-2 rounded-lg flex items-center justify-center', `bg-${color}-500/20 text-${color}-500`)}>
        {icon}
      </div>
      <p className="font-display font-bold text-2xl text-white">{formatNumber(value)}</p>
      <p className="text-neutral-400 text-sm">{label} ({unit})</p>
    </Card>
  );
}

function DayMeals({ day, language, t, onCopy }: any) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-display font-bold text-xl text-white">{day.day}: {day.focus}</h3>
        <Button variant="outline" size="sm" onClick={onCopy}>
          {t('copyDay')}
          <Copy className="w-4 h-4 ml-1" />
        </Button>
      </div>
      <div className="space-y-3">
        {day.meals.map((meal: any, idx: number) => (
          <MealCard key={idx} meal={meal} language={language} t={t} />
        ))}
      </div>
      <div className="pt-4 border-t border-border text-right">
        <p className="text-neutral-400 text-sm">
          {t('dayTotal')}: {day.totalCalories} {t('kcal')} | P: {day.totalProtein}g | C: {day.totalCarbs}g | F: {day.totalFat}g
        </p>
      </div>
    </div>
  );
}

function MealCard({ meal, language, t }: any) {
  return (
    <Card className="bg-dark-100/50 border-border/50">
      <div className="p-4">
        <div className="flex items-start justify-between mb-3">
          <div>
            <h4 className="font-display font-bold text-white capitalize">{meal.name}</h4>
            <p className="text-neutral-400 text-sm">{meal.calories} {t('kcal')} • P: {meal.protein}g • C: {meal.carbs}g • F: {meal.fat}g</p>
          </div>
        </div>
        <div className="space-y-2 text-sm text-neutral-300">
          <p><strong>{t('ingredients')}:</strong> {meal.ingredients.join(', ')}</p>
          <p><strong>{t('instructions')}:</strong> {meal.instructions}</p>
        </div>
      </div>
    </Card>
  );
}

function ShoppingList({ plan, language, t }: any) {
  // Aggregate ingredients
  const allIngredients = new Map<string, { count: number; unit: string }>();
  
  plan.days.forEach((day: any) => {
    day.meals.forEach((meal: any) => {
      meal.ingredients.forEach((ing: string) => {
        const existing = allIngredients.get(ing) || { count: 0, unit: '' };
        allIngredients.set(ing, { count: existing.count + 1, unit: existing.unit });
      });
    });
  });

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
      {Array.from(allIngredients.entries()).map(([ingredient, data]) => (
        <div key={ingredient} className="flex items-center gap-2 p-3 bg-dark-100/50 rounded-xl">
          <input type="checkbox" className="w-5 h-5 accent-neon" />
          <span className="text-white text-sm">{ingredient}</span>
          <span className="text-neutral-500 text-xs ml-auto">×{data.count}</span>
        </div>
      ))}
    </div>
  );
}

// Mock plan generator for demo
function generateMockPlan(nutrition: any, goal: string, language: string) {
  const days = [];
  const mealsPerDay = ['Breakfast', 'Lunch', 'Snack', 'Dinner'];
  const mealsPerDayAr = ['فطور', 'غداء', 'وجبة خفيفة', 'عشاء'];
  
  for (let d = 1; d <= 7; d++) {
    const dayMeals = [];
    let dayCalories = 0, dayProtein = 0, dayCarbs = 0, dayFat = 0;
    
    mealsPerDay.forEach((mealName, i) => {
      const cal = Math.round(nutrition.calories * (i === 0 ? 0.3 : i === 1 ? 0.35 : i === 2 ? 0.15 : 0.2));
      const prot = Math.round(nutrition.protein * (i === 0 ? 0.25 : i === 1 ? 0.35 : i === 2 ? 0.15 : 0.25));
      const carb = Math.round(nutrition.carbs * (i === 0 ? 0.3 : i === 1 ? 0.35 : i === 2 ? 0.15 : 0.2));
      const ft = Math.round(nutrition.fat * (i === 0 ? 0.25 : i === 1 ? 0.35 : i === 2 ? 0.15 : 0.25));
      
      dayCalories += cal;
      dayProtein += prot;
      dayCarbs += carb;
      dayFat += ft;
      
      dayMeals.push({
        name: language === 'ar' ? mealsPerDayAr[i] : mealName,
        calories: cal,
        protein: prot,
        carbs: carb,
        fat: ft,
        ingredients: ['Chicken breast', 'Rice', 'Broccoli', 'Olive oil'].slice(0, 3 + (i % 2)),
        instructions: 'Cook protein, prepare carbs, steam vegetables, combine with healthy fats.'
      });
    });
    
    days.push({
      day: `Day ${d}`,
      focus: d % 2 === 0 ? 'High Protein' : 'Balanced',
      meals: dayMeals,
      totalCalories: dayCalories,
      totalProtein: dayProtein,
      totalCarbs: dayCarbs,
      totalFat: dayFat,
    });
  }
  
  return { days };
}

const translations = {
  en: {
    nutrition: 'Nutrition',
    dailyTarget: 'Daily Target',
    kcal: 'kcal',
    protein: 'Protein',
    carbs: 'Carbs',
    fat: 'Fat',
    generateMealPlan: 'Generate Meal Plan',
    generating: 'Generating...',
    aiMealPlanDescription: 'AI will create a 7-day plan matching your exact macros',
    shoppingList: 'Shopping List',
    copyDay: 'Copy Day',
    dayTotal: 'Day Total',
    completeOnboardingFirst: 'Complete onboarding to see your nutrition plan',
    goToOnboarding: 'Go to Onboarding',
    copyDay: 'Copy',
    calories: 'Calories',
  },
  ar: {
    nutrition: 'التغذية',
    dailyTarget: 'الهدف اليومي',
    kcal: 'سعر',
    protein: 'بروتين',
    carbs: 'كربوهيدرات',
    fat: 'دهون',
    generateMealPlan: 'إنشاء خطة وجبات',
    generating: 'جاري الإنشاء...',
    aiMealPlanDescription: 'الذكاء الاصطناعي سيصنع خطة 7 أيام تتطابق مع ماكروك بالضبط',
    shoppingList: 'قائمة التسوق',
    copyDay: 'نسخ اليوم',
    dayTotal: 'إجمالي اليوم',
    completeOnboardingFirst: 'أكمل التسجيل لرؤية خطة التغذية',
    goToOnboarding: 'الذهاب للتسجيل',
    copyDay: 'نسخ',
    calories: 'سعرات',
  },
};