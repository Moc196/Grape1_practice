import { StudentProgress, Lesson, Sticker, ParentSettings, DailyLog } from '../types';

const STORAGE_KEY_PROGRESS = 'be_gioi_toan_progress_v1';
const STORAGE_KEY_SETTINGS = 'be_gioi_toan_settings_v1';

export const INITIAL_STICKERS: Sticker[] = [
  { id: 'stk_1', title: 'Rồng Con Đáng Yêu', icon: '🐲', description: 'Hoàn thành bài học đầu tiên', category: 'dragon', requiredStars: 3 },
  { id: 'stk_2', title: 'Thần Đồng Nhỏ', icon: '👑', description: 'Đạt 15 ngôi sao sáng', category: 'star', requiredStars: 15 },
  { id: 'stk_3', title: 'Bầy Vịt Xinh', icon: '🐥', description: 'Đạt 30 ngôi sao', category: 'toy', requiredStars: 30 },
  { id: 'stk_4', title: 'Chiến Sĩ Toán Học', icon: '🛡️', description: 'Đạt 50 ngôi sao', category: 'badge', requiredStars: 50 },
  { id: 'stk_5', title: 'Rồng Vàng Quyền Năng', icon: '🐲✨', description: 'Ấp nở Rồng Vàng Thần Kỳ', category: 'dragon', requiredStars: 80 },
  { id: 'stk_6', title: 'Huy Chương Vô Địch', icon: '🏆', description: 'Đạt 100 ngôi sao', category: 'badge', requiredStars: 100 },
];

export const INITIAL_LESSONS: Lesson[] = [
  {
    id: 1,
    title: 'Bài 1: Đếm Số & Nhận Biết',
    subtitle: 'Làm quen với các số từ 0 đến 10',
    description: 'Kho 50 bài tập luyện đếm hoa quả, chú vịt và nhận biết mặt số cực vui.',
    icon: '🎈',
    badge: 'Mầm Xanh',
    color: 'from-emerald-400 to-teal-500',
    bgGradient: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    exercisesCount: 50,
    requiredStars: 0,
    unlocked: true,
    topic: 'count',
  },
  {
    id: 2,
    title: 'Bài 2: So Sánh Số',
    subtitle: 'Dấu Lớn (>), Bé (<) và Bằng (=)',
    description: 'Kho 50 bài tập rèn so sánh số lượng vật thể và đặt dấu thích hợp.',
    icon: '⚖️',
    badge: 'Cân Bằng',
    color: 'from-blue-400 to-indigo-500',
    bgGradient: 'bg-blue-50 text-blue-700 border-blue-200',
    exercisesCount: 50,
    requiredStars: 3,
    unlocked: true,
    topic: 'compare',
  },
  {
    id: 3,
    title: 'Bài 3: Phép Cộng Đến 5',
    subtitle: 'Thêm vào và gộp lại',
    description: 'Kho 50 bài tập thực hành cộng gộp các con vật và hình ảnh dễ thương.',
    icon: '➕',
    badge: 'Thêm Vui',
    color: 'from-pink-400 to-rose-500',
    bgGradient: 'bg-pink-50 text-pink-700 border-pink-200',
    exercisesCount: 50,
    requiredStars: 6,
    unlocked: false,
    topic: 'add5',
  },
  {
    id: 4,
    title: 'Bài 4: Phép Trừ Trong 5',
    subtitle: 'Bớt đi và còn lại',
    description: 'Kho 50 bài tập thực hành bớt vật thể đơn giản sinh động.',
    icon: '➖',
    badge: 'Tách Số',
    color: 'from-amber-400 to-orange-500',
    bgGradient: 'bg-amber-50 text-amber-700 border-amber-200',
    exercisesCount: 50,
    requiredStars: 10,
    unlocked: false,
    topic: 'sub5',
  },
  {
    id: 5,
    title: 'Bài 5: Phép Cộng Phạm Vi 10',
    subtitle: 'Cộng nâng cao sinh động',
    description: 'Kho 50 bài tập luyện cộng số trong phạm vi 10 mười ngón tay.',
    icon: '🖐️',
    badge: 'Mười Bàn Tay',
    color: 'from-purple-400 to-violet-500',
    bgGradient: 'bg-purple-50 text-purple-700 border-purple-200',
    exercisesCount: 50,
    requiredStars: 15,
    unlocked: false,
    topic: 'add10',
  },
  {
    id: 6,
    title: 'Bài 6: Phép Trừ Phạm Vi 10',
    subtitle: 'Trừ nhanh không lo sai',
    description: 'Kho 50 bài tập hình ảnh sinh động giúp bé làm quen trừ phạm vi 10.',
    icon: '🍎',
    badge: 'Siêu Trừ',
    color: 'from-red-400 to-pink-500',
    bgGradient: 'bg-red-50 text-red-700 border-red-200',
    exercisesCount: 50,
    requiredStars: 20,
    unlocked: false,
    topic: 'sub10',
  },
  {
    id: 7,
    title: 'Bài 7: Tìm Số Còn Thiếu',
    subtitle: 'Điền số vào ô bí ẩn',
    description: 'Kho 50 bài tập tìm số thích hợp để hoàn thành phép tính.',
    icon: '🔍',
    badge: 'Thám Tử',
    color: 'from-cyan-400 to-blue-500',
    bgGradient: 'bg-cyan-50 text-cyan-700 border-cyan-200',
    exercisesCount: 50,
    requiredStars: 25,
    unlocked: false,
    topic: 'missing',
  },
  {
    id: 8,
    title: 'Bài 8: Phép Tính 3 Số',
    subtitle: 'Tính liên tiếp siêu vui',
    description: 'Kho 50 bài tập luyện tính 3 số liên tiếp: A + B + C.',
    icon: '🚀',
    badge: 'Thần Tốc',
    color: 'from-fuchsia-400 to-purple-600',
    bgGradient: 'bg-fuchsia-50 text-fuchsia-700 border-fuchsia-200',
    exercisesCount: 50,
    requiredStars: 30,
    unlocked: false,
    topic: 'double',
  },
  {
    id: 9,
    title: 'Bài 9: Toán Đố Câu Truyện',
    subtitle: 'Toán có lời văn vui nhộn',
    description: 'Kho 50 câu chuyện toán đố hấp dẫn cùng Gấu Misa, Thỏ Ngọc, Khủng Long.',
    icon: '📖',
    badge: 'Thông Thái',
    color: 'from-amber-500 to-yellow-600',
    bgGradient: 'bg-yellow-50 text-yellow-700 border-yellow-200',
    exercisesCount: 50,
    requiredStars: 35,
    unlocked: false,
    topic: 'story',
  },
  {
    id: 10,
    title: 'Bài 10: Chinh Phục Đỉnh Rồng',
    subtitle: 'Đại Thử Thách Lớp 1',
    description: 'Kho 50 thử thách tổng hợp giúp bé sẵn sàng vào Lớp 1 đạt điểm 10 tuyệt đối!',
    icon: '🐲',
    badge: 'Vua Toán Học',
    color: 'from-rose-500 to-red-600',
    bgGradient: 'bg-rose-50 text-rose-700 border-rose-200',
    exercisesCount: 50,
    requiredStars: 40,
    unlocked: false,
    topic: 'boss',
  },
];

export function getTodayDateString(): string {
  const d = new Date();
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getVietnameseDayName(d = new Date()): string {
  const dayIndex = d.getDay();
  const days = ['Chủ Nhật', 'Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7'];
  return days[dayIndex];
}

export function generateInitialWeeklyLogs(): DailyLog[] {
  const logs: DailyLog[] = [];
  const today = new Date();

  // Generate logs for the last 7 days ending today
  for (let i = 6; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);

    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    const dateStr = `${year}-${month}-${day}`;

    logs.push({
      date: dateStr,
      dayOfWeek: getVietnameseDayName(d),
      timeSpentSeconds: i === 0 ? 300 : (i % 2 === 0 ? 600 + i * 120 : 0), // realistic initial demo data
      questionsAttempted: i === 0 ? 10 : (i % 2 === 0 ? 15 + i * 2 : 0),
      questionsCorrect: i === 0 ? 9 : (i % 2 === 0 ? 14 + i * 2 : 0),
      starsEarned: i === 0 ? 5 : (i % 2 === 0 ? 8 : 0),
    });
  }
  return logs;
}

export function getDefaultProgress(): StudentProgress {
  return {
    studentName: 'Bé Yêu',
    studentAge: 6,
    avatar: '👧',
    totalStars: 12,
    currentLevel: 1,
    completedLessons: [1],
    unlockedStickers: ['stk_1', 'stk_2'],
    totalTimeSpentSeconds: 1800,
    totalQuestionsAnswered: 35,
    totalCorrectAnswers: 32,
    streakDays: 3,
    lastActiveDate: getTodayDateString(),
    weeklyLogs: generateInitialWeeklyLogs(),
    categoryAccuracy: {
      count: { total: 10, correct: 10 },
      compare: { total: 8, correct: 7 },
      addition: { total: 10, correct: 9 },
      subtraction: { total: 7, correct: 6 },
      missing: { total: 0, correct: 0 },
      story: { total: 0, correct: 0 },
    },
    dragonEggs: [
      { eggId: 'egg_1', dragonName: 'Rồng Đỏ Lửa', dragonIcon: '🐉', progress: 80, hatched: false },
      { eggId: 'egg_2', dragonName: 'Rồng Xanh Băng', dragonIcon: '🦕', progress: 30, hatched: false },
      { eggId: 'egg_3', dragonName: 'Rồng Vàng Thần Kỳ', dragonIcon: '🐲', progress: 0, hatched: false },
    ],
  };
}

export function getDefaultSettings(): ParentSettings {
  return {
    pin: '1234',
    soundEnabled: true,
    voiceEnabled: true,
    dailyGoalMinutes: 15,
    difficultyMode: 'normal',
  };
}

export function loadProgress(): StudentProgress {
  if (typeof window === 'undefined') return getDefaultProgress();
  try {
    const raw = localStorage.getItem(STORAGE_KEY_PROGRESS);
    if (!raw) {
      const def = getDefaultProgress();
      saveProgress(def);
      return def;
    }
    const data = JSON.parse(raw) as StudentProgress;
    return data;
  } catch {
    return getDefaultProgress();
  }
}

export function saveProgress(progress: StudentProgress) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY_PROGRESS, JSON.stringify(progress));
  } catch (e) {
    console.error('Error saving progress to localStorage', e);
  }
}

export function loadSettings(): ParentSettings {
  if (typeof window === 'undefined') return getDefaultSettings();
  try {
    const raw = localStorage.getItem(STORAGE_KEY_SETTINGS);
    if (!raw) {
      const def = getDefaultSettings();
      saveSettings(def);
      return def;
    }
    return JSON.parse(raw);
  } catch {
    return getDefaultSettings();
  }
}

export function saveSettings(settings: ParentSettings) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY_SETTINGS, JSON.stringify(settings));
  } catch (e) {
    console.error('Error saving settings', e);
  }
}

// Record practice outcome in daily log & category analytics
export function recordExerciseResult(
  progress: StudentProgress,
  category: keyof StudentProgress['categoryAccuracy'],
  isCorrect: boolean,
  timeSpentSeconds: number,
  starsEarned: number = 0
): StudentProgress {
  const updated = { ...progress };
  const todayStr = getTodayDateString();

  // 1. Overall totals
  updated.totalQuestionsAnswered += 1;
  if (isCorrect) updated.totalCorrectAnswers += 1;
  updated.totalStars += starsEarned;
  updated.totalTimeSpentSeconds += timeSpentSeconds;

  // 2. Category totals
  if (!updated.categoryAccuracy[category]) {
    updated.categoryAccuracy[category] = { total: 0, correct: 0 };
  }
  updated.categoryAccuracy[category].total += 1;
  if (isCorrect) updated.categoryAccuracy[category].correct += 1;

  // 3. Weekly log update
  let todayLog = updated.weeklyLogs.find(l => l.date === todayStr);
  if (!todayLog) {
    todayLog = {
      date: todayStr,
      dayOfWeek: getVietnameseDayName(),
      timeSpentSeconds: 0,
      questionsAttempted: 0,
      questionsCorrect: 0,
      starsEarned: 0,
    };
    updated.weeklyLogs.push(todayLog);
  }

  todayLog.timeSpentSeconds += timeSpentSeconds;
  todayLog.questionsAttempted += 1;
  if (isCorrect) todayLog.questionsCorrect += 1;
  todayLog.starsEarned += starsEarned;

  // Keep logs to recent 14 days
  if (updated.weeklyLogs.length > 14) {
    updated.weeklyLogs = updated.weeklyLogs.slice(updated.weeklyLogs.length - 14);
  }

  // Check sticker unlocks
  INITIAL_STICKERS.forEach(s => {
    if (updated.totalStars >= s.requiredStars && !updated.unlockedStickers.includes(s.id)) {
      updated.unlockedStickers.push(s.id);
    }
  });

  // Egg hatching magic addition
  if (isCorrect && updated.dragonEggs.length > 0) {
    const unhatched = updated.dragonEggs.find(e => !e.hatched);
    if (unhatched) {
      unhatched.progress = Math.min(100, unhatched.progress + 10);
      if (unhatched.progress >= 100) {
        unhatched.hatched = true;
      }
    }
  }

  saveProgress(updated);
  return updated;
}
