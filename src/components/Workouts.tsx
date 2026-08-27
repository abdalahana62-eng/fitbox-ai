'use client';

import { useState } from 'react';
import { Dumbbell, Calendar, ChevronLeft, ChevronRight, Play, Pause, Check, CheckCircle, Clock, Loader2, Zap } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { ProgressRing } from '@/components/ui/ProgressRing';
import { cn, formatNumber } from '@/lib/utils';
import { useProgram, useProfile } from '@/hooks';
import { translations } from '@/lib/i18n';
import { WorkoutProgram, Exercise } from '@/types';

export function Workouts() {
  const { program } = useProgram();
  const { profile } = useProfile();
  const { language } = useLanguage();
  const [currentWeek, setCurrentWeek] = useState(1);
  const [currentDay, setCurrentDay] = useState(0);
  const [activeExercise, setActiveExercise] = useState<number | null>(null);
  const [timer, setTimer] = useState(0);
  const [timerRunning, setTimerRunning] = useState(false);
  const [completedSets, setCompletedSets] = useState<Record<string, boolean>>({});

  const t = (key: string) => translations[language][key as keyof typeof translations.en] || key;

  if (!program) {
    return (
      <div className="min-h-screen bg-dark-500 flex items-center justify-center p-4" dir={language === 'ar' ? 'rtl' : 'ltr'}>
        <Card className="neon max-w-md w-full p-8 text-center">
          <Dumbbell className="w-16 h-16 mx-auto mb-4 text-neon" />
          <h2 className="font-display font-bold text-2xl text-white mb-2">{t('workoutPlan')}</h2>
          <p className="text-neutral-400 mb-6">{t('completeOnboardingFirst')}</p>
        </Card>
      </div>
    );
  }

  const weekSchedule = program.schedule.filter(d => 
    Math.ceil(d.day / program.daysPerWeek) === currentWeek
  );
  const currentDayData = weekSchedule[currentDay];
  const totalWeeks = program.duration;

  // Timer effect
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (timerRunning && timer > 0) {
      interval = setInterval(() => setTimer(t => t - 1), 1000);
    } else if (timerRunning && timer === 0) {
      setTimerRunning(false);
    }
    return () => clearInterval(interval);
  }, [timerRunning, timer]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const startRestTimer = (seconds: number = 90) => {
    setTimer(seconds);
    setTimerRunning(true);
  };

  const toggleSet = (exerciseId: string, setIndex: number) => {
    const key = `${exerciseId}-${setIndex}`;
    setCompletedSets(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const progress = weekSchedule.length > 0 ? ((currentDay + 1) / weekSchedule.length) * 100 : 0;

  return (
    <div className="min-h-screen bg-dark-500 pb-24" dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <header className="sticky top-0 z-30 bg-dark-500/95 backdrop-blur-sm border-b border-border px-4 py-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="font-display font-bold text-2xl text-white">{t('workouts')}</h1>
            <p className="text-neutral-400 text-sm">{program.name} • {t('week')} {currentWeek} / {totalWeeks}</p>
          </div>
          <div className="flex items-center gap-2">
            <ProgressRing progress={progress} size={50} strokeWidth={5} showPercentage={false} color="neon">
              <span className="font-display font-bold text-lg text-white">{Math.round(progress)}%</span>
            </ProgressRing>
          </div>
        </div>
      </header>

      <main className="p-4 pb-24 max-w-4xl mx-auto space-y-6">
        {/* Week Selector */}
        <Card className="neon">
          <div className="p-4">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display font-bold text-xl text-white">{t('week')} {currentWeek}</h2>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={() => setCurrentWeek(w => Math.max(1, w - 1))} disabled={currentWeek === 1}>
                  <ChevronLeft className="w-4 h-4" />
                </Button>
                <Button variant="outline" size="sm" onClick={() => setCurrentWeek(w => Math.min(totalWeeks, w + 1))} disabled={currentWeek === totalWeeks}>
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
            </div>
            
            {/* Day Tabs */}
            <div className="flex overflow-x-auto gap-2 pb-2 -mx-4 px-4">
              {weekSchedule.map((day, idx) => (
                <button
                  key={day.day}
                  onClick={() => { setCurrentDay(idx); setActiveExercise(null); }}
                  className={cn(
                    'px-4 py-2 rounded-xl font-medium text-sm whitespace-nowrap transition-all',
                    idx === currentDay
                      ? 'bg-neon text-dark-500 shadow-neon-sm'
                      : 'bg-dark-100 text-neutral-300 hover:bg-neon/10 hover:text-neon'
                  )}
                >
                  {t('day')} {idx + 1}
                  <span className="ml-2 px-2 py-0.5 bg-dark-200 rounded-full text-xs text-neutral-400">
                    {day.exercises.length} {t('exercises')}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </Card>

        {/* Current Day Workout */}
        {currentDayData && (
          <Card className="neon animate-fade-in">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="font-display font-bold text-2xl text-white">{t('day')} {currentDay + 1}: {currentDayData.focus}</h2>
                  <p className="text-neutral-400">{t('focus')}: {currentDayData.focus}</p>
                </div>
                <ProgressRing 
                  progress={((currentDay + 1) / weekSchedule.length) * 100} 
                  size={60} 
                  strokeWidth={6} 
                  showPercentage={false}
                  color="neon"
                >
                  <div className="text-center">
                    <span className="font-display font-bold text-lg text-white">{currentDay + 1}/{weekSchedule.length}</span>
                    <p className="text-xs text-neutral-400">{t('completed')}</p>
                  </div>
                </ProgressRing>
              </div>

              <div className="space-y-4">
                {currentDayData.exercises.map((exercise, exIdx) => (
                  <ExerciseCard
                    key={exercise.id}
                    exercise={exercise}
                    exerciseIndex={exIdx}
                    sets={exercise.sets}
                    reps={exercise.reps}
                    onToggleSet={toggleSet}
                    completedSets={completedSets}
                    onStartRest={startRestTimer}
                    timer={activeExercise === exIdx ? timer : 0}
                    timerRunning={activeExercise === exIdx && timerRunning}
                    isActive={activeExercise === exIdx}
                    onSetActive={setActiveExercise}
                    language={language}
                    t={t}
                  />
                ))}
              </div>

              {/* Start Workout Button */}
              <Button 
                size="lg" 
                className="w-full mt-6"
                onClick={() => setActiveExercise(0)}
              >
                <Play className="w-5 h-5 mr-2" />
                {activeExercise !== null ? t('continueWorkout') : t('startWorkout')}
              </Button>
            </div>
          </Card>
        )}

        {/* All Exercises Library */}
        <Card className="neon">
          <div className="p-6">
            <h2 className="font-display font-bold text-xl text-white mb-4">{t('exerciseLibrary')}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                { name: 'Push Up', nameAr: 'ضغط صدر', muscle: 'Chest', muscleAr: 'الصدر', equipment: 'bodyweight', sets: 3, reps: '12-15' },
                { name: 'Squat', nameAr: 'سكوات', muscle: 'Legs', muscleAr: 'الأرجل', equipment: 'bodyweight', sets: 4, reps: '15-20' },
                { name: 'Plank', nameAr: 'بلانك', muscle: 'Core', muscleAr: 'الأساس', equipment: 'bodyweight', sets: 3, reps: '45-60s' },
                { name: 'Pull Up', nameAr: 'عقلة', muscle: 'Back', muscleAr: 'الظهر', equipment: 'bodyweight', sets: 3, reps: '8-12' },
                { name: 'Lunge', nameAr: 'الخطوة', muscle: 'Legs', muscleAr: 'الأرجل', equipment: 'bodyweight', sets: 3, reps: '12/leg' },
                { name: 'Pike Push Up', nameAr: 'ضغط بايك', muscle: 'Shoulders', muscleAr: 'الكتف', equipment: 'bodyweight', sets: 3, reps: '8-12' },
              ].map((ex, idx) => (
                <ExerciseLibraryCard key={idx} exercise={ex} language={language} t={t} />
              ))}
            </div>
          </div>
        </Card>
      </main>
    </div>
  );
}

function ExerciseCard({ 
  exercise, 
  exerciseIndex, 
  sets, 
  reps, 
  onToggleSet, 
  completedSets, 
  onStartRest, 
  timer, 
  timerRunning, 
  isActive, 
  onSetActive,
  language,
  t
}: any) {
  const exerciseKey = exercise.id;
  const completedCount = Array.from({ length: sets }, (_, i) => 
    completedSets[`${exerciseKey}-${i}`]
  ).filter(Boolean).length;

  return (
    <Card 
      className={cn(
        'neon relative overflow-hidden transition-all',
        isActive ? 'ring-2 ring-neon shadow-neon' : ''
      )}
    >
      <div className="p-5">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className={cn(
              'w-12 h-12 rounded-xl flex items-center justify-center font-bold text-lg',
              isActive ? 'bg-neon text-dark-500 animate-pulse-neon' : 'bg-dark-100 text-neon'
            )}>
              {exerciseIndex + 1}
            </div>
            <div>
              <h3 className="font-display font-bold text-xl text-white">{language === 'ar' ? exercise.nameAr : exercise.name}</h3>
              <p className="text-neutral-400 text-sm">{exercise.muscle} • {exercise.sets}×{exercise.reps}</p>
            </div>
          </div>
          
          {timer > 0 && isActive && (
            <div className="flex items-center gap-2 px-3 py-1 bg-neon/10 rounded-lg text-neon font-mono text-lg">
              <Clock className="w-4 h-4" />
              {formatTime(timer)}
            </div>
          )}
        </div>

        {/* Sets */}
        <div className="grid grid-cols-4 gap-2 mb-4" role="list">
          {Array.from({ length: sets }, (_, i) => {
            const isDone = completedSets[`${exerciseKey}-${i}`];
            return (
              <button
                key={i}
                role="listitem"
                onClick={() => onToggleSet(exercise.id, i)}
                className={cn(
                  'py-3 px-2 rounded-xl font-semibold transition-all',
                  'text-sm text-center',
                  isDone 
                    ? 'bg-neon text-dark-500 shadow-neon-sm' 
                    : 'bg-dark-100 text-neutral-300 hover:bg-neon/10 hover:text-neon'
                )}
                onClick={() => { onToggleSet(exercise.id, i); onStartRest(90); onSetActive(exerciseIndex); }}
              >
                {t('set')} {i + 1}
              </button>
            );
          })}
        </div>

        {/* Exercise Details */}
        <div className="flex items-center gap-4 text-sm text-neutral-400 pt-3 border-t border-border">
          <span className="flex items-center gap-1">
            <Zap className="w-4 h-4" />
            {exercise.reps} {t('reps')}
          </span>
          <span className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            {t('rest')}: 90s
          </span>
        </div>
      </div>
    </Card>
  );
}

function ExerciseLibraryCard({ exercise, language, t }: any) {
  return (
    <Card className="neon group hover:shadow-neon-sm transition-shadow">
      <div className="p-4">
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-display font-bold text-white">{language === 'ar' ? exercise.nameAr : exercise.name}</h3>
          <span className="px-2 py-1 bg-dark-100 rounded-full text-xs text-neutral-400">{exercise.equipment}</span>
        </div>
        <p className="text-neutral-400 text-sm mb-3">{language === 'ar' ? exercise.muscleAr : exercise.muscle}</p>
        <div className="flex items-center justify-between text-sm text-neutral-400">
          <span>{exercise.sets} {t('sets')}</span>
          <span>{exercise.reps} {t('reps')}</span>
        </div>
      </div>
    </Card>
  );
}