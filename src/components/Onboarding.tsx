'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowRight, User, Target, Activity, Dumbbell, Scale, ChevronLeft, ChevronRight, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { RadioGroup } from '@/components/ui/RadioGroup';
import { Card } from '@/components/ui/Card';
import { cn } from '@/lib/utils';
import { ACTIVITY_LEVELS, GOALS, LANGUAGES, UserProfile } from '@/types';
import { saveProfile, calculateNutrition, setCompletedOnboarding, getLanguage } from '@/lib/storage';
import { generateProgram } from '@/lib/workouts';
import { useLanguage } from '@/hooks';

const steps = [
  { id: 'details', title: { en: 'Details', ar: 'البيانات' }, icon: User },
  { id: 'body', title: { en: 'Body', ar: 'الجسم' }, icon: Activity },
  { id: 'goals', title: { en: 'Goals', ar: 'الأهداف' }, icon: Target },
  { id: 'activity', title: { en: 'Activity', ar: 'النشاط' }, icon: Dumbbell },
];

export function Onboarding() {
  const router = useRouter();
  const { language, changeLanguage } = useLanguage();
  const t = (key: string) => translations[language][key as keyof typeof translations.en] || key;
  const stepTitles = { en: 'Step', ar: 'خطوة' };
  
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<UserProfile>({
    age: 25,
    gender: 'male',
    height: 175,
    weight: 80,
    goalWeight: 75,
    activityLevel: 'moderate',
    goal: 'lose_fat',
    language: language,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateStep = () => {
    const newErrors: Record<string, string> = {};
    const step = steps[currentStep];
    
    if (step.id === 'details') {
      if (!formData.age || formData.age < 13 || formData.age > 100) newErrors.age = t('invalidInput');
    }
    if (step.id === 'body') {
      if (!formData.height || formData.height < 100 || formData.height > 250) newErrors.height = t('invalidInput');
      if (!formData.weight || formData.weight < 30 || formData.weight > 300) newErrors.weight = t('invalidInput');
      if (!formData.goalWeight || formData.goalWeight < 30 || formData.goalWeight > 300) newErrors.goalWeight = t('invalidInput');
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep()) {
      if (currentStep < steps.length - 1) {
        setCurrentStep(currentStep + 1);
      } else {
        handleSubmit();
      }
    }
  };

  const handleBack = () => {
    if (currentStep > 0) setCurrentStep(currentStep - 1);
  };

  const handleSubmit = async () => {
    const profile = { ...formData, language };
    saveProfile(profile);
    
    // Calculate nutrition
    const nutrition = calculateNutrition(profile);
    const { saveNutrition } = await import('@/lib/storage');
    saveNutrition(nutrition);
    
    // Generate workout program
    const program = generateProgram(profile.goal, 'beginner', ['bodyweight'], 12);
    const { saveProgram } = await import('@/lib/storage');
    saveProgram(program);
    
    setCompletedOnboarding();
    router.push('/');
    router.refresh();
  };

  const updateField = (field: keyof UserProfile, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: '' }));
  };

  const isLastStep = currentStep === steps.length - 1;

  return (
    <div className="min-h-screen bg-dark-500 flex flex-col" dir={language === 'ar' ? 'rtl' : 'ltr'}>
      {/* Progress Header */}
      <header className="p-4 md:p-6">
        <div className="max-w-xl mx-auto">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-neon rounded-lg flex items-center justify-center">
                <Dumbbell className="w-5 h-5 text-dark-500" />
              </div>
              <span className="font-display font-bold text-xl text-white">FitBox AI</span>
            </div>
            <select
              value={language}
              onChange={(e) => changeLanguage(e.target.value as 'ar' | 'en')}
              className="bg-dark-100 border border-border rounded-lg px-3 py-1.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-neon appearance-none bg-no-repeat bg-right pr-8"
              style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%2300FF88'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E\"); backgroundSize: '16px'" }}
            >
              <option value="en">English</option>
              <option value="ar">العربية</option>
            </select>
          </div>
          
          {/* Progress Steps */}
          <div className="flex items-center justify-between">
            {steps.map((step, index) => (
              <React.Fragment key={step.id}>
                <div className="flex flex-col items-center">
                  <div className={cn(
                    'w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all duration-300',
                    index < currentStep 
                      ? 'bg-neon text-dark-500' 
                      : index === currentStep 
                        ? 'bg-neon/20 border-2 border-neon text-neon' 
                        : 'bg-dark-100 border border-border text-neutral-500'
                  )}>
                    {index < currentStep ? (
                      <CheckCircle className="w-5 h-5" />
                    ) : (
                      <step.icon className="w-5 h-5" />
                    )}
                  </div>
                  <span className="mt-1 text-xs text-neutral-500">{t(step.title)}</span>
                </div>
                {index < steps.length - 1 && (
                  <div className={cn(
                    'flex-1 h-1 mx-2 rounded',
                    index < currentStep ? 'bg-neon' : 'bg-border'
                  )} />
                )}
              </React.Fragment>
            ))}
          </div>
          
          <p className="text-center mt-4 text-neutral-400 text-sm">
            {t(stepTitles)} {currentStep + 1} {t('of')} {steps.length}
          </p>
        </div>
      </header>

      {/* Form Content */}
      <main className="flex-1 p-4 md:p-6 overflow-y-auto">
        <div className="max-w-xl mx-auto">
          <Card className="neon animate-fade-in">
            <div className="p-6">
              {currentStep === 0 && (
                <DetailsStep formData={formData} errors={errors} onChange={updateField} t={t} />
              )}
              {currentStep === 1 && (
                <BodyStep formData={formData} errors={errors} onChange={updateField} t={t} />
              )}
              {currentStep === 2 && (
                <GoalsStep formData={formData} onChange={updateField} t={t} />
              )}
              {currentStep === 3 && (
                <ActivityStep formData={formData} onChange={updateField} t={t} />
              )}
            </div>
          </Card>

          {/* Navigation Buttons */}
          <div className="mt-6 flex gap-3">
            <Button
              variant="outline"
              size="lg"
              className="flex-1"
              onClick={handleBack}
              disabled={currentStep === 0}
            >
              <ChevronLeft className="w-5 h-5" />
              {t('back')}
            </Button>
            <Button
              size="lg"
              className="flex-1"
              onClick={handleNext}
            >
              {isLastStep ? t('calculatePlan') : t('next')}
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}

// Step Components
function DetailsStep({ formData, errors, onChange, t }: any) {
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-display font-bold text-white text-center mb-2">{t('enterDetails')}</h2>
      <p className="text-neutral-400 text-center mb-6">{t('welcomeSubtitle')}</p>
      
      <div className="grid grid-cols-2 gap-4">
        <Input
          label={t('age')}
          type="number"
          value={formData.age}
          onChange={(e) => onChange('age', parseInt(e.target.value) || 0)}
          error={errors.age}
          min={13}
          max={100}
          placeholder="25"
        />
        <Select
          label={t('gender')}
          value={formData.gender}
          onChange={(v) => onChange('gender', v)}
          options={[
            { value: 'male', label: t('male') },
            { value: 'female', label: t('female') },
          ]}
          placeholder={t('gender')}
        />
      </div>
    </div>
  );
}

function BodyStep({ formData, errors, onChange, t }: any) {
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-display font-bold text-white text-center mb-2">{t('body')}</h2>
      <p className="text-neutral-400 text-center mb-6">{t('enterYourBodyStats')}</p>
      
      <div className="space-y-4">
        <Input
          label={t('height')}
          type="number"
          value={formData.height}
          onChange={(e) => onChange('height', parseInt(e.target.value) || 0)}
          error={errors.height}
          min={100}
          max={250}
          placeholder="175"
        />
        <Input
          label={t('weight')}
          type="number"
          value={formData.weight}
          onChange={(e) => onChange('weight', parseInt(e.target.value) || 0)}
          error={errors.weight}
          min={30}
          max={300}
          placeholder="80"
        />
        <Input
          label={t('goalWeight')}
          type="number"
          value={formData.goalWeight}
          onChange={(e) => onChange('goalWeight', parseInt(e.target.value) || 0)}
          error={errors.goalWeight}
          min={30}
          max={300}
          placeholder="75"
        />
      </div>
    </div>
  );
}

function GoalsStep({ formData, onChange, t }: any) {
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-display font-bold text-white text-center mb-2">{t('goal')}</h2>
      <p className="text-neutral-400 text-center mb-6">{t('chooseYourMainGoal')}</p>
      
      <RadioGroup
        name="goal"
        value={formData.goal}
        onChange={(v) => onChange('goal', v)}
        options={[
          { value: 'lose_fat', label: t('loseFat'), icon: <Scale className="w-6 h-6" /> },
          { value: 'build_muscle', label: t('buildMuscle'), icon: <Dumbbell className="w-6 h-6" /> },
          { value: 'maintain', label: t('maintain'), icon: <Target className="w-6 h-6" /> },
        ]}
        direction="vertical"
      />
    </div>
  );
}

function ActivityStep({ formData, onChange, t }: any) {
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-display font-bold text-white text-center mb-2">{t('activityLevel')}</h2>
      <p className="text-neutral-400 text-center mb-6">{t('howActiveAreYou')}</p>
      
      <RadioGroup
        name="activity"
        value={formData.activityLevel}
        onChange={(v) => onChange('activityLevel', v)}
        options={[
          { value: 'sedentary', label: t('sedentary') },
          { value: 'light', label: t('light') },
          { value: 'moderate', label: t('moderate') },
          { value: 'very_active', label: t('veryActive') },
        ]}
        direction="vertical"
      />
    </div>
  );
}

// Translation helpers
const translations = {
  en: {
    welcomeSubtitle: 'Your personal AI trainer in your pocket',
    enterDetails: 'Enter Your Details',
    body: 'Body Stats',
    enterYourBodyStats: 'Enter your body measurements',
    goal: 'Main Goal',
    chooseYourMainGoal: 'Choose your main fitness goal',
    activityLevel: 'Activity Level',
    howActiveAreYou: 'How active are you on average?',
    age: 'Age',
    gender: 'Gender',
    male: 'Male',
    female: 'Female',
    height: 'Height (cm)',
    weight: 'Current Weight (kg)',
    goalWeight: 'Goal Weight (kg)',
    loseFat: 'Lose Fat',
    buildMuscle: 'Build Muscle',
    maintain: 'Maintain Weight',
    sedentary: 'Sedentary (office job)',
    light: 'Light (1-3 days/week)',
    moderate: 'Moderate (3-5 days/week)',
    veryActive: 'Very Active (6-7 days/week)',
    calculatePlan: 'Calculate My Plan',
    next: 'Next',
    back: 'Back',
    of: 'of',
    invalidInput: 'Invalid input',
    Step: 'Step',
    of: 'of',
  },
  ar: {
    welcomeSubtitle: 'مدربك الذكي الشخصي في جيبك',
    enterDetails: 'أدخل بياناتك',
    body: 'قياسات الجسم',
    enterYourBodyStats: 'أدخل قياسات جسمك',
    goal: 'الهدف الرئيسي',
    chooseYourMainGoal: 'اختر هدفك الرياضي الرئيسي',
    activityLevel: 'مستوى النشاط',
    howActiveAreYou: 'ما هو مستوى نشاطك المعتاد؟',
    age: 'العمر',
    gender: 'الجنس',
    male: 'ذكر',
    female: 'أنثى',
    height: 'الطول (سم)',
    weight: 'الوزن الحالي (كجم)',
    goalWeight: 'الوزن المستهدف (كجم)',
    loseFat: 'إنقاص الدهون',
    buildMuscle: 'بناء عضلات',
    maintain: 'الحفاظ على الوزن',
    sedentary: 'خامل (عمل مكتبي)',
    light: 'خفيف (1-3 أيام/أسبوع)',
    moderate: 'متوسط (3-5 أيام/أسبوع)',
    veryActive: 'نشط جداً (6-7 أيام/أسبوع)',
    calculatePlan: 'احسب خطتي',
    next: 'التالي',
    back: 'رجوع',
    of: 'من',
    invalidInput: 'مدخل غير صحيح',
    Step: 'خطوة',
  },
};