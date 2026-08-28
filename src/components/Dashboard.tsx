'use client';

import { useState, useEffect } from 'react';
import { Flame, Dumbbell, Droplet, Target, Utensils, Camera, BarChart3, Settings, Menu, X, ChevronDown, ChevronUp, Zap } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { ProgressRing } from '@/components/ui/ProgressRing';
import { cn, formatNumber, animateCountUp } from '@/lib/utils';
import { useProfile, useNutrition, useProgram, useLanguage, useOnboarding } from '@/hooks';
import { translations, type Locale } from '@/lib/i18n';

export function Dashboard() {
  const { profile } = useProfile();
  const { nutrition, todaysIntake, loading: nutritionLoading, refreshIntake } = useNutrition();
  const { program } = useProgram();
  const { language, changeLanguage } = useLanguage();
  const { completed } = useOnboarding();
  const [showNav, setShowNav] = useState(false);
  const [expandedCard, setExpandedCard] = useState<string | null>(null);

  if (!completed) return null;

  const t = (key: string) => {
    const dict = translations[language as Locale];
    return dict?.[key as keyof typeof dict] || key;
  };

  const calorieProgress = nutrition ? Math.min((todaysIntake.calories / nutrition.calories) * 100, 100) : 0;
  const proteinProgress = nutrition ? Math.min((todaysIntake.protein / nutrition.protein) * 100, 100) : 0;
  const carbsProgress = nutrition ? Math.min((todaysIntake.carbs / nutrition.carbs) * 100, 100) : 0;
  const fatProgress = nutrition ? Math.min((todaysIntake.fat / nutrition.fat) * 100, 100) : 0;

  // Animate numbers on mount
  useEffect(() => {
    if (nutrition) {
      const calorieEl = document.getElementById('calorie-count');
      const proteinEl = document.getElementById('protein-count');
      const carbsEl = document.getElementById('carbs-count');
      const fatEl = document.getElementById('fat-count');
      
      if (calorieEl) animateCountUp(calorieEl, nutrition.calories);
      if (proteinEl) animateCountUp(proteinEl, nutrition.protein);
      if (carbsEl) animateCountUp(carbsEl, nutrition.carbs);
      if (fatEl) animateCountUp(fatEl, nutrition.fat);
    }
  }, [nutrition]);

  const navItems = [
    { id: 'dashboard', label: t('home'), icon: <Zap className="w-6 h-6" /> },
    { id: 'nutrition', label: t('nutrition'), icon: <Utensils className="w-6 h-6" /> },
    { id: 'workouts', label: t('workouts'), icon: <Dumbbell className="w-6 h-6" /> },
    { id: 'scan', label: t('scan'), icon: <Camera className="w-6 h-6" /> },
    { id: 'progress', label: t('progress'), icon: <BarChart3 className="w-6 h-6" /> },
  ];

  return (
    <div className="min-h-screen bg-dark-500 flex flex-col" dir={language === 'ar' ? 'rtl' : 'ltr'}>
      {/* Mobile Nav Overlay */}
      {showNav && (
        <div className="fixed inset-0 bg-black/80 z-40 lg:hidden" onClick={() => setShowNav(false)} />
      )}

      {/* Header */}
      <header className="sticky top-0 z-30 bg-dark-500/95 backdrop-blur-sm border-b border-border">
        <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" onClick={() => setShowNav(true)} className="lg:hidden p-2">
              <Menu className="w-6 h-6" />
            </Button>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-neon rounded-lg flex items-center justify-center">
                <Zap className="w-5 h-5 text-dark-500" />
              </div>
              <span className="font-display font-bold text-xl text-white hidden sm:block">FitBox AI</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <select
              value={language}
              onChange={(e) => changeLanguage(e.target.value as 'ar' | 'en')}
              className="bg-dark-100 border border-border rounded-lg px-3 py-1.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-neon appearance-none"
            >
              <option value="en">English</option>
              <option value="ar">العربية</option>
            </select>
            <Button variant="ghost" size="sm" onClick={() => setShowNav(true)} className="lg:hidden">
              <Menu className="w-5 h-5" />
            </Button>
          </div>
        </div>

        {/* Mobile Nav */}
        {showNav && (
          <nav className="lg:hidden px-4 pb-4 border-t border-border animate-slide-up">
            <div className="flex flex-col gap-2">
              {navItems.map(item => (
                <Button
                  key={item.id}
                  variant="outline"
                  className="justify-start gap-3"
                  onClick={() => { setShowNav(false); }}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </Button>
              ))}
              <Button variant="ghost" className="justify-start gap-3" onClick={() => setShowNav(false)}>
                <Settings className="w-5 h-5" />
                <span>{t('settings')}</span>
              </Button>
            </div>
          </nav>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-4 pb-24">
        <div className="max-w-4xl mx-auto space-y-6">
          {/* Welcome Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="font-display font-bold text-2xl md:text-3xl text-white">
                {t('welcomeBack')} {profile?.name ? `, ${profile.name}` : ''} 👋
              </h1>
              <p className="text-neutral-400 mt-1">{t('readyToCrush')}</p>
            </div>
            <div className="flex items-center gap-2">
              <ProgressRing progress={calorieProgress} size={60} strokeWidth={6} showPercentage={false} color="neon">
                <span className="font-display font-bold text-lg text-white">{Math.round(calorieProgress)}%</span>
              </ProgressRing>
            </div>
          </div>

          {/* Main Calorie Card */}
          <Card className="neon animate-slide-up" style={{ animationDelay: '100ms' }}>
            <div className="p-6">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <p className="text-neutral-400 text-sm font-medium">{t('dailyCalories')}</p>
                  <h2 className="font-display font-bold text-4xl md:text-5xl text-white mt-1" id="calorie-count">
                    {nutrition ? formatNumber(nutrition.calories) : '---'}
                  </h2>
                  <p className="text-neon text-sm font-medium mt-1 flex items-center gap-1">
                    <Zap className="w-3.5 h-3.5" />
                    {t('kcal')}
                  </p>
                </div>
                <ProgressRing 
                  progress={calorieProgress} 
                  size={80} 
                  strokeWidth={8} 
                  showPercentage={false}
                  color="neon"
                >
                  <div className="text-center">
                    <span className="font-display font-bold text-xl text-white">{Math.round(calorieProgress)}%</span>
                    <p className="text-xs text-neutral-400">{t('consumed')}</p>
                  </div>
                </ProgressRing>
              </div>

              {/* Macro Bars */}
              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-border">
                <MacroBar
                  label={t('protein')}
                  current={todaysIntake.protein}
                  target={nutrition?.protein || 0}
                  unit="g"
                  color="neon"
                  icon={<Flame className="w-5 h-5" />}
                  id="protein-count"
                />
                <MacroBar
                  label={t('carbs')}
                  current={todaysIntake.carbs}
                  target={nutrition?.carbs || 0}
                  unit="g"
                  color="blue"
                  icon={<Zap className="w-5 h-5" />}
                  id="carbs-count"
                />
                <MacroBar
                  label={t('fat')}
                  current={todaysIntake.fat}
                  target={nutrition?.fat || 0}
                  unit="g"
                  color="yellow"
                  icon={<Droplet className="w-5 h-5" />}
                  id="fat-count"
                />
              </div>

              {/* Water & Days */}
              <div className="grid grid-cols-2 gap-4 mt-6 pt-4 border-t border-border">
                <div className="flex items-center gap-3 p-4 bg-dark-100/50 rounded-xl">
                  <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center">
                    <Droplet className="w-6 h-6 text-blue-400" />
                  </div>
                  <div>
                    <p className="text-neutral-400 text-sm">{t('water')}</p>
                    <p className="font-display font-bold text-xl text-white">{nutrition?.water || 0}L</p>
                    <p className="text-xs text-neutral-500">{t('dailyTarget')}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-4 bg-dark-100/50 rounded-xl">
                  <div className="w-12 h-12 bg-neon/20 rounded-xl flex items-center justify-center">
                    <Target className="w-6 h-6 text-neon" />
                  </div>
                  <div>
                    <p className="text-neutral-400 text-sm">{t('daysToGoal')}</p>
                    <p className="font-display font-bold text-xl text-white">{nutrition?.daysToGoal || 0}</p>
                    <p className="text-xs text-neutral-500">{t('daysRemaining')}</p>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* Quick Actions Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 animate-fade-in" style={{ animationDelay: '200ms' }}>
            <ActionCard
              icon={<Utensils className="w-7 h-7" />}
              label={t('nutritionPlan')}
              onClick={() => {}}
              expanded={expandedCard === 'nutrition'}
              onExpand={() => setExpandedCard(expandedCard === 'nutrition' ? null : 'nutrition')}
            >
              {expandedCard === 'nutrition' && (
                <div className="mt-4 space-y-2 text-sm text-neutral-300">
                  <p>• {t('calories')}: {nutrition?.calories || 0} {t('kcal')}</p>
                  <p>• {t('protein')}: {nutrition?.protein || 0}g</p>
                  <p>• {t('carbs')}: {nutrition?.carbs || 0}g</p>
                  <p>• {t('fat')}: {nutrition?.fat || 0}g</p>
                  <Button size="sm" className="mt-2 w-full" variant="outline">
                    {t('generateMealPlan')}
                  </Button>
                </div>
              )}
            </ActionCard>

            <ActionCard
              icon={<Dumbbell className="w-7 h-7" />}
              label={t('workoutPlan')}
              onClick={() => {}}
              expanded={expandedCard === 'workout'}
              onExpand={() => setExpandedCard(expandedCard === 'workout' ? null : 'workout')}
            >
              {expandedCard === 'workout' && program && (
                <div className="mt-4 space-y-2 text-sm text-neutral-300">
                  <p className="font-medium">{program.name} / {program.nameAr}</p>
                  <p>{program.duration} {t('weeks')} • {program.daysPerWeek} {t('daysPerWeek')}</p>
                  <Button size="sm" className="mt-2 w-full" variant="outline">
                    {t('startWorkout')}
                  </Button>
                </div>
              )}
            </ActionCard>

            <ActionCard
              icon={<Camera className="w-7 h-7" />}
              label={t('scanFood')}
              onClick={() => {}}
            />

            <ActionCard
              icon={<BarChart3 className="w-7 h-7" />}
              label={t('trackProgress')}
              onClick={() => {}}
            />
          </div>

          {/* Today's Intake Summary */}
          {(todaysIntake.calories > 0 || nutritionLoading) && (
            <Card className="animate-slide-up" style={{ animationDelay: '300ms' }}>
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-display font-bold text-xl text-white">{t('todayIntake')}</h3>
                  <Button variant="ghost" size="sm" onClick={refreshIntake}>
                    <span className="animate-spin">🔄</span> {t('refresh')}
                  </Button>
                </div>
                <div className="grid grid-cols-4 gap-4">
                  <IntakeBar label={t('calories')} current={todaysIntake.calories} target={nutrition?.calories || 1} unit={t('kcal')} color="neon" />
                  <IntakeBar label={t('protein')} current={todaysIntake.protein} target={nutrition?.protein || 1} unit="g" color="neon" />
                  <IntakeBar label={t('carbs')} current={todaysIntake.carbs} target={nutrition?.carbs || 1} unit="g" color="blue" />
                  <IntakeBar label={t('fat')} current={todaysIntake.fat} target={nutrition?.fat || 1} unit="g" color="yellow" />
                </div>
              </div>
            </Card>
          )}
        </div>
      </main>

      {/* Bottom Navigation - Mobile */}
      <nav className="fixed bottom-0 left-0 right-0 lg:hidden bg-dark-500/95 backdrop-blur-sm border-t border-border z-50">
        <div className="grid grid-cols-5">
          {navItems.map((item, index) => (
            <Button
              key={item.id}
              variant="ghost"
              className="py-2 px-1 flex flex-col items-center gap-1"
              onClick={() => {}}
            >
              {item.icon}
              <span className="text-xs">{item.label}</span>
            </Button>
          ))}
        </div>
      </nav>
    </div>
  );
}

function MacroBar({ label, current, target, unit, color, icon, id }: any) {
  const progress = target > 0 ? Math.min((current / target) * 100, 100) : 0;
  
  return (
    <div className="bg-dark-100/50 rounded-xl p-4">
      <div className="flex items-center gap-2 mb-2">
        <div className={cn('w-8 h-8 rounded-lg flex items-center justify-center', `bg-${color}-500/20`)}>
          {icon}
        </div>
        <div className="flex-1">
          <p className="text-neutral-400 text-xs">{label}</p>
          <p className="font-display font-bold text-lg text-white" id={id}>
            {formatNumber(current)}<span className="font-normal text-neutral-400 text-sm">/{formatNumber(target)} {unit}</span>
          </p>
        </div>
      </div>
      <div className="h-2 bg-dark-200 rounded-full overflow-hidden">
        <div 
          className={cn('h-full rounded-full transition-all duration-1000 ease-out', `bg-${color}-500`)}
          style={{ width: `${progress}%` }}
        />
      </div>
      <p className="text-xs text-neutral-500 mt-1 text-right">{Math.round(progress)}% {target > 0 ? 'complete' : ''}</p>
    </div>
  );
}

function IntakeBar({ label, current, target, unit, color }: any) {
  const progress = target > 0 ? Math.min((current / target) * 100, 100) : 0;
  
  return (
    <div className="text-center">
      <p className="text-neutral-400 text-xs mb-1">{label}</p>
      <div className="relative h-20 flex items-end justify-center mb-2">
        <div className="w-8 bg-dark-200 rounded-t-full flex items-end">
          <div 
            className={cn('w-full rounded-t-full transition-all duration-1000 ease-out', `bg-${color}-500`)}
            style={{ height: `${progress}%` }}
          />
        </div>
      </div>
      <p className="font-display font-bold text-lg text-white">{formatNumber(current)}</p>
      <p className="text-xs text-neutral-500">/{formatNumber(target)} {unit}</p>
    </div>
  );
}

function ActionCard({ icon, label, onClick, expanded, onExpand, children }: any) {
  return (
    <Card 
      className={cn('neon relative overflow-hidden', expanded && 'h-auto')}
      onClick={onExpand || onClick}
    >
      <div className="p-5 text-center">
        <div className="w-14 h-14 mx-auto mb-3 bg-neon/10 rounded-xl flex items-center justify-center text-neon">
          {icon}
        </div>
        <h3 className="font-display font-bold text-white">{label}</h3>
        {expanded && <ChevronUp className="w-5 h-5 mx-auto mt-2 text-neon" />}
        {!expanded && children === undefined && <ChevronDown className="w-5 h-5 mx-auto mt-2 text-neutral-500" />}
      </div>
      {expanded && children && (
        <div className="px-5 pb-5 animate-slide-up">
          {children}
        </div>
      )}
    </Card>
  );
}