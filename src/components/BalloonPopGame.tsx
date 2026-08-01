import React, { useState, useEffect } from 'react';
import { StudentProgress } from '../types';
import { soundFX } from '../utils/sound';
import { recordExerciseResult } from '../utils/storage';
import confetti from 'canvas-confetti';
import { ArrowLeft, Sparkles, Trophy, Zap } from 'lucide-react';

interface BalloonPopGameProps {
  progress: StudentProgress;
  onUpdateProgress: (updated: StudentProgress) => void;
  onBack: () => void;
}

interface Balloon {
  id: string;
  number: number;
  color: string;
  popped: boolean;
  x: number; // percentage horizontal position
}

const BALLOON_COLORS = [
  'bg-red-400 border-red-500 text-white',
  'bg-blue-400 border-blue-500 text-white',
  'bg-emerald-400 border-emerald-500 text-white',
  'bg-purple-400 border-purple-500 text-white',
  'bg-amber-400 border-amber-500 text-white',
  'bg-pink-400 border-pink-500 text-white',
];

export const BalloonPopGame: React.FC<BalloonPopGameProps> = ({
  progress,
  onUpdateProgress,
  onBack,
}) => {
  const [targetSum, setTargetSum] = useState(10);
  const [currentSum, setCurrentSum] = useState(0);
  const [balloons, setBalloons] = useState<Balloon[]>([]);
  const [score, setScore] = useState(0);

  const startNewRound = (target = 10) => {
    setTargetSum(target);
    setCurrentSum(0);

    // Create 6 balloons where 2 or 3 sum up to target
    const num1 = Math.floor(Math.random() * (target - 1)) + 1;
    const num2 = target - num1;

    const nums = [
      num1,
      num2,
      Math.floor(Math.random() * 9) + 1,
      Math.floor(Math.random() * 9) + 1,
      Math.floor(Math.random() * 9) + 1,
      Math.floor(Math.random() * 9) + 1,
    ].sort(() => Math.random() - 0.5);

    const created: Balloon[] = nums.map((val, idx) => ({
      id: `b_${idx}_${Math.random()}`,
      number: val,
      color: BALLOON_COLORS[idx % BALLOON_COLORS.length],
      popped: false,
      x: 10 + idx * 15,
    }));

    setBalloons(created);
  };

  useEffect(() => {
    startNewRound(Math.floor(Math.random() * 6) + 5); // Target 5 to 10
  }, []);

  const handlePopBalloon = (b: Balloon) => {
    if (b.popped) return;
    soundFX.playPop();

    const newSum = currentSum + b.number;
    setBalloons(prev => prev.map(item => item.id === b.id ? { ...item, popped: true } : item));

    if (newSum === targetSum) {
      soundFX.playCorrect();
      confetti({ particleCount: 50, spread: 60 });
      setScore(prev => prev + 1);

      const updated = recordExerciseResult(progress, 'addition', true, 5, 2);
      onUpdateProgress(updated);

      setTimeout(() => {
        startNewRound(Math.floor(Math.random() * 6) + 5);
      }, 1200);
    } else if (newSum > targetSum) {
      soundFX.playWrong();
      soundFX.speak('Vượt quá số cần tìm rồi, thử lại nhé bé!');
      setTimeout(() => {
        startNewRound(targetSum);
      }, 1000);
    } else {
      setCurrentSum(newSum);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-12">
      {/* Top Header */}
      <div className="flex items-center justify-between bg-white p-4 rounded-2xl border-3 border-amber-200 shadow-md">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-xs font-bold text-slate-600 hover:text-amber-600 bg-slate-100 hover:bg-amber-100 px-3 py-2 rounded-xl transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Quay Lại
        </button>

        <div className="flex items-center gap-2">
          <span className="text-xl">🎈</span>
          <h2 className="text-lg font-black text-amber-900">Đập Bóng Thần Kỳ</h2>
        </div>

        <div className="flex items-center gap-1 bg-purple-100 text-purple-900 font-black px-3 py-1.5 rounded-xl text-xs border border-purple-300">
          <Trophy className="w-4 h-4 text-purple-600" />
          <span>Điểm: {score}</span>
        </div>
      </div>

      {/* Balloon Field */}
      <div className="bg-gradient-to-b from-sky-200 via-sky-100 to-amber-50 rounded-3xl p-6 border-4 border-sky-300 shadow-xl min-h-[420px] flex flex-col justify-between relative overflow-hidden">
        {/* Cloud Decorations */}
        <div className="absolute top-4 left-6 text-4xl opacity-70 select-none">☁️</div>
        <div className="absolute top-8 right-12 text-5xl opacity-70 select-none">☁️</div>

        {/* Target Sum Banner */}
        <div className="bg-white/90 backdrop-blur-md p-4 rounded-2xl border-3 border-sky-400 max-w-md mx-auto text-center shadow-lg z-10">
          <p className="text-xs font-black uppercase text-sky-800">Mục tiêu của bé</p>
          <p className="text-2xl font-black text-slate-800 mt-0.5">
            Đập các bong bóng để có tổng bằng <strong className="text-rose-600 text-3xl">{targetSum}</strong>
          </p>
          <p className="text-xs font-bold text-slate-600 mt-1">
            Tổng hiện tại: <span className="text-emerald-600 font-black text-base">{currentSum}</span>
          </p>
        </div>

        {/* Balloons Container */}
        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 my-8 z-10">
          {balloons.map((b) => (
            <button
              key={b.id}
              onClick={() => handlePopBalloon(b)}
              disabled={b.popped}
              className={`relative flex flex-col items-center justify-center w-20 h-24 sm:w-24 sm:h-28 rounded-full border-4 shadow-xl transition-all duration-300 ${
                b.popped
                  ? 'scale-0 opacity-0 pointer-events-none'
                  : `${b.color} hover:scale-110 active:scale-95 animate-bounce`
              }`}
            >
              <span className="text-3xl font-black select-none">{b.number}</span>
              {/* Balloon String */}
              <div className="absolute -bottom-6 w-0.5 h-6 bg-slate-400" />
            </button>
          ))}
        </div>

        {/* Reset / Skip Button */}
        <div className="text-center z-10">
          <button
            onClick={() => startNewRound(Math.floor(Math.random() * 6) + 5)}
            className="px-4 py-2 bg-white/80 hover:bg-white text-slate-700 text-xs font-bold rounded-xl shadow border border-slate-300"
          >
            🔄 Tráo Bong Bóng Mới
          </button>
        </div>
      </div>
    </div>
  );
};
