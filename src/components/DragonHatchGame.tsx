import React, { useState } from 'react';
import { StudentProgress, Exercise } from '../types';
import { generateExercise } from '../utils/mathGenerator';
import { soundFX } from '../utils/sound';
import { recordExerciseResult } from '../utils/storage';
import confetti from 'canvas-confetti';
import { Sparkles, Flame, Heart, ArrowLeft, Trophy } from 'lucide-react';

interface DragonHatchGameProps {
  progress: StudentProgress;
  onUpdateProgress: (updated: StudentProgress) => void;
  onBack: () => void;
}

export const DragonHatchGame: React.FC<DragonHatchGameProps> = ({
  progress,
  onUpdateProgress,
  onBack,
}) => {
  const [selectedEggIndex, setSelectedEggIndex] = useState(0);
  const [currentQuiz, setCurrentQuiz] = useState<Exercise>(() => generateExercise('number_addition', 10));
  const [selectedOption, setSelectedOption] = useState<number | string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  const egg = progress.dragonEggs[selectedEggIndex] || progress.dragonEggs[0];

  const handleAnswer = (opt: number | string) => {
    setSelectedOption(opt);
    soundFX.playPop();

    const isCorrect = String(opt) === String(currentQuiz.correctAnswer);

    if (isCorrect) {
      soundFX.playCorrect();
      confetti({ particleCount: 40, spread: 50, origin: { y: 0.6 } });

      setFeedback('🔥 Giỏi quá! Trứng Rồng đã được tiếp thêm 10% nhiệt năng!');

      // Add progress to egg
      const updated = { ...progress };
      const currentEgg = updated.dragonEggs[selectedEggIndex];
      if (currentEgg) {
        currentEgg.progress = Math.min(100, currentEgg.progress + 15);
        if (currentEgg.progress >= 100 && !currentEgg.hatched) {
          currentEgg.hatched = true;
          soundFX.playStarFanfare();
          confetti({ particleCount: 120, spread: 90 });
        }
      }

      const nextProgress = recordExerciseResult(updated, 'addition', true, 5, 3);
      onUpdateProgress(nextProgress);

      setTimeout(() => {
        setSelectedOption(null);
        setFeedback(null);
        setCurrentQuiz(generateExercise(Math.random() > 0.5 ? 'number_addition' : 'number_subtraction', 10));
      }, 1500);
    } else {
      soundFX.playWrong();
      setFeedback('😅 Chưa chính xác rồi, thử lại nhé bé!');
      setTimeout(() => {
        setSelectedOption(null);
        setFeedback(null);
      }, 1200);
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
          <span className="text-xl">🐉</span>
          <h2 className="text-lg font-black text-amber-900">Trò Chơi: Ấp Trứng Rồng</h2>
        </div>

        <div className="flex items-center gap-1 bg-amber-100 text-amber-900 font-black px-3 py-1.5 rounded-xl text-xs">
          <Sparkles className="w-4 h-4 text-amber-500" />
          <span>{progress.totalStars} ⭐</span>
        </div>
      </div>

      {/* Egg Incubator Hatchery */}
      <div className="bg-gradient-to-b from-amber-50 via-orange-50 to-rose-50 rounded-3xl p-6 border-4 border-amber-300 shadow-xl text-center space-y-6">
        <div className="flex justify-center gap-3">
          {progress.dragonEggs.map((item, idx) => (
            <button
              key={item.eggId}
              onClick={() => { setSelectedEggIndex(idx); soundFX.playPop(); }}
              className={`px-4 py-2 rounded-2xl font-black text-xs transition-all border-2 flex items-center gap-2 ${
                selectedEggIndex === idx
                  ? 'bg-amber-500 text-white border-amber-600 scale-105 shadow-md'
                  : 'bg-white text-slate-700 border-amber-200 hover:bg-amber-100'
              }`}
            >
              <span>{item.dragonIcon}</span>
              <span>{item.dragonName}</span>
            </button>
          ))}
        </div>

        {/* Selected Dragon Egg View */}
        <div className="bg-white/80 p-6 rounded-3xl border-2 border-amber-200 max-w-md mx-auto shadow-inner space-y-4">
          <div className="relative inline-block my-2">
            <div className={`text-8xl transition-all duration-300 ${
              egg.hatched ? 'scale-110 animate-bounce' : 'hover:scale-105 animate-pulse'
            }`}>
              {egg.hatched ? egg.dragonIcon : '🥚'}
            </div>

            {egg.hatched && (
              <span className="absolute -top-3 -right-3 bg-amber-400 text-amber-950 font-black text-xs px-2.5 py-1 rounded-full shadow border border-white">
                Đã Ấp Nở! 🌟
              </span>
            )}
          </div>

          <div>
            <h3 className="text-xl font-black text-slate-800">{egg.dragonName}</h3>
            <p className="text-xs font-bold text-slate-500 mt-0.5">
              {egg.hatched
                ? 'Chúc mừng bé đã nở ra chú Rồng Thần Kỳ đáng yêu này!'
                : 'Giải phép tính để tạo nhiệt năng ấm áp giúp trứng nở nhé!'}
            </p>
          </div>

          {/* Progress Bar for Egg Hatching */}
          <div className="space-y-1">
            <div className="flex justify-between text-xs font-black text-amber-800">
              <span className="flex items-center gap-1"><Flame className="w-3.5 h-3.5 text-rose-500 fill-rose-500" /> Nhiệt năng ấp trứng</span>
              <span>{egg.progress}%</span>
            </div>
            <div className="w-full h-4 bg-slate-100 rounded-full border border-amber-300 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-amber-400 via-orange-500 to-rose-500 rounded-full transition-all duration-500"
                style={{ width: `${egg.progress}%` }}
              />
            </div>
          </div>
        </div>

        {/* Math Challenge to power egg */}
        <div className="bg-white p-6 rounded-3xl border-3 border-amber-300 shadow-md max-w-lg mx-auto space-y-4">
          <span className="inline-block px-3 py-1 bg-amber-100 text-amber-800 text-xs font-black rounded-full">
            🔥 Phép Tính Tạo Nhiệt Năng
          </span>

          <div className="text-2xl sm:text-4xl font-black text-slate-800 py-3 bg-amber-50 rounded-2xl border-2 border-amber-200">
            {currentQuiz.num1} {currentQuiz.operator} {currentQuiz.num2} = ?
          </div>

          {feedback && (
            <p className="text-sm font-black text-amber-700 animate-in fade-in">
              {feedback}
            </p>
          )}

          {/* Options */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {currentQuiz.options.map((opt, i) => (
              <button
                key={i}
                onClick={() => handleAnswer(opt)}
                disabled={selectedOption !== null}
                className={`py-3 rounded-2xl font-black text-2xl border-3 transition-all shadow ${
                  selectedOption === opt
                    ? String(opt) === String(currentQuiz.correctAnswer)
                      ? 'bg-emerald-500 text-white border-emerald-600'
                      : 'bg-rose-500 text-white border-rose-600'
                    : 'bg-white hover:bg-amber-100 text-slate-800 border-amber-200'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
