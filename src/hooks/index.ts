import { useState, useEffect, useCallback } from 'react';
import { UserProfile, NutritionTargets, WorkoutProgram, Locale } from '@/types';
import { calculateNutrition } from '@/lib/nutrition';
import { generateProgram } from '@/lib/workouts';
import { 
  getProfile, saveProfile, 
  getNutrition, saveNutrition,
  getProgram, saveProgram,
  getLanguage, saveLanguage,
  isOnboardingCompleted, setCompletedOnboarding,
  getWeightLogs, saveWeightLog,
  getFoodLogs, saveFoodLog, getTodaysNutrition
} from '@/lib/storage';

export function useProfile() {
  const [profile, setProfileState] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const p = getProfile();
    setProfileState(p);
    setLoading(false);
  }, []);

  const updateProfile = useCallback((newProfile: UserProfile) => {
    saveProfile(newProfile);
    setProfileState(newProfile);
    
    // Recalculate nutrition
    const nutrition = calculateNutrition(newProfile);
    saveNutrition(nutrition);
    
    // Generate workout program
    const equipment = ['bodyweight']; // Default, can be expanded
    const program = generateProgram(newProfile.goal, 'beginner', equipment, 12);
    saveProgram(program);
  }, []);

  return { profile, loading, updateProfile };
}

export function useNutrition() {
  const [nutrition, setNutritionState] = useState<import('@/types').NutritionTargets | null>(null);
  const [todaysIntake, setTodaysIntake] = useState<{ calories: number; protein: number; carbs: number; fat: number }>({ calories: 0, protein: 0, carbs: 0, fat: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const n = getNutrition();
    setNutritionState(n);
    setTodaysIntake(getTodaysNutrition());
    setLoading(false);
  }, []);

  const refreshIntake = useCallback(() => {
    setTodaysIntake(getTodaysNutrition());
  }, []);

  return { nutrition, todaysIntake, loading, refreshIntake };
}

export function useProgram() {
  const [program, setProgramState] = useState<import('@/types').WorkoutProgram | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const p = getProgram();
    setProgramState(p);
    setLoading(false);
  }, []);

  const updateProgram = useCallback((newProgram: import('@/types').WorkoutProgram) => {
    saveProgram(newProgram);
    setProgramState(newProgram);
  }, []);

  return { program, loading, updateProgram };
}

export function useLanguage() {
  const [language, setLanguageState] = useState<Locale>('en');

  useEffect(() => {
    const lang = getLanguage();
    setLanguageState(lang);
  }, []);

  const changeLanguage = useCallback((lang: Locale) => {
    saveLanguage(lang);
    setLanguageState(lang);
  }, []);

  return { language, changeLanguage };
}

export function useOnboarding() {
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    setCompleted(isOnboardingCompleted());
  }, []);

  const complete = useCallback(() => {
    setCompletedOnboarding();
    setCompleted(true);
  }, []);

  return { completed, complete };
}

export function useWeightLogs() {
  const [logs, setLogs] = useState<Array<{ date: string; weight: number }>>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLogs(getWeightLogs());
    setLoading(false);
  }, []);

  const addLog = useCallback((log: { date: string; weight: number }) => {
    saveWeightLog(log);
    setLogs(getWeightLogs());
  }, []);

  return { logs, loading, addLog };
}

export function useFoodLogs() {
  const [logs, setLogs] = useState<Array<any>>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLogs(getFoodLogs());
    setLoading(false);
  }, []);

  const addLog = useCallback((log: any) => {
    saveFoodLog(log);
    setLogs(getFoodLogs());
  }, []);

  return { logs, loading, addLog };
}