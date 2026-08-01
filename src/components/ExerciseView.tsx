import React, { useState, useEffect } from 'react';
import { Lesson, Exercise, StudentProgress, MascotId } from '../types';
import { generateExerciseBatch } from '../utils/mathGenerator';
import { VisualObjects } from './VisualObjects';
import { Mascot } from './Mascot';
import { soundFX } from '../utils/sound';
import { recordExerciseResult } from '../utils/storage';
import confetti from 'canvas-confetti';
import { Volume2, HelpCircle, ArrowLeft, CheckCircle2, Sparkles, RefreshCw, Trophy, Target, Award, Play } from 'lucide-react';

interface ExerciseViewProps {
  lesson: Lesson;
  progress: StudentProgress;
  onUpdateProgress: (updated: StudentProgress) => void;
  onBack: () => void;
}

export const ExerciseView: React.FC<ExerciseViewProps> = ({
  lesson,
  progress,
  onUpdateProgress,
  onBack,
}) => {
  const [exerciseCountMode, setExerciseCountMode] = useState<number>(50); // Default 50 exercises
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | string | null>(null);
  const [isAnswerChecked, setIsAnswerChecked] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [lessonCompleted, setLessonCompleted] = useState(false);
  const [startTime, setStartTime] = useState<number>(Date.now());
  const [mascotId, setMascotId] = useState<MascotId>('bear');

  // Stats for the current session
  const [correctAnswersCount, setCorrectAnswersCount] = useState<number>(0);
  const [sessionStarsEarned, setSessionStarsEarned] = useState<number>(0);
  const [showMilestoneModal, setShowMilestoneModal] = useState<boolean>(false);
  const [currentMilestone, setCurrentMilestone] = useState<number>(0);

  // Load exercises on mount or mode change
  useEffect(() => {
    const batch = generateExerciseBatch(lesson.topic, exerciseCountMode);
    setExercises(batch);
    setCurrentIndex(0);
    setSelectedAnswer(null);
    setIsAnswerChecked(false);
    setLessonCompleted(false);
    setCorrectAnswersCount(0);
    setSessionStarsEarned(0);
    setShowMilestoneModal(false);
    setStartTime(Date.now());

    // Rotate mascot per lesson
    const mascots: MascotId[] = ['bear', 'bunny', 'dragon', 'cat'];
    setMascotId(mascots[(lesson.id - 1) % mascots.length]);
  }, [lesson, exerciseCountMode]);

  const currentEx = exercises[currentIndex];

  // Speak question automatically when question appears
  useEffect(() => {
    if (currentEx && !isAnswerChecked && !lessonCompleted && !showMilestoneModal) {
      soundFX.speak(currentEx.speakText || currentEx.questionText);
    }
  }, [currentIndex, currentEx, isAnswerChecked, lessonCompleted, showMilestoneModal]);

  if (!currentEx && !lessonCompleted) {
    return (
      <div className="flex flex-col items-center justify-center p-12 text-center">
        <div className="w-12 h-12 border-4 border-amber-400 border-t-transparent rounded-full animate-spin mb-4" />
        <p className="font-bold text-amber-800">Đang khởi tạo bộ 50 bài tập luyện sinh động cho bé...</p>
      </div>
    );
  }

  const handleSelectOption = (opt: number | string) => {
    if (isAnswerChecked) return;
    soundFX.playPop();
    setSelectedAnswer(opt);
  };

  const handleCheckAnswer = () => {
    if (selectedAnswer === null || !currentEx) return;

    const timeSpent = Math.max(2, Math.floor((Date.now() - startTime) / 1000));
    const correct = String(selectedAnswer).trim() === String(currentEx.correctAnswer).trim();

    setIsAnswerChecked(true);
    setIsCorrect(correct);

    // Map topic to progress category
    let catKey: keyof StudentProgress['categoryAccuracy'] = 'addition';
    if (currentEx.type === 'count_objects') catKey = 'count';
    else if (currentEx.type === 'compare_numbers') catKey = 'compare';
    else if (currentEx.type === 'visual_subtraction' || currentEx.type === 'number_subtraction') catKey = 'subtraction';
    else if (currentEx.type === 'fill_missing') catKey = 'missing';
    else if (currentEx.type === 'story_math') catKey = 'story';

    if (correct) {
      soundFX.playCorrect();
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.7 },
      });

      setCorrectAnswersCount(prev => prev + 1);
      setSessionStarsEarned(prev => prev + 2);

      const updated = recordExerciseResult(progress, catKey, true, timeSpent, 2);
      onUpdateProgress(updated);
    } else {
      soundFX.playWrong();
      const updated = recordExerciseResult(progress, catKey, false, timeSpent, 0);
      onUpdateProgress(updated);
    }
  };

  const handleNextExercise = () => {
    const nextIdx = currentIndex + 1;

    // Check if we hit a 10-question milestone (e.g. at 10, 20, 30, 40) before reaching the end
    if (nextIdx > 0 && nextIdx % 10 === 0 && nextIdx < exercises.length) {
      setCurrentMilestone(nextIdx);
      setShowMilestoneModal(true);
      soundFX.playStarFanfare();
      confetti({
        particleCount: 80,
        spread: 80,
        origin: { y: 0.6 },
      });
      return;
    }

    if (nextIdx < exercises.length) {
      setCurrentIndex(nextIdx);
      setSelectedAnswer(null);
      setIsAnswerChecked(false);
      setShowHint(false);
      setStartTime(Date.now());
    } else {
      // Completed all exercises in batch!
      setLessonCompleted(true);
      soundFX.playStarFanfare();
      confetti({
        particleCount: 150,
        spread: 100,
        origin: { y: 0.5 },
      });

      // Mark lesson completed in progress
      if (!progress.completedLessons.includes(lesson.id)) {
        const updated = {
          ...progress,
          completedLessons: [...progress.completedLessons, lesson.id],
        };
        onUpdateProgress(updated);
      }
    }
  };

  const handleContinueFromMilestone = () => {
    setShowMilestoneModal(false);
    setCurrentIndex(prev => prev + 1);
    setSelectedAnswer(null);
    setIsAnswerChecked(false);
    setShowHint(false);
    setStartTime(Date.now());
  };

  // Lesson Summary Screen when finished
  if (lessonCompleted) {
    const accuracy = Math.round((correctAnswersCount / exercises.length) * 100);

    return (
      <div className="max-w-2xl mx-auto bg-white rounded-3xl p-6 sm:p-8 border-4 border-amber-300 shadow-2xl text-center space-y-6 my-6 animate-in zoom-in-95">
        <div className="w-24 h-24 bg-gradient-to-tr from-amber-400 via-orange-400 to-yellow-400 rounded-3xl flex items-center justify-center text-5xl mx-auto shadow-xl animate-bounce border-2 border-white">
          🏆
        </div>

        <div>
          <span className="inline-block px-3.5 py-1 bg-amber-100 text-amber-800 rounded-full text-xs font-black uppercase mb-2 border border-amber-300">
            Đại Thử Thách Hoàn Thành! 🚀
          </span>
          <h3 className="text-2xl sm:text-3xl font-black text-slate-800">
            Xuất Sắc Hoàn Thành Bộ {exercises.length} Bài Tập {lesson.title}!
          </h3>
          <p className="text-xs sm:text-sm font-semibold text-slate-500 mt-1 max-w-md mx-auto">
            Bé đã kiên trì thực hành và thu thập thêm rất nhiều sao sáng và năng lượng ấp trứng rồng!
          </p>
        </div>

        <div className="flex justify-center my-4">
          <Mascot id={mascotId} message={`Siêu quá bé ơi! Bé làm đúng ${correctAnswersCount}/${exercises.length} câu, đạt ${accuracy}%!`} expression="proud" size="lg" />
        </div>

        {/* Detailed Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-amber-50/80 p-4 rounded-2xl border-2 border-amber-200">
          <div className="p-2">
            <p className="text-[11px] font-bold text-amber-800">Tổng bài tập</p>
            <p className="text-xl font-black text-slate-800">{exercises.length} câu</p>
          </div>
          <div className="p-2 border-l border-amber-200">
            <p className="text-[11px] font-bold text-amber-800">Số câu đúng</p>
            <p className="text-xl font-black text-emerald-600">{correctAnswersCount} / {exercises.length}</p>
          </div>
          <div className="p-2 border-l border-amber-200">
            <p className="text-[11px] font-bold text-amber-800">Tỷ lệ đúng</p>
            <p className="text-xl font-black text-blue-600">{accuracy}%</p>
          </div>
          <div className="p-2 border-l border-amber-200">
            <p className="text-[11px] font-bold text-amber-800">Sao tích lũy</p>
            <p className="text-xl font-black text-amber-500 flex items-center justify-center gap-1">
              +{sessionStarsEarned} ⭐
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <button
            id="exercise-repeat-btn"
            onClick={() => {
              const batch = generateExerciseBatch(lesson.topic, exerciseCountMode);
              setExercises(batch);
              setCurrentIndex(0);
              setSelectedAnswer(null);
              setIsAnswerChecked(false);
              setLessonCompleted(false);
              setCorrectAnswersCount(0);
              setSessionStarsEarned(0);
            }}
            className="flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-2xl font-black bg-amber-100 text-amber-800 hover:bg-amber-200 border-2 border-amber-300"
          >
            <RefreshCw className="w-4 h-4" /> Luyện Bộ 50 Câu Khác
          </button>

          <button
            id="exercise-finish-btn"
            onClick={onBack}
            className="flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-2xl font-black bg-gradient-to-r from-emerald-500 to-teal-500 text-white hover:from-emerald-600 hover:to-teal-600 shadow-lg"
          >
            <CheckCircle2 className="w-4 h-4" /> Trở Về Danh Sách
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-1.5 sm:space-y-6 pb-2 sm:pb-12">
      {/* Exercise Volume Selector Bar (Desktop / Tablet) */}
      <div className="hidden sm:flex bg-gradient-to-r from-amber-400 via-orange-400 to-rose-400 p-3.5 rounded-2xl text-white shadow-md items-center justify-between gap-3 border-2 border-amber-300">
        <div className="flex items-center gap-2 text-xs font-black">
          <Target className="w-4 h-4" />
          <span>SỐ CÂU LUYỆN TẬP:</span>
        </div>

        <div className="flex items-center gap-2">
          {[10, 20, 50].map((count) => (
            <button
              key={count}
              id={`mode-btn-${count}`}
              onClick={() => {
                soundFX.playPop();
                setExerciseCountMode(count);
              }}
              className={`px-3.5 py-1.5 rounded-xl font-extrabold text-xs transition-all border ${
                exerciseCountMode === count
                  ? 'bg-white text-rose-600 border-white shadow scale-105'
                  : 'bg-black/20 text-white hover:bg-black/30 border-white/20'
              }`}
            >
              {count === 50 ? '🏆 50 Câu (Bộ Đầy Đủ)' : `${count} Câu`}
            </button>
          ))}
        </div>
      </div>

      {/* Top Header Controls (Mobile Compact & Desktop) */}
      <div className="flex items-center justify-between bg-white p-1.5 sm:p-4 rounded-xl sm:rounded-2xl border-2 sm:border-3 border-amber-200 shadow-sm sm:shadow-md">
        <button
          id="exercise-back-btn"
          onClick={onBack}
          className="flex items-center gap-1 sm:gap-2 text-xs font-bold text-slate-600 hover:text-amber-600 bg-slate-100 hover:bg-amber-100 px-2 sm:px-3 py-1 sm:py-2 rounded-lg sm:rounded-xl transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          <span className="text-[10px] sm:text-xs">Quay Lại</span>
        </button>

        {/* Progress & Quick Volume Toggle on Mobile */}
        <div className="flex flex-col items-center gap-0.5 sm:gap-1">
          <div className="flex items-center gap-1 sm:gap-2">
            <span className="text-[10px] sm:text-xs font-black text-amber-800">
              Câu {currentIndex + 1}/{exercises.length}
            </span>
            <span className="text-[9px] sm:text-[11px] font-extrabold text-emerald-600 bg-emerald-50 px-1 py-0.2 sm:px-1.5 sm:py-0.5 rounded border border-emerald-200">
              Đúng: {correctAnswersCount}
            </span>

            {/* Mobile Mode Switcher pills */}
            <div className="flex sm:hidden items-center gap-0.5 ml-0.5 bg-amber-100 p-0.5 rounded-md">
              {[10, 20, 50].map((cnt) => (
                <button
                  key={cnt}
                  onClick={() => setExerciseCountMode(cnt)}
                  className={`px-1 py-0.2 text-[9px] font-extrabold rounded ${
                    exerciseCountMode === cnt ? 'bg-amber-500 text-white shadow' : 'text-amber-800'
                  }`}
                >
                  {cnt}
                </button>
              ))}
            </div>
          </div>

          <div className="w-24 sm:w-56 h-2 sm:h-3.5 bg-slate-100 rounded-full overflow-hidden border border-slate-200 relative">
            <div
              className="h-full bg-gradient-to-r from-amber-400 via-orange-500 to-rose-500 transition-all duration-300 rounded-full"
              style={{ width: `${((currentIndex + 1) / exercises.length) * 100}%` }}
            />
          </div>
        </div>

        {/* Speak Question Button */}
        <button
          id="exercise-speak-btn"
          onClick={() => soundFX.speak(currentEx.speakText || currentEx.questionText)}
          className="flex items-center gap-1 text-[10px] sm:text-xs font-bold bg-amber-100 hover:bg-amber-200 text-amber-800 px-2 sm:px-3 py-1 sm:py-2 rounded-lg sm:rounded-xl border border-amber-300"
          title="Đọc lại câu hỏi"
        >
          <Volume2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-600" />
          <span className="hidden sm:inline">Đọc Lại</span>
        </button>
      </div>

      {/* Question Card */}
      <div className="bg-white rounded-xl sm:rounded-3xl p-2 sm:p-8 border-2 sm:border-4 border-amber-300 shadow-lg space-y-1.5 sm:space-y-6">
        {/* Mascot Message & Question Banner */}
        <div className="flex items-center gap-2 sm:gap-4">
          <div className="hidden sm:block">
            <Mascot
              id={mascotId}
              expression={isAnswerChecked ? (isCorrect ? 'proud' : 'thinking') : 'happy'}
              size="md"
            />
          </div>
          <div className="flex-1 bg-amber-50 p-2 sm:p-4 rounded-lg sm:rounded-2xl border border-amber-200">
            <p className="text-xs sm:text-xl font-black text-slate-800 leading-tight sm:leading-snug">
              {currentEx.questionText}
            </p>
          </div>
        </div>

        {/* Visual Object Helper (for count, addition, subtraction, compare) */}
        {(currentEx.type === 'count_objects' ||
          currentEx.type === 'visual_addition' ||
          currentEx.type === 'visual_subtraction' ||
          currentEx.type === 'compare_numbers') && (
          <div className="space-y-1 sm:space-y-4">
            {currentEx.type === 'count_objects' && (
              <VisualObjects
                type={currentEx.objectType}
                count={currentEx.num1}
                title="Đếm hình"
              />
            )}

            {currentEx.type === 'visual_addition' && (
              <div className="flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-4 bg-amber-50/50 p-1.5 sm:p-4 rounded-xl sm:rounded-3xl border border-amber-200">
                <VisualObjects type={currentEx.objectType} count={currentEx.num1} title={`Nhóm 1: ${currentEx.num1}`} />
                <span className="text-lg sm:text-3xl font-black text-amber-600">+</span>
                <VisualObjects type={currentEx.objectType} count={currentEx.num2} title={`Nhóm 2: ${currentEx.num2}`} />
              </div>
            )}

            {currentEx.type === 'visual_subtraction' && (
              <VisualObjects
                type={currentEx.objectType}
                count={currentEx.num1}
                crossedOutCount={currentEx.crossedOutCount}
                title={`Bớt đi ${currentEx.crossedOutCount} ${currentEx.objectType}`}
              />
            )}

            {currentEx.type === 'compare_numbers' && (
              <div className="flex items-center justify-center gap-1.5 sm:gap-6 bg-amber-50/50 p-1.5 sm:p-6 rounded-xl sm:rounded-3xl border border-amber-200">
                <div className="text-center">
                  <p className="text-xl sm:text-3xl font-black text-blue-600 mb-0.5 sm:mb-2">{currentEx.num1}</p>
                  <VisualObjects type={currentEx.objectType} count={currentEx.num1} interactiveCount={false} />
                </div>

                <div className="w-10 h-10 sm:w-16 sm:h-16 bg-white border-2 sm:border-4 border-amber-400 rounded-lg sm:rounded-2xl flex items-center justify-center text-lg sm:text-3xl font-black text-amber-600 shadow flex-shrink-0">
                  {selectedAnswer || '?'}
                </div>

                <div className="text-center">
                  <p className="text-xl sm:text-3xl font-black text-rose-600 mb-0.5 sm:mb-2">{currentEx.num2}</p>
                  <VisualObjects type={currentEx.objectType} count={currentEx.num2} interactiveCount={false} />
                </div>
              </div>
            )}
          </div>
        )}

        {/* Large Equation Display (for pure number operations, fill missing, double op) */}
        {(currentEx.type === 'number_addition' ||
          currentEx.type === 'number_subtraction' ||
          currentEx.type === 'fill_missing' ||
          currentEx.type === 'double_op' ||
          currentEx.type === 'story_math') && (
          <div className="py-1.5 sm:py-6 px-1.5 sm:px-4 bg-gradient-to-r from-amber-50 via-orange-50 to-yellow-50 rounded-xl sm:rounded-3xl border sm:border-3 border-amber-200 flex items-center justify-center gap-1.5 sm:gap-3 text-xl sm:text-5xl font-black text-slate-800 shadow-inner">
            <span>{currentEx.num1}</span>
            <span className="text-amber-500">{currentEx.operator}</span>

            {currentEx.type === 'fill_missing' ? (
              <span className="min-w-[40px] sm:min-w-[60px] h-10 sm:h-16 bg-white border-2 sm:border-4 border-dashed border-amber-400 rounded-lg sm:rounded-2xl flex items-center justify-center text-amber-600 shadow-md">
                {selectedAnswer ?? '?'}
              </span>
            ) : (
              <span>{currentEx.num2}</span>
            )}

            {currentEx.secondOperator && (
              <>
                <span className="text-amber-500">{currentEx.secondOperator}</span>
                <span>{currentEx.num3}</span>
              </>
            )}

            <span className="text-amber-500 font-bold">=</span>

            {currentEx.type !== 'fill_missing' && (
              <span className="min-w-[40px] sm:min-w-[60px] h-10 sm:h-16 bg-white border-2 sm:border-4 border-amber-400 rounded-lg sm:rounded-2xl flex items-center justify-center text-amber-600 shadow-md">
                {selectedAnswer ?? '?'}
              </span>
            )}
          </div>
        )}

        {/* Hint Box toggle */}
        {currentEx.hintText && (
          <div>
            <button
              onClick={() => setShowHint(!showHint)}
              className="flex items-center gap-1 text-[10px] sm:text-xs font-extrabold text-amber-700 hover:text-amber-900 bg-amber-100/80 px-2 py-0.5 sm:px-3 sm:py-1.5 rounded sm:rounded-xl border border-amber-200"
            >
              <HelpCircle className="w-3 h-3 sm:w-4 sm:h-4" />
              <span>{showHint ? 'Ẩn gợi ý' : 'Gợi ý nhỏ'}</span>
            </button>
            {showHint && (
              <p className="text-[10px] sm:text-xs font-semibold text-amber-800 bg-amber-50 p-1.5 sm:p-3 rounded-lg border border-amber-200 mt-1 sm:mt-2 animate-in fade-in">
                💡 {currentEx.hintText}
              </p>
            )}
          </div>
        )}

        {/* Multiple Choice Options */}
        <div className="space-y-1 sm:space-y-3 pt-0.5">
          <div className="grid grid-cols-4 gap-1 sm:gap-3">
            {currentEx.options.map((opt, idx) => {
              const isSelected = selectedAnswer === opt;
              let btnStyle = 'bg-white text-slate-800 border-amber-200 hover:border-amber-400 hover:bg-amber-50';

              if (isSelected) {
                btnStyle = 'bg-amber-500 text-white border-amber-600 scale-105 shadow-lg';
              }

              if (isAnswerChecked) {
                if (String(opt) === String(currentEx.correctAnswer)) {
                  btnStyle = 'bg-emerald-500 text-white border-emerald-600 scale-105 shadow-lg animate-pulse';
                } else if (isSelected && !isCorrect) {
                  btnStyle = 'bg-rose-500 text-white border-rose-600 opacity-80';
                }
              }

              return (
                <button
                  key={idx}
                  id={`option-btn-${idx}`}
                  onClick={() => handleSelectOption(opt)}
                  disabled={isAnswerChecked}
                  className={`py-1.5 sm:py-4 px-1 min-h-[42px] sm:min-h-[64px] rounded-lg sm:rounded-2xl font-black text-lg sm:text-3xl border-2 sm:border-4 transition-all duration-200 flex items-center justify-center shadow active:scale-95 touch-manipulation ${btnStyle}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
        </div>

        {/* Action Button (Kiểm tra / Câu tiếp theo) */}
        <div className="pt-0.5">
          {!isAnswerChecked ? (
            <button
              id="exercise-check-answer-btn"
              onClick={handleCheckAnswer}
              disabled={selectedAnswer === null}
              className={`w-full py-2 sm:py-4 rounded-lg sm:rounded-2xl font-black text-sm sm:text-lg transition-all shadow flex items-center justify-center gap-1.5 ${
                selectedAnswer !== null
                  ? 'bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 text-white hover:scale-[1.02] cursor-pointer'
                  : 'bg-slate-200 text-slate-400 cursor-not-allowed'
              }`}
            >
              <span>Kiểm Tra Đáp Án</span>
            </button>
          ) : (
            <div className="space-y-1.5 sm:space-y-3 animate-in zoom-in-95">
              <div className={`p-2 sm:p-4 rounded-lg sm:rounded-2xl border text-center ${
                isCorrect ? 'bg-emerald-50 border-emerald-300 text-emerald-800' : 'bg-rose-50 border-rose-300 text-rose-800'
              }`}>
                <p className="text-xs sm:text-lg font-black flex items-center justify-center gap-1 sm:gap-2">
                  {isCorrect ? '🎉 Tuyệt vời! Bé làm đúng rồi!' : '😅 Sai một xíu rồi, cố lên bé nhé!'}
                </p>
                {!isCorrect && (
                  <p className="text-[10px] sm:text-xs font-semibold mt-0.5 sm:mt-1">
                    Đáp án đúng phải là: <strong className="text-emerald-700 text-xs sm:text-sm font-black">{currentEx.correctAnswer}</strong>
                  </p>
                )}
              </div>

              <button
                id="exercise-next-btn"
                onClick={handleNextExercise}
                className="w-full py-2.5 sm:py-4 rounded-lg sm:rounded-2xl font-black text-sm sm:text-lg bg-gradient-to-r from-emerald-500 to-teal-500 text-white hover:from-emerald-600 hover:to-teal-600 shadow flex items-center justify-center gap-1.5"
              >
                <span>Câu Tiếp Theo ➔</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* 10-Question Milestone Reward Modal */}
      {showMilestoneModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full border-4 border-amber-300 shadow-2xl text-center space-y-5 animate-in zoom-in-95">
            <div className="w-20 h-20 bg-gradient-to-tr from-amber-400 to-yellow-400 rounded-2xl flex items-center justify-center text-4xl mx-auto shadow-xl animate-bounce">
              🌟
            </div>

            <div>
              <span className="inline-block px-3 py-1 bg-amber-100 text-amber-800 rounded-full text-xs font-black uppercase mb-1">
                Cột Mốc Xuất Sắc!
              </span>
              <h3 className="text-2xl font-black text-slate-800">
                Bé Đã Hoàn Thành {currentMilestone}/{exercises.length} Câu!
              </h3>
              <p className="text-xs font-semibold text-slate-500 mt-1">
                Thưởng cho sự kiên trì của bé: +10% Ấp Trứng Rồng & +5 Sao Sáng!
              </p>
            </div>

            <div className="flex justify-center">
              <Mascot id={mascotId} message="Bé cố lên nhé! Chỉ còn một đoạn ngắn nữa là hoàn thành tất cả rồi!" expression="cheering" size="md" />
            </div>

            <button
              id="milestone-continue-btn"
              onClick={handleContinueFromMilestone}
              className="w-full py-4 rounded-2xl font-black bg-gradient-to-r from-amber-500 to-orange-500 text-white hover:from-amber-600 hover:to-orange-600 shadow-lg text-base flex items-center justify-center gap-2"
            >
              <Play className="w-5 h-5 fill-current" />
              <span>Tiếp Tục Chinh Phục ➔</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

