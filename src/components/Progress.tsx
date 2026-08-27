'use client';

import { useState, useEffect } from 'react';
import { TrendingUp, Target, Award, Calendar, ChevronLeft, ChevronRight, Plus, Minus, Scale } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { ProgressRing } from '@/components/ui/ProgressRing';
import { cn, formatNumber, formatDate } from '@/lib/utils';
import { useProfile, useNutrition } from '@/hooks';
import { translations } from '@/lib/i18n';
import { getWeightLogs, saveWeightLog } from '@/lib/storage';

export function Progress() {
  const { profile } = useProfile();
  const { nutrition } = useNutrition();
  const { language } = useLanguage();
  const [logs, setLogs] = useState<Array<{ date: string; weight: number }>>([]);
  const [newWeight, setNewWeight] = useState('');
  const [newDate, setNewDate] = useState(new Date().toISOString().split('T')[0]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editWeight, setEditWeight] = useState('');

  const t = (key: string) => translations[language][key as keyof typeof translations.en] || key;

  useEffect(() => {
    setLogs(getWeightLogs());
    if (profile) {
      setNewWeight(profile.weight.toString());
    }
  }, [profile]);

  const handleAddWeight = () => {
    if (!newWeight || !newDate) return;
    const weight = parseFloat(newWeight);
    if (isNaN(weight) || weight < 30 || weight > 300) return;
    
    saveWeightLog({ date: newDate, weight });
    setLogs(getWeightLogs());
    setNewWeight('');
  };

  const handleUpdateWeight = (id: string) => {
    if (!editWeight) return;
    const weight = parseFloat(editWeight);
    if (isNaN(weight)) return;
    
    saveWeightLog({ date: id, weight });
    setLogs(getWeightLogs());
    setEditingId(null);
    setEditWeight('');
  };

  const handleDeleteWeight = (id: string) => {
    if (confirm(t('confirmDelete'))) {
      // Would need delete function in storage
      setLogs(prev => prev.filter(l => l.date !== id));
    }
  };

  // Calculate stats
  const sortedLogs = [...logs].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  const startWeight = sortedLogs[0]?.weight || profile?.weight || 0;
  const currentWeight = sortedLogs[sortedLogs.length - 1]?.weight || profile?.weight || 0;
  const goalWeight = profile?.goalWeight || 0;
  const totalChange = currentWeight - startWeight;
  const progressToGoal = goalWeight > 0 && startWeight !== goalWeight 
    ? Math.min(100, Math.max(0, ((startWeight - currentWeight) / (startWeight - goalWeight)) * 100))
    : 0;

  const weeklyData = sortedLogs.slice(-7).map(log => ({
    date: formatDate(log.date, language),
    weight: log.weight,
  }));

  return (
    <div className="min-h-screen bg-dark-500 pb-24" dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <header className="sticky top-0 z-30 bg-dark-500/95 backdrop-blur-sm border-b border-border px-4 py-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <h1 className="font-display font-bold text-2xl text-white">{t('progress')}</h1>
          <div className="flex items-center gap-2 text-neutral-400 text-sm">
            <Scale className="w-5 h-5" />
            {formatNumber(currentWeight, language)} {t('kg')}
          </div>
        </div>
      </header>

      <main className="p-4 pb-24 max-w-4xl mx-auto space-y-6">
        {/* Stats Overview */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <StatCard 
            label={t('currentWeight')} 
            value={`${formatNumber(currentWeight, language)} ${t('kg')}`} 
            icon={<Scale />} 
            color="neon"
            trend={totalChange !== 0 ? (totalChange > 0 ? 'up' : 'down') : null}
            trendValue={Math.abs(totalChange).toFixed(1)}
          />
          <StatCard 
            label={t('startingWeight')} 
            value={`${formatNumber(startWeight, language)} ${t('kg')}`} 
            icon={<Calendar />} 
            color="blue"
          />
          <StatCard 
            label={t('goalWeight')} 
            value={`${formatNumber(goalWeight, language)} ${t('kg')}`} 
            icon={<Target />} 
            color="yellow"
          />
          <StatCard 
            label={t('progressToGoal')} 
            value={`${Math.round(progressToGoal)}%`} 
            icon={<TrendingUp />} 
            color="neon"
          />
        </div>

        {/* Progress Ring */}
        <Card className="neon">
          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-display font-bold text-xl text-white">{t('weightProgress')}</h2>
              <ProgressRing 
                progress={progressToGoal} 
                size={80} 
                strokeWidth={8} 
                showPercentage={false}
                color="neon"
              >
                <div className="text-center">
                  <span className="font-display font-bold text-2xl text-white">{Math.round(progressToGoal)}%</span>
                  <p className="text-xs text-neutral-400">{t('toGoal')}</p>
                </div>
              </ProgressRing>
            </div>

            {/* Mini Chart */}
            <div className="h-40 flex items-end justify-between gap-2 px-2">
              {weeklyData.length > 0 ? weeklyData.map((d, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-1">
                  <div 
                    className="w-full bg-neon rounded-t transition-all duration-500"
                    style={{ height: `${((d.weight - Math.min(...weeklyData.map(w => w.weight))) / 
                      (Math.max(...weeklyData.map(w => w.weight)) - Math.min(...weeklyData.map(w => w.weight)) || 1)) * 100}%` }}
                  />
                  <span className="text-xs text-neutral-400">{d.date}</span>
                </div>
              )) : (
                <div className="flex-1 flex flex-col items-center justify-center text-neutral-500">
                  <Calendar className="w-8 h-8 mx-auto mb-2 opacity-50" />
                  <span>{t('noDataYet')}</span>
                </div>
              )}
            </div>
          </div>
        </Card>

        {/* Weight Entry */}
        <Card className="neon">
          <div className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display font-bold text-xl text-white">{t('logWeight')}</h2>
              <span className="text-neutral-400 text-sm">{t('tapToEdit')}</span>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-3 mb-4">
              <Input
                label={t('weight')}
                type="number"
                step="0.1"
                value={newWeight}
                onChange={(e) => setNewWeight(e.target.value)}
                placeholder={currentWeight.toString()}
                className="flex-1"
              />
              <Input
                label={t('date')}
                type="date"
                value={newDate}
                onChange={(e) => setNewDate(e.target.value)}
                max={new Date().toISOString().split('T')[0]}
                className="w-full sm:w-48"
              />
              <Button onClick={handleAddWeight} className="h-fit">
                <Plus className="w-5 h-5 mr-2" />
                {t('add')}
              </Button>
            </div>

            {/* Weight History */}
            <div className="space-y-2 max-h-60 overflow-y-auto pr-2">
              {sortedLogs.length === 0 ? (
                <p className="text-neutral-500 text-center py-4">{t('noWeightLogs')}</p>
              ) : (
                sortedLogs.slice().reverse().map((log) => (
                  <WeightLogItem
                    key={log.date}
                    log={log}
                    editing={editingId === log.date}
                    editWeight={editWeight}
                    onEditClick={() => { setEditingId(log.date); setEditWeight(log.weight.toString()); }}
                    onSaveClick={() => handleUpdateWeight(log.date)}
                    onCancelClick={() => { setEditingId(null); setEditWeight(''); }}
                    onDeleteClick={() => handleDeleteWeight(log.date)}
                    onWeightChange={(e) => setEditWeight(e.target.value)}
                    language={language}
                    t={t}
                  />
                ))
              )}
            </div>
          </div>
        </Card>

        {/* Achievements */}
        <Card className="neon">
          <div className="p-6">
            <h2 className="font-display font-bold text-xl text-white mb-4">{t('achievements')}</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <AchievementBadge 
                earned={Math.abs(totalChange) >= 1} 
                icon={<TrendingUp />} 
                label={t('firstKg')} 
                color="neon"
              />
              <AchievementBadge 
                earned={Math.abs(totalChange) >= 5} 
                icon={<Target />} 
                label={t('fiveKg')} 
                color="blue"
              />
              <AchievementBadge 
                earned={logs.length >= 7} 
                icon={<Calendar />} 
                label={t('weekConsistency')} 
                color="yellow"
              />
              <AchievementBadge 
                earned={progressToGoal >= 100} 
                icon={<Award />} 
                label={t('goalReached')} 
                color="purple"
              />
            </div>
          </div>
        </Card>
      </main>
    </div>
  );
}

function StatCard({ label, value, icon, color, trend, trendValue }: any) {
  return (
    <Card className="neon p-4">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-neutral-400 text-sm">{label}</p>
          <p className="font-display font-bold text-2xl text-white mt-1">{value}</p>
          {trend && (
            <p className={cn('text-sm font-medium mt-1 flex items-center gap-1', trend === 'up' ? 'text-green-400' : 'text-red-400')}>
              {trend === 'up' ? '+' : '-'}{trendValue} {trend === 'up' ? 'kg' : 'kg'}
            </p>
          )}
        </div>
        <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center', `bg-${color}-500/20 text-${color}-500`)}>
          {icon}
        </div>
      </div>
    </Card>
  );
}

function WeightLogItem({ log, editing, editWeight, onEditClick, onSaveClick, onCancelClick, onDeleteClick, onWeightChange, language, t }: any) {
  if (editing) {
    return (
      <div className="flex items-center gap-2 p-3 bg-dark-100/50 rounded-xl">
        <Input
          type="number"
          step="0.1"
          value={editWeight}
          onChange={onWeightChange}
          className="w-24"
        />
        <span className="text-neutral-400 text-sm">{t('kg')}</span>
        <span className="text-neutral-500 text-xs">{formatDate(log.date, language)}</span>
        <Button size="sm" variant="outline" onClick={onSaveClick}>
          <Check className="w-4 h-4" />
        </Button>
        <Button size="sm" variant="ghost" onClick={onCancelClick}>
          <X className="w-4 h-4" />
        </Button>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-between p-3 bg-dark-100/50 rounded-xl group">
      <div className="flex items-center gap-4">
        <div className="w-8 h-8 bg-neon/10 rounded-lg flex items-center justify-center">
          <Scale className="w-4 h-4 text-neon" />
        </div>
        <div>
          <p className="font-bold text-white">{formatNumber(log.weight, language)} {t('kg')}</p>
          <p className="text-neutral-500 text-sm">{formatDate(log.date, language)}</p>
        </div>
      </div>
      <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <Button variant="ghost" size="sm" onClick={onEditClick}>
          <Edit className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="sm" onClick={onDeleteClick}>
          <Trash2 className="w-4 h-4 text-red-400" />
        </Button>
      </div>
    </div>
  );
}

function AchievementBadge({ earned, icon, label, color }: any) {
  return (
    <Card className={cn('neon p-4 text-center', !earned && 'opacity-40')}>
      <div className={cn('w-12 h-12 mx-auto mb-3 rounded-xl flex items-center justify-center', `bg-${color}-500/20 text-${color}-500`)}>
        {icon}
      </div>
      <p className="font-bold text-white text-sm">{label}</p>
      <p className="text-neutral-500 text-xs mt-1">{earned ? '✓ Unlocked' : 'Locked'}</p>
    </Card>
  );
}

const translations = {
  en: {
    progress: 'Progress',
    currentWeight: 'Current Weight',
    startingWeight: 'Starting Weight',
    goalWeight: 'Goal Weight',
    progressToGoal: 'Progress to Goal',
    weightProgress: 'Weight Progress',
    toGoal: 'to Goal',
    logWeight: 'Log Weight',
    tapToEdit: 'Tap to edit',
    weight: 'Weight',
    date: 'Date',
    add: 'Add',
    noWeightLogs: 'No weight logs yet. Add your first entry!',
    firstKg: 'First kg',
    fiveKg: '5 kg Lost',
    weekConsistency: 'Week Consistency',
    goalReached: 'Goal Reached!',
    achievements: 'Achievements',
    confirmDelete: 'Delete this entry?',
    kg: 'kg',
  },
  ar: {
    progress: 'التقدم',
    currentWeight: 'الوزن الحالي',
    startingWeight: 'الوزن الابتدائي',
    goalWeight: 'الوزن المستهدف',
    progressToGoal: 'التقدم للهدف',
    weightProgress: 'تقدم الوزن',
    toGoal: 'للهدف',
    logWeight: 'تسجيل الوزن',
    tapToEdit: 'اضغط للتعديل',
    weight: 'الوزن',
    date: 'التاريخ',
    add: 'إضافة',
    noWeightLogs: 'لا يوجد سجلات وزن بعد. أضف أول دخول!',
    firstKg: 'أول كيلو',
    fiveKg: '5 كيلو مفقود',
    weekConsistency: 'استمرارية أسبوع',
    goalReached: 'تم الوصول للهدف!',
    achievements: 'الإنجازات',
    confirmDelete: 'حذف هذا الإدخال؟',
    kg: 'كجم',
  },
};