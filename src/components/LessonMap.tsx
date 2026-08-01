import React from 'react';
import { Lesson, StudentProgress } from '../types';
import { INITIAL_LESSONS } from '../utils/storage';
import { Mascot } from './Mascot';
import { soundFX } from '../utils/sound';
import { Play, Lock, Star, Sparkles, CheckCircle2 } from 'lucide-react';

interface LessonMapProps {
  progress: StudentProgress;
  onSelectLesson: (lesson: Lesson) => void;
  onOpenGames: () => void;
}

export const LessonMap: React.FC<LessonMapProps> = ({
  progress,
  onSelectLesson,
  onOpenGames,
}) => {
  const lessons = INITIAL_LESSONS.map(l => {
    const isUnlocked = progress.totalStars >= l.requiredStars || l.id === 1 || progress.completedLessons.includes(l.id);
    return { ...l, unlocked: isUnlocked };
  });

  return (
    <div className="space-y-6 pb-12">
      {/* Banner / Hero Header */}
      <div className="relative overflow-hidden bg-gradient-to-r from-amber-400 via-orange-400 to-rose-400 rounded-3xl p-6 sm:p-8 text-white shadow-xl border-4 border-amber-300">
        <div className="relative z-10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center sm:text-left">
            <span className="inline-block px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-black uppercase tracking-wider">
              Hành Trình Chinh Phục Lớp 1 🚀
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-amber-950 tracking-tight">
              Chào mừng {progress.studentName}! 👋
            </h2>
            <p className="text-sm sm:text-base font-semibold text-amber-900 max-w-lg">
              Hãy chọn bài học để bắt đầu tích lũy sao sáng, ấp trứng rồng thần kỳ và mở khóa nhiều quà tặng đáng yêu!
            </p>

            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 pt-2">
              <button
                id="hero-start-next-btn"
                onClick={() => {
                  const nextLesson = lessons.find(l => !progress.completedLessons.includes(l.id) && l.unlocked) || lessons[0];
                  soundFX.playPop();
                  onSelectLesson(nextLesson);
                }}
                className="flex items-center gap-2 bg-white text-rose-600 hover:bg-rose-50 px-5 py-3 rounded-2xl font-black text-sm shadow-lg hover:scale-105 transition-all"
              >
                <Play className="w-5 h-5 fill-rose-600" />
                <span>Học Tiếp Bài Mới</span>
              </button>

              <button
                id="hero-dragon-game-btn"
                onClick={() => {
                  soundFX.playPop();
                  onOpenGames();
                }}
                className="flex items-center gap-2 bg-amber-950/30 hover:bg-amber-950/40 text-white px-5 py-3 rounded-2xl font-black text-sm shadow border border-white/30 backdrop-blur-sm"
              >
                <span>🐉 Ấp Trứng Rồng</span>
              </button>
            </div>
          </div>

          <div className="flex-shrink-0">
            <Mascot id="bear" message="Bé ơi, hôm nay chúng mình học thật vui nhé!" expression="cheering" size="lg" />
          </div>
        </div>
      </div>

      {/* Lessons Progression Roadmap */}
      <div className="bg-white/80 rounded-3xl p-6 border-4 border-amber-200 shadow-lg">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-xl font-black text-slate-800 flex items-center gap-2">
              <Sparkles className="w-6 h-6 text-amber-500" />
              10 Bài Học Thần Kỳ
            </h3>
            <p className="text-xs text-slate-500 font-medium">Bé hoàn thành bài học để thu thập sao sáng nhé</p>
          </div>

          <div className="text-right">
            <span className="text-xs font-bold text-slate-500">Đã hoàn thành</span>
            <p className="text-lg font-black text-emerald-600">
              {progress.completedLessons.length} / 10 Bài
            </p>
          </div>
        </div>

        {/* Lesson Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {lessons.map((lesson) => {
            const isCompleted = progress.completedLessons.includes(lesson.id);

            return (
              <div
                key={lesson.id}
                id={`lesson-card-${lesson.id}`}
                onClick={() => {
                  if (lesson.unlocked) {
                    soundFX.playPop();
                    onSelectLesson(lesson);
                  } else {
                    soundFX.playWrong();
                    soundFX.speak(`Bé cần có thêm ${lesson.requiredStars - progress.totalStars} ngôi sao để mở bài học này nhé!`);
                  }
                }}
                className={`relative group rounded-3xl p-5 border-4 transition-all duration-300 ${
                  lesson.unlocked
                    ? 'cursor-pointer bg-white hover:shadow-xl hover:-translate-y-1 border-amber-200 hover:border-amber-400'
                    : 'bg-slate-50 border-slate-200 opacity-70 cursor-not-allowed'
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  {/* Left Icon */}
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-3xl shadow-md border-2 ${
                    lesson.unlocked ? lesson.bgGradient : 'bg-slate-200 border-slate-300 text-slate-400'
                  }`}>
                    {lesson.icon}
                  </div>

                  {/* Middle Info */}
                  <div className="flex-1 space-y-1">
                    <div className="flex items-center gap-2">
                      <span className={`text-[11px] font-black px-2.5 py-0.5 rounded-full uppercase ${
                        isCompleted
                          ? 'bg-emerald-100 text-emerald-700 border border-emerald-300'
                          : lesson.unlocked
                          ? 'bg-amber-100 text-amber-800 border border-amber-300'
                          : 'bg-slate-200 text-slate-600'
                      }`}>
                        {lesson.badge}
                      </span>
                      {isCompleted && (
                        <span className="flex items-center gap-1 text-xs font-bold text-emerald-600">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Hoàn thành
                        </span>
                      )}
                    </div>

                    <h4 className="text-base font-black text-slate-800 group-hover:text-amber-600 transition-colors">
                      {lesson.title}
                    </h4>
                    <p className="text-xs font-semibold text-slate-500">
                      {lesson.subtitle}
                    </p>
                  </div>

                  {/* Right Status / Lock */}
                  <div className="flex flex-col items-end justify-between self-stretch">
                    {lesson.unlocked ? (
                      <div className="w-9 h-9 rounded-xl bg-amber-100 text-amber-700 group-hover:bg-amber-500 group-hover:text-white flex items-center justify-center transition-colors shadow">
                        <Play className="w-5 h-5 fill-current" />
                      </div>
                    ) : (
                      <div className="w-9 h-9 rounded-xl bg-slate-200 text-slate-500 flex items-center justify-center">
                        <Lock className="w-5 h-5" />
                      </div>
                    )}

                    {!lesson.unlocked && (
                      <div className="flex items-center gap-1 text-[11px] font-bold text-amber-600 mt-2">
                        <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                        <span>Cần {lesson.requiredStars} ⭐</span>
                      </div>
                    )}
                  </div>
                </div>

                <p className="text-xs text-slate-600 mt-3 line-clamp-2 border-t border-slate-100 pt-2 font-medium">
                  {lesson.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
