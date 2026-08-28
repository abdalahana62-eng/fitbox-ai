'use client';

import { useState } from 'react';
import { User, Bell, Moon, Sun, Globe, Shield, Info, Trash2, Download, LogOut, Palette, Smartphone, Zap, Dumbbell, Utensils, Camera, BarChart3, Settings as SettingsIcon } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { RadioGroup } from '@/components/ui/RadioGroup';
import { cn, formatNumber } from '@/lib/utils';
import { useProfile, useLanguage } from '@/hooks';
import { translations, type Locale } from '@/lib/i18n';
import { clearAllData, saveLanguage } from '@/lib/storage';
import { UserProfile } from '@/types';

export function Settings() {
  const { profile, updateProfile } = useProfile();
  const { language, changeLanguage } = useLanguage();
  const [activeTab, setActiveTab] = useState<'profile' | 'preferences' | 'notifications' | 'data' | 'about'>('profile');
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  const t = (key: string) => {
    const dict = translations[language as Locale];
    return dict?.[key as keyof typeof dict] || key;
  };

  const tabs = [
    { id: 'profile', label: t('profile'), icon: <User className="w-5 h-5" /> },
    { id: 'preferences', label: t('preferences'), icon: <Palette className="w-5 h-5" /> },
    { id: 'notifications', label: t('notifications'), icon: <Bell className="w-5 h-5" /> },
    { id: 'data', label: t('data'), icon: <Download className="w-5 h-5" /> },
    { id: 'about', label: t('about'), icon: <Info className="w-5 h-5" /> },
  ];

  return (
    <div className="min-h-screen bg-dark-500 pb-24" dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <header className="sticky top-0 z-30 bg-dark-500/95 backdrop-blur-sm border-b border-border px-4 py-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <h1 className="font-display font-bold text-2xl text-white">{t('settings')}</h1>
        </div>
      </header>

      <main className="p-4 pb-24 max-w-4xl mx-auto space-y-6">
        {/* Tab Navigation */}
        <div className="flex overflow-x-auto gap-2 pb-2 -mx-4 px-4">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={cn(
                'flex items-center gap-2 px-4 py-2 rounded-xl font-medium text-sm whitespace-nowrap transition-all',
                activeTab === tab.id
                  ? 'bg-neon text-dark-500 shadow-neon-sm'
                  : 'bg-dark-100 text-neutral-300 hover:bg-neon/10 hover:text-neon'
              )}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Profile Tab */}
        {activeTab === 'profile' && profile && (
          <ProfileSettings profile={profile} onUpdate={updateProfile} language={language} t={t} />
        )}

        {/* Preferences Tab */}
        {activeTab === 'preferences' && (
          <PreferencesSettings language={language} changeLanguage={changeLanguage} theme={theme} setTheme={setTheme} t={t} />
        )}

        {/* Notifications Tab */}
        {activeTab === 'notifications' && (
          <NotificationsSettings t={t} />
        )}

        {/* Data Tab */}
        {activeTab === 'data' && (
          <DataSettings showDeleteConfirm={showDeleteConfirm} setShowDeleteConfirm={setShowDeleteConfirm} t={t} />
        )}

        {/* About Tab */}
        {activeTab === 'about' && (
          <AboutSettings t={t} />
        )}
      </main>
    </div>
  );
}

function ProfileSettings({ profile, onUpdate, language, t }: any) {
  const [formData, setFormData] = useState({
    name: profile.name || '',
    age: profile.age,
    gender: profile.gender,
    height: profile.height,
    weight: profile.weight,
    goalWeight: profile.goalWeight,
    activityLevel: profile.activityLevel,
    goal: profile.goal,
  });

  const handleSave = () => {
    onUpdate({ ...profile, ...formData } as any);
  };

  return (
    <Card className="neon animate-fade-in">
      <div className="p-6 space-y-6">
        <div className="flex items-center gap-4">
          <div className="w-20 h-20 bg-neon/10 rounded-xl flex items-center justify-center">
            <span className="font-display font-bold text-3xl text-neon">
              {formData.name?.charAt(0).toUpperCase() || 'U'}
            </span>
          </div>
          <div>
            <Input
              label={t('name')}
              value={formData.name}
              onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
              placeholder="Your Name"
            />
            <p className="text-neutral-500 text-sm mt-1">{t('profileVisibleToYou')}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Input label={t('age')} type="number" value={formData.age} onChange={(e) => setFormData(prev => ({ ...prev, age: parseInt(e.target.value) || 0 }))} />
          <Select label={t('gender')} value={formData.gender} onChange={(v) => setFormData(prev => ({ ...prev, gender: v }))} options={[{value:'male',label:t('male')},{value:'female',label:t('female')}]}/>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Input label={t('height')} type="number" value={formData.height} onChange={(e) => setFormData(prev => ({ ...prev, height: parseInt(e.target.value) || 0 }))} />
          <Input label={t('weight')} type="number" step="0.1" value={formData.weight} onChange={(e) => setFormData(prev => ({ ...prev, weight: parseFloat(e.target.value) || 0 }))} />
        </div>

        <Input label={t('goalWeight')} type="number" step="0.1" value={formData.goalWeight} onChange={(e) => setFormData(prev => ({ ...prev, goalWeight: parseFloat(e.target.value) || 0 }))} />

        <div>
          <label className="block text-sm font-medium text-neutral-300 mb-2">{t('activityLevel')}</label>
          <RadioGroup
            name="activity"
            value={formData.activityLevel}
            onChange={(v) => setFormData(prev => ({ ...prev, activityLevel: v }))}
            options={[
              { value: 'sedentary', label: translations[language].sedentary },
              { value: 'light', label: translations[language].light },
              { value: 'moderate', label: translations[language].moderate },
              { value: 'very_active', label: translations[language].veryActive },
            ]}
            direction="vertical"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-neutral-300 mb-2">{t('goal')}</label>
          <RadioGroup
            name="goal"
            value={formData.goal}
            onChange={(v) => setFormData(prev => ({ ...prev, goal: v }))}
            options={[
              { value: 'lose_fat', label: translations[language].loseFat },
              { value: 'build_muscle', label: translations[language].buildMuscle },
              { value: 'maintain', label: translations[language].maintain },
            ]}
            direction="vertical"
          />
        </div>

        <Button size="lg" className="w-full" onClick={handleSave}>
          <Check className="w-5 h-5 mr-2" />
          {t('saveChanges')}
        </Button>
      </div>
    </Card>
  );
}

function PreferencesSettings({ language, changeLanguage, theme, setTheme, t }: any) {
  return (
    <div className="space-y-4">
      <Card className="neon">
        <div className="p-6 space-y-6">
          <h2 className="font-display font-bold text-xl text-white">{t('language')}</h2>
          <RadioGroup
            name="language"
            value={language}
            onChange={(v) => changeLanguage(v as 'ar' | 'en')}
            options={[
              { value: 'en', label: 'English' },
              { value: 'ar', label: 'العربية' },
            ]}
          />
        </div>
      </Card>

      <Card className="neon">
        <div className="p-6 space-y-6">
          <h2 className="font-display font-bold text-xl text-white">{t('theme')}</h2>
          <RadioGroup
            name="theme"
            value={theme}
            onChange={(v) => setTheme(v as 'dark' | 'light')}
            options={[
              { value: 'dark', label: t('darkMode') },
              { value: 'light', label: t('lightMode') },
            ]}
          />
        </div>
      </Card>

      <Card className="neon">
        <div className="p-6 space-y-4">
          <h2 className="font-display font-bold text-xl text-white">{t('units')}</h2>
          <RadioGroup
            name="units"
            value="metric"
            onChange={() => {}}
            options={[
              { value: 'metric', label: t('metric') },
              { value: 'imperial', label: t('imperial') },
            ]}
          />
        </div>
      </Card>
    </div>
  );
}

function NotificationsSettings({ t }: any) {
  const notificationTypes = [
    { id: 'daily_reminder', label: t('dailyReminder'), desc: t('dailyReminderDesc'), default: true },
    { id: 'workout_reminder', label: t('workoutReminder'), desc: t('workoutReminderDesc'), default: true },
    { id: 'water_reminder', label: t('waterReminder'), desc: t('waterReminderDesc'), default: true },
    { id: 'progress_update', label: t('progressUpdate'), desc: t('progressUpdateDesc'), default: false },
  ];

  return (
    <Card className="neon">
      <div className="p-6 space-y-4">
        <h2 className="font-display font-bold text-xl text-white">{t('notifications')}</h2>
        <p className="text-neutral-400 text-sm">{t('manageNotifications')}</p>
        
        <div className="space-y-3">
          {notificationTypes.map((notif) => (
            <div key={notif.id} className="flex items-center justify-between p-4 bg-dark-100/50 rounded-xl">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-neon/10 rounded-lg flex items-center justify-center">
                  <Bell className="w-5 h-5 text-neon" />
                </div>
                <div>
                  <p className="font-medium text-white">{notif.label}</p>
                  <p className="text-neutral-500 text-sm">{notif.desc}</p>
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" defaultChecked={notif.default} className="sr-only peer" />
                <div className="w-11 h-6 bg-neutral-700 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-neon/30 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-neon"></div>
              </label>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}

function DataSettings({ showDeleteConfirm, setShowDeleteConfirm, t }: any) {
  return (
    <div className="space-y-4">
      <Card className="neon">
        <div className="p-6 space-y-4">
          <h2 className="font-display font-bold text-xl text-white">{t('exportData')}</h2>
          <p className="text-neutral-400">{t('exportDataDesc')}</p>
          <Button variant="outline" className="w-full" onClick={() => {}}>
            <Download className="w-5 h-5 mr-2" />
            {t('exportAllData')}
          </Button>
        </div>
      </Card>

      <Card className="neon">
        <div className="p-6 space-y-4">
          <h2 className="font-display font-bold text-xl text-white">{t('deleteAccount')}</h2>
          <p className="text-neutral-400">{t('deleteAccountDesc')}</p>
          <Button variant="danger" className="w-full" onClick={() => setShowDeleteConfirm(true)}>
            <Trash2 className="w-5 h-5 mr-2" />
            {t('deleteAccount')}
          </Button>
        </div>
      </Card>

      {showDeleteConfirm && (
        <Card className="neon border-red-500/50">
          <div className="p-6 space-y-4 text-center">
            <Trash2 className="w-12 h-12 text-red-400 mx-auto" />
            <h3 className="font-display font-bold text-xl text-white">{t('confirmDelete')}</h3>
            <p className="text-neutral-400">{t('deleteConfirmDesc')}</p>
            <div className="flex gap-3">
              <Button variant="outline" className="flex-1" onClick={() => setShowDeleteConfirm(false)}>
                {t('cancel')}
              </Button>
              <Button variant="danger" className="flex-1" onClick={() => { clearAllData(); window.location.reload(); }}>
                {t('delete')}
              </Button>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
}

function AboutSettings({ t }: any) {
  return (
    <div className="space-y-4">
      <Card className="neon">
        <div className="p-6 text-center">
          <div className="w-20 h-20 bg-neon/10 rounded-xl flex items-center justify-center mx-auto mb-4">
            <Dumbbell className="w-10 h-10 text-neon" />
          </div>
          <h2 className="font-display font-bold text-2xl text-white">FitBox AI</h2>
          <p className="text-neutral-400 mt-2">{t('version')} 1.0.0</p>
          <p className="text-neutral-500 text-sm mt-4 max-w-xs mx-auto">{t('aboutDescription')}</p>
        </div>
      </Card>

      <Card className="neon">
        <div className="p-6 space-y-3">
          <h3 className="font-display font-bold text-xl text-white">{t('links')}</h3>
          <div className="space-y-2">
            <LinkButton icon={<Shield />} label={t('privacyPolicy')} />
            <LinkButton icon={<Info />} label={t('termsOfService')} />
            <LinkButton icon={<Globe />} label={t('website')} />
            <LinkButton icon={<Smartphone />} label={t('installApp')} />
          </div>
        </div>
      </Card>

      <Card className="neon">
        <div className="p-6 space-y-3">
          <h3 className="font-display font-bold text-xl text-white">{t('features')}</h3>
          <div className="grid grid-cols-2 gap-3">
            <FeatureIcon icon={<Zap />} label={t('calorieCalculator')} />
            <FeatureIcon icon={<Dumbbell />} label={t('workoutPrograms')} />
            <FeatureIcon icon={<Utensils />} label={t('mealPlans')} />
            <FeatureIcon icon={<Camera />} label={t('foodScanner')} />
            <FeatureIcon icon={<BarChart3 />} label={t('progressTracking')} />
            <FeatureIcon icon={<Globe />} label={t('bilingual')} />
          </div>
        </div>
      </Card>
    </div>
  );
}

function LinkButton({ icon, label }: any) {
  return (
    <Button variant="ghost" className="w-full justify-start gap-3">
      {icon}
      <span>{label}</span>
    </Button>
  );
}

function FeatureIcon({ icon, label }: any) {
  return (
    <div className="p-4 bg-dark-100/50 rounded-xl flex items-center gap-3 group hover:bg-neon/10 transition-colors">
      <div className="w-10 h-10 bg-neon/10 rounded-lg flex items-center justify-center text-neon group-hover:bg-neon group-hover:text-dark-500 transition-colors">
        {icon}
      </div>
      <span className="font-medium text-white">{label}</span>
    </div>
  );
}

const translations = {
  en: {
    settings: 'Settings',
    profile: 'Profile',
    preferences: 'Preferences',
    notifications: 'Notifications',
    data: 'Data',
    about: 'About',
    name: 'Name',
    profileVisibleToYou: 'Visible only to you',
    age: 'Age',
    gender: 'Gender',
    male: 'Male',
    female: 'Female',
    height: 'Height',
    weight: 'Weight',
    goalWeight: 'Goal Weight',
    activityLevel: 'Activity Level',
    goal: 'Goal',
    saveChanges: 'Save Changes',
    language: 'Language',
    theme: 'Theme',
    darkMode: 'Dark Mode',
    lightMode: 'Light Mode',
    units: 'Units',
    metric: 'Metric (kg/cm)',
    imperial: 'Imperial (lbs/in)',
    notifications: 'Notifications',
    manageNotifications: 'Manage your notification preferences',
    dailyReminder: 'Daily Reminder',
    dailyReminderDesc: 'Get reminded to log your weight and meals',
    workoutReminder: 'Workout Reminder',
    workoutReminderDesc: 'Never miss a workout session',
    waterReminder: 'Water Reminder',
    waterReminderDesc: 'Stay hydrated throughout the day',
    progressUpdate: 'Progress Updates',
    progressUpdateDesc: 'Weekly progress summaries',
    exportData: 'Export Data',
    exportDataDesc: 'Download all your data as JSON',
    exportAllData: 'Export All Data',
    deleteAccount: 'Delete Account',
    deleteAccountDesc: 'Permanently delete your account and all data',
    confirmDelete: 'Confirm Delete',
    deleteConfirmDesc: 'This action cannot be undone. All your data will be permanently deleted.',
    cancel: 'Cancel',
    delete: 'Delete',
    about: 'About',
    version: 'Version',
    aboutDescription: 'Your personal AI fitness trainer. Built with care for your health journey.',
    links: 'Links',
    privacyPolicy: 'Privacy Policy',
    termsOfService: 'Terms of Service',
    website: 'Website',
    installApp: 'Install as App',
    features: 'Features',
    calorieCalculator: 'Calorie Calculator',
    workoutPrograms: 'Workout Programs',
    mealPlans: 'Meal Plans',
    foodScanner: 'Food Scanner',
    progressTracking: 'Progress Tracking',
    bilingual: 'Bilingual Support',
  },
  ar: {
    settings: 'الإعدادات',
    profile: 'الملف الشخصي',
    preferences: 'التفضيلات',
    notifications: 'الإشعارات',
    data: 'البيانات',
    about: 'حول التطبيق',
    name: 'الاسم',
    profileVisibleToYou: 'مرئي لك فقط',
    age: 'العمر',
    gender: 'الجنس',
    male: 'ذكر',
    female: 'أنثى',
    height: 'الطول',
    weight: 'الوزن',
    goalWeight: 'الوزن المستهدف',
    activityLevel: 'مستوى النشاط',
    goal: 'الهدف',
    saveChanges: 'حفظ التغييرات',
    language: 'اللغة',
    theme: 'المظهر',
    darkMode: 'الوضع الداكن',
    lightMode: 'الوضع الفاتح',
    units: 'الوحدات',
    metric: 'متري (كجم/سم)',
    imperial: 'إمبراطوري (رطل/بوصة)',
    notifications: 'الإشعارات',
    manageNotifications: 'إدارة تفضيلات الإشعارات',
    dailyReminder: 'تذكير يومي',
    dailyReminderDesc: 'تذكير لتسجيل وزنك ووجباتك',
    workoutReminder: 'تذكير التمارين',
    workoutReminderDesc: 'لا تفوت أي جلسة تمارين',
    waterReminder: 'تذكير الماء',
    waterReminderDesc: 'حافظ على ترطيب جسمك طوال اليوم',
    progressUpdate: 'تحديثات التقدم',
    progressUpdateDesc: 'ملخصات التقدم الأسبوعية',
    exportData: 'تصدير البيانات',
    exportDataDesc: 'تحميل جميع بياناتك بصيغة JSON',
    exportAllData: 'تصدير جميع البيانات',
    deleteAccount: 'حذف الحساب',
    deleteAccountDesc: 'حذف حسابك وجميع بياناتك نهائياً',
    confirmDelete: 'تأكيد الحذف',
    deleteConfirmDesc: 'لا يمكن التراجع عن هذا الإجراء. سيتم حذف جميع بياناتك نهائياً.',
    cancel: 'إلغاء',
    delete: 'حذف',
    about: 'حول التطبيق',
    version: 'الإصدار',
    aboutDescription: 'مدربك الذكي الشخصي لللياقة. صُنع بعناية لرحلة صحتك.',
    links: 'الروابط',
    privacyPolicy: 'سياسة الخصوصية',
    termsOfService: 'شروط الاستخدام',
    website: 'الموقع الإلكتروني',
    installApp: 'تثبيت كتطبيق',
    features: 'المميزات',
    calorieCalculator: 'حاسبة السعرات',
    workoutPrograms: 'برامج التمارين',
    mealPlans: 'خطط الوجبات',
    foodScanner: 'ماسح الطعام',
    progressTracking: 'تتبع التقدم',
    bilingual: 'دعم ثنائي اللغة',
  },
};