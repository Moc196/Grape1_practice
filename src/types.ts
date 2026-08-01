export type MascotId = 'bear' | 'bunny' | 'dragon' | 'cat';

export interface Mascot {
  id: MascotId;
  name: string;
  avatar: string;
  role: string;
  color: string;
  catchphrase: string;
}

export type ExerciseType = 
  | 'count_objects'       // Đếm hình
  | 'compare_numbers'     // So sánh > < =
  | 'visual_addition'     // Cộng hình ảnh
  | 'visual_subtraction'  // Trừ hình ảnh
  | 'number_addition'     // Cộng số
  | 'number_subtraction'  // Trừ số
  | 'fill_missing'        // Điền số còn thiếu (e.g., 3 + ? = 7)
  | 'double_op'           // Phép tính 3 số (e.g., 2 + 3 + 1)
  | 'story_math';         // Toán đố ngắn

export interface ObjectItem {
  id: string;
  type: 'apple' | 'carrot' | 'star' | 'duck' | 'car' | 'candy' | 'fish' | 'balloon';
  label: string;
  icon: string;
  color: string;
}

export interface Exercise {
  id: string;
  type: ExerciseType;
  questionText: string;
  speakText?: string;
  num1: number;
  num2: number;
  num3?: number;
  operator: '+' | '-' | '>' | '<' | '=';
  secondOperator?: '+' | '-';
  correctAnswer: number | string;
  options: (number | string)[];
  objectType: ObjectItem['type'];
  crossedOutCount?: number; // for subtraction visual representation
  hintText?: string;
  storyDetails?: {
    person: string;
    item: string;
    action: string;
  };
}

export interface Lesson {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  icon: string;
  badge: string;
  color: string;
  bgGradient: string;
  exercisesCount: number;
  requiredStars: number;
  unlocked: boolean;
  topic: 'count' | 'compare' | 'add5' | 'sub5' | 'add10' | 'sub10' | 'missing' | 'double' | 'story' | 'boss';
}

export interface DailyLog {
  date: string; // YYYY-MM-DD
  dayOfWeek: string; // T2, T3, T4...
  timeSpentSeconds: number;
  questionsAttempted: number;
  questionsCorrect: number;
  starsEarned: number;
}

export interface Sticker {
  id: string;
  title: string;
  icon: string;
  description: string;
  category: 'dragon' | 'badge' | 'toy' | 'star';
  unlockedAt?: string;
  requiredStars: number;
}

export interface StudentProgress {
  studentName: string;
  studentAge: number;
  avatar: string;
  totalStars: number;
  currentLevel: number;
  completedLessons: number[];
  unlockedStickers: string[];
  totalTimeSpentSeconds: number;
  totalQuestionsAnswered: number;
  totalCorrectAnswers: number;
  streakDays: number;
  lastActiveDate: string;
  weeklyLogs: DailyLog[];
  categoryAccuracy: {
    count: { total: number; correct: number };
    compare: { total: number; correct: number };
    addition: { total: number; correct: number };
    subtraction: { total: number; correct: number };
    missing: { total: number; correct: number };
    story: { total: number; correct: number };
  };
  dragonEggs: {
    eggId: string;
    dragonName: string;
    dragonIcon: string;
    progress: number; // 0 to 100
    hatched: boolean;
  }[];
}

export interface ParentSettings {
  pin: string;
  soundEnabled: boolean;
  voiceEnabled: boolean;
  dailyGoalMinutes: number;
  difficultyMode: 'easy' | 'normal' | 'challenge';
}
