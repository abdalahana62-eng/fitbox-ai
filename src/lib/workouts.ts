import { Exercise, WorkoutProgram, WorkoutDay } from '@/types';

export const exercises: Exercise[] = [
  // Chest
  {
    id: 'pushup',
    name: 'Push Up',
    nameAr: 'ضغط صدر',
    muscle: 'Chest',
    muscleAr: 'الصدر',
    sets: 3,
    reps: '12-15',
    image: 'https://i.imgur.com/8Km9tLL.png',
    instructions: 'Keep core tight, lower chest to floor, push up explosively.',
    instructionsAr: 'حافظ على شد البطن، أنزل صدرك للأرض، ادفع لأعلى بقوة.',
    equipment: 'bodyweight',
    difficulty: 'beginner',
  },
  {
    id: 'incline_pushup',
    name: 'Incline Push Up',
    nameAr: 'ضغط صدر مائل',
    muscle: 'Upper Chest',
    muscleAr: 'الصدر العلوي',
    sets: 3,
    reps: '12-15',
    image: 'https://i.imgur.com/incline_pushup.png',
    instructions: 'Hands on elevated surface, lower chest to surface, push up.',
    instructionsAr: 'اليدين على سطح مرتفع، أنزل صدرك للسطح، ادفع لأعلى.',
    equipment: 'bodyweight',
    difficulty: 'beginner',
  },
  {
    id: 'dumbbell_bench_press',
    name: 'Dumbbell Bench Press',
    nameAr: 'ضغط دمبل مستلقٍ',
    muscle: 'Chest',
    muscleAr: 'الصدر',
    sets: 4,
    reps: '8-12',
    image: 'https://i.imgur.com/db_bench.png',
    instructions: 'Lie flat, press dumbbells up, lower with control.',
    instructionsAr: 'استلقِ مستوياً، ادفع الدمبلز لأعلى، أنزل بتحكم.',
    equipment: 'dumbbell',
    difficulty: 'intermediate',
  },

  // Back
  {
    id: 'pullup',
    name: 'Pull Up',
    nameAr: 'عقلة',
    muscle: 'Back',
    muscleAr: 'الظهر',
    sets: 3,
    reps: '8-12',
    image: 'https://i.imgur.com/pullup.png',
    instructions: 'Hang from bar, pull chest to bar, lower with control.',
    instructionsAr: 'تعليق على العارضة، اسحب صدرك للعارضة، أنزل بتحكم.',
    equipment: 'bodyweight',
    difficulty: 'advanced',
  },
  {
    id: 'dumbbell_row',
    name: 'Single Arm Dumbbell Row',
    nameAr: 'سحب دمبل بيد واحدة',
    muscle: 'Back',
    muscleAr: 'الظهر',
    sets: 3,
    reps: '10-12',
    image: 'https://i.imgur.com/db_row.png',
    instructions: 'Knee on bench, pull dumbbell to hip, squeeze lat.',
    instructionsAr: 'ركبة على المقعد، اسحب الدمبل للورك، اضغط على اللات.',
    equipment: 'dumbbell',
    difficulty: 'intermediate',
  },

  // Legs
  {
    id: 'squat',
    name: 'Bodyweight Squat',
    nameAr: 'سكوات وزن الجسم',
    muscle: 'Legs',
    muscleAr: 'الأرجل',
    sets: 4,
    reps: '15-20',
    image: 'https://i.imgur.com/Qk0p3.png',
    instructions: 'Feet shoulder-width, sit back, keep chest up, drive through heels.',
    instructionsAr: 'قدمان بعرض الكتف، اجلس للخلف، أبقِ صدرك لأعلى، ادفع بالكعبين.',
    equipment: 'bodyweight',
    difficulty: 'beginner',
  },
  {
    id: 'lunge',
    name: 'Walking Lunge',
    nameAr: 'الخطوة الأمامية',
    muscle: 'Legs',
    muscleAr: 'الأرجل',
    sets: 3,
    reps: '12 each leg',
    image: 'https://i.imgur.com/lunge.png',
    instructions: 'Step forward, lower back knee to floor, push up and step.',
    instructionsAr: 'خطوة للأمام، أنزل الركبة الخلفية للأرض، ادفع لأعلى وخطوة.',
    equipment: 'bodyweight',
    difficulty: 'beginner',
  },
  {
    id: 'bulgarian_split_squat',
    name: 'Bulgarian Split Squat',
    nameAr: 'سكوات بلغاري',
    muscle: 'Legs',
    muscleAr: 'الأرجل',
    sets: 3,
    reps: '10-12 each leg',
    image: 'https://i.imgur.com/bulgarian.png',
    instructions: 'Rear foot elevated, lower until front thigh parallel, drive up.',
    instructionsAr: 'القدم الخلفية مرتفعة، أنزل حتى الفخذ موازي، ادفع لأعلى.',
    equipment: 'bodyweight',
    difficulty: 'intermediate',
  },

  // Shoulders
  {
    id: 'pike_pushup',
    name: 'Pike Push Up',
    nameAr: 'ضغط بايك',
    muscle: 'Shoulders',
    muscleAr: 'الكتف',
    sets: 3,
    reps: '8-12',
    image: 'https://i.imgur.com/pike_pushup.png',
    instructions: 'Hips high, head to floor, push up. Targets shoulders.',
    instructionsAr: 'الوركين عاليين، الرأس للأرض، ادفع لأعلى. يستهدف الكتف.',
    equipment: 'bodyweight',
    difficulty: 'intermediate',
  },
  {
    id: 'dumbbell_shoulder_press',
    name: 'Dumbbell Shoulder Press',
    nameAr: 'ضغط دمبل كتف',
    muscle: 'Shoulders',
    muscleAr: 'الكتف',
    sets: 4,
    reps: '8-12',
    image: 'https://i.imgur.com/db_shoulder.png',
    instructions: 'Press dumbbells overhead, lower to ear level.',
    instructionsAr: 'ادفع الدمبلز فوق الرأس، أنزل لمستوى الأذن.',
    equipment: 'dumbbell',
    difficulty: 'intermediate',
  },

  // Arms
  {
    id: 'diamond_pushup',
    name: 'Diamond Push Up',
    nameAr: 'ضغط ماسي',
    muscle: 'Triceps',
    muscleAr: 'التراي',
    sets: 3,
    reps: '8-12',
    image: 'https://i.imgur.com/diamond_pushup.png',
    instructions: 'Hands close forming diamond, lower chest to hands, push up.',
    instructionsAr: 'اليدين قريبتان تشكلان ماسة، أنزل صدرك لليد، ادفع لأعلى.',
    equipment: 'bodyweight',
    difficulty: 'intermediate',
  },
  {
    id: 'dumbbell_curl',
    name: 'Dumbbell Bicep Curl',
    nameAr: 'ثني دمبل باي',
    muscle: 'Biceps',
    muscleAr: 'الباي',
    sets: 3,
    reps: '12-15',
    image: 'https://i.imgur.com/db_curl.png',
    instructions: 'Curl dumbbells up, squeeze biceps, lower slowly.',
    instructionsAr: 'اثنِ الدمبلز لأعلى، اضغط على الباي، أنزل ببطء.',
    equipment: 'dumbbell',
    difficulty: 'beginner',
  },

  // Core
  {
    id: 'plank',
    name: 'Plank',
    nameAr: 'بلانك',
    muscle: 'Core',
    muscleAr: 'الأساس',
    sets: 3,
    reps: '45-60 sec',
    image: 'https://i.imgur.com/3Z9tW.png',
    instructions: 'Forearms on floor, body straight, engage core, breathe.',
    instructionsAr: 'الساعدان على الأرض، الجسم مستقيم، شد الأساس، تنفس.',
    equipment: 'bodyweight',
    difficulty: 'beginner',
  },
  {
    id: 'dead_bug',
    name: 'Dead Bug',
    nameAr: 'ديد باغ',
    muscle: 'Core',
    muscleAr: 'الأساس',
    sets: 3,
    reps: '12 each side',
    image: 'https://i.imgur.com/deadbug.png',
    instructions: 'Back flat, opposite arm/leg extend, return, switch.',
    instructionsAr: 'الظهر مستوٍ، ذراع ورجل متعاكسان يمدان، ارجع، بدّل.',
    equipment: 'bodyweight',
    difficulty: 'beginner',
  },
  {
    id: 'hanging_knee_raise',
    name: 'Hanging Knee Raise',
    nameAr: 'رفع ركبتين معلق',
    muscle: 'Core',
    muscleAr: 'الأساس',
    sets: 3,
    reps: '12-15',
    image: 'https://i.imgur.com/hanging_knee.png',
    instructions: 'Hang from bar, raise knees to chest, lower controlled.',
    instructionsAr: 'تعليق على العارضة، ارفع الركبتين للصدر، أنزل بتحكم.',
    equipment: 'bodyweight',
    difficulty: 'intermediate',
  },

  // Cardio
  {
    id: 'burpees',
    name: 'Burpees',
    nameAr: 'بربيز',
    muscle: 'Full Body',
    muscleAr: 'الجسم كامل',
    sets: 3,
    reps: '10-15',
    image: 'https://i.imgur.com/2y9tW.png',
    instructions: 'Squat, kick back, push up, jump up. Full body explosive.',
    instructionsAr: 'سكوات، اركب للخلف، ضغط، اقفز. جسم كامل انفجاري.',
    equipment: 'bodyweight',
    difficulty: 'advanced',
  },
  {
    id: 'mountain_climbers',
    name: 'Mountain Climbers',
    nameAr: 'متسلق الجبل',
    muscle: 'Core',
    muscleAr: 'الأساس',
    sets: 3,
    reps: '30 sec',
    image: 'https://i.imgur.com/mountain_climbers.png',
    instructions: 'Plank position, drive knees to chest alternately fast.',
    instructionsAr: 'وضعية البلانك، اسحب الركبتين للصدر بالتناوب بسرعة.',
    equipment: 'bodyweight',
    difficulty: 'intermediate',
  },
];

export function generateProgram(
  goal: 'lose_fat' | 'build_muscle' | 'maintain',
  level: 'beginner' | 'intermediate' | 'advanced',
  equipment: string[],
  durationWeeks: number = 12
): WorkoutProgram {
  const hasDumbbell = equipment.includes('dumbbell');
  const hasBarbell = equipment.includes('barbell');
  const hasGym = hasDumbbell || hasBarbell;

  // Filter exercises by available equipment and level
  const availableExercises = exercises.filter(ex => {
    const equipmentMatch = ex.equipment === 'bodyweight' || equipment.includes(ex.equipment);
    const levelOrder = { beginner: 1, intermediate: 2, advanced: 3 };
    const levelMatch = levelOrder[ex.difficulty] <= levelOrder[level];
    return equipmentMatch && levelMatch;
  });

  // Define split based on goal
  const splits = {
    lose_fat: ['Upper', 'Lower', 'Cardio/Core', 'Upper', 'Lower', 'Cardio/Core', 'Rest'],
    build_muscle: ['Push', 'Pull', 'Legs', 'Rest', 'Push', 'Pull', 'Legs'],
    maintain: ['Full Body', 'Cardio', 'Upper', 'Lower', 'Core', 'Active Recovery', 'Rest'],
  };

  const split = splits[goal];
  const daysPerWeek = split.length - 1; // minus rest

  const schedule: WorkoutDay[] = [];
  
  for (let week = 1; week <= durationWeeks; week++) {
    for (let dayIdx = 0; dayIdx < split.length; dayIdx++) {
      const focus = split[dayIdx];
      if (focus === 'Rest') continue;
      
      const dayExercises = selectExercisesForFocus(focus, availableExercises, goal, hasGym);
      
      schedule.push({
        day: (week - 1) * daysPerWeek + dayIdx + 1,
        dayAr: `اليوم ${(week - 1) * daysPerWeek + dayIdx + 1}`,
        focus,
        focusAr: translateFocus(focus),
        exercises: dayExercises,
      });
    }
  }

  const programNames = {
    lose_fat: { en: 'Fat Loss Shred', ar: 'برنامج حرق الدهون' },
    build_muscle: { en: 'Muscle Builder', ar: 'برنامج بناء العضلات' },
    maintain: { en: 'Maintenance Mode', ar: 'برنامج الحفاظ' },
  };

  return {
    id: `${goal}-${level}-${durationWeeks}w`,
    name: programNames[goal].en,
    nameAr: programNames[goal].ar,
    description: `${durationWeeks}-week ${goal.replace('_', ' ')} program for ${level} level`,
    descriptionAr: `برنامج ${durationWeeks} أسبوع لـ ${goal === 'lose_fat' ? 'حرق الدهون' : goal === 'build_muscle' ? 'بناء العضلات' : 'الحفاظ'} بمستوى ${level === 'beginner' ? 'مبتدئ' : level === 'intermediate' ? 'متوسط' : 'متقدم'}`,
    duration: durationWeeks,
    daysPerWeek,
    level,
    equipment,
    schedule,
  };
}

function selectExercisesForFocus(
  focus: string,
  available: Exercise[],
  goal: string,
  hasGym: boolean
): Exercise[] {
  const muscleMap: Record<string, string[]> = {
    'Upper': ['Chest', 'Back', 'Shoulders', 'Triceps', 'Biceps'],
    'Lower': ['Legs', 'Glutes'],
    'Push': ['Chest', 'Shoulders', 'Triceps'],
    'Pull': ['Back', 'Biceps', 'Rear Delts'],
    'Legs': ['Legs', 'Glutes'],
    'Full Body': ['Chest', 'Back', 'Legs', 'Shoulders', 'Core'],
    'Cardio/Core': ['Core', 'Full Body'],
    'Core': ['Core'],
    'Active Recovery': ['Core'],
  };

  const targetMuscles = muscleMap[focus] || ['Full Body'];
  const targetExercises = available.filter(ex => targetMuscles.includes(ex.muscle));
  
  // Pick 4-6 exercises per session
  const count = hasGym ? 6 : 5;
  return targetExercises.slice(0, count);
}

function translateFocus(focus: string): string {
  const map: Record<string, string> = {
    'Upper': 'علوي',
    'Lower': 'سفلي',
    'Push': 'دفع',
    'Pull': 'سحب',
    'Legs': 'أرجل',
    'Full Body': 'جسم كامل',
    'Cardio/Core': 'كاردو/أساس',
    'Core': 'الأساس',
    'Active Recovery': 'استشفاء نشط',
  };
  return map[focus] || focus;
}

export const presetPrograms: WorkoutProgram[] = [
  generateProgram('lose_fat', 'beginner', ['bodyweight'], 12),
  generateProgram('lose_fat', 'intermediate', ['bodyweight', 'dumbbell'], 12),
  generateProgram('build_muscle', 'beginner', ['bodyweight', 'dumbbell'], 12),
  generateProgram('build_muscle', 'intermediate', ['bodyweight', 'dumbbell', 'barbell'], 12),
  generateProgram('maintain', 'beginner', ['bodyweight'], 8),
];