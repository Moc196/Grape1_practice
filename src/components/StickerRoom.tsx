import React from 'react';
import { StudentProgress } from '../types';
import { INITIAL_STICKERS } from '../utils/storage';
import { soundFX } from '../utils/sound';
import { Award, Lock, Star, Sparkles, CheckCircle2 } from 'lucide-react';

interface StickerRoomProps {
  progress: StudentProgress;
}

export const StickerRoom: React.FC<StickerRoomProps> = ({ progress }) => {
  return (
    <div className="space-y-6 pb-12">
      {/* Banner */}
      <div className="bg-gradient-to-r from-amber-400 via-orange-400 to-rose-400 rounded-3xl p-6 text-white shadow-xl border-4 border-amber-300 flex items-center justify-between">
        <div>
          <span className="inline-block px-3 py-1 bg-white/20 rounded-full text-xs font-black uppercase mb-1">
            Bộ Sưu Tập Phần Thưởng 🏆
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-amber-950">
            Huy Chương & Linh Vật
          </h2>
          <p className="text-xs sm:text-sm font-semibold text-amber-900 mt-1">
            Bé tích lũy thêm sao sáng để sưu tầm đủ trọn bộ quà nhé!
          </p>
        </div>

        <div className="bg-white/90 text-amber-900 px-4 py-2 rounded-2xl border-2 border-amber-300 font-black text-center shadow">
          <span className="text-xs block text-amber-800">Tổng Sao</span>
          <span className="text-xl flex items-center justify-center gap-1">
            <Star className="w-5 h-5 fill-amber-500 text-amber-500" />
            {progress.totalStars}
          </span>
        </div>
      </div>

      {/* Hatched Dragon Pets Section */}
      <div className="bg-white rounded-3xl p-6 border-4 border-amber-200 shadow-lg space-y-4">
        <h3 className="text-lg font-black text-slate-800 flex items-center gap-2">
          <span>🐲</span>
          Rồng Thần Kỳ Của Bé
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {progress.dragonEggs.map((egg) => (
            <div
              key={egg.eggId}
              onClick={() => {
                soundFX.playPop();
                if (egg.hatched) soundFX.speak(`Chú ${egg.dragonName} chào bé yêu!`);
              }}
              className={`p-4 rounded-2xl border-3 text-center transition-all ${
                egg.hatched
                  ? 'bg-amber-50 border-amber-300 shadow hover:scale-105 cursor-pointer'
                  : 'bg-slate-50 border-slate-200 opacity-60'
              }`}
            >
              <div className="text-5xl mb-2">{egg.hatched ? egg.dragonIcon : '🥚'}</div>
              <p className="font-black text-sm text-slate-800">{egg.dragonName}</p>
              <p className="text-xs font-bold text-slate-500 mt-0.5">
                {egg.hatched ? 'Đã nở ra bé rồng siêu cấp!' : `Tiến độ: ${egg.progress}%`}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Badges & Stickers Grid */}
      <div className="bg-white rounded-3xl p-6 border-4 border-amber-200 shadow-lg space-y-4">
        <h3 className="text-lg font-black text-slate-800 flex items-center gap-2">
          <Award className="w-5 h-5 text-amber-500" />
          Huy Chương & Nhãn Dán
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {INITIAL_STICKERS.map((stk) => {
            const isUnlocked = progress.unlockedStickers.includes(stk.id) || progress.totalStars >= stk.requiredStars;

            return (
              <div
                key={stk.id}
                onClick={() => {
                  soundFX.playPop();
                  if (isUnlocked) soundFX.speak(`Chúc mừng bé đạt ${stk.title}!`);
                }}
                className={`p-5 rounded-3xl border-3 transition-all flex items-center gap-4 ${
                  isUnlocked
                    ? 'bg-gradient-to-r from-amber-50 to-orange-50 border-amber-300 shadow hover:scale-105 cursor-pointer'
                    : 'bg-slate-50 border-slate-200 opacity-60'
                }`}
              >
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-3xl shadow border-2 ${
                  isUnlocked ? 'bg-amber-100 border-amber-300' : 'bg-slate-200 border-slate-300 text-slate-400'
                }`}>
                  {stk.icon}
                </div>

                <div className="flex-1">
                  <div className="flex items-center gap-1.5">
                    <h4 className="font-black text-sm text-slate-800">{stk.title}</h4>
                    {isUnlocked ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    ) : (
                      <Lock className="w-3.5 h-3.5 text-slate-400" />
                    )}
                  </div>
                  <p className="text-xs font-medium text-slate-500 mt-0.5">{stk.description}</p>
                  {!isUnlocked && (
                    <span className="inline-block text-[11px] font-bold text-amber-700 bg-amber-100 px-2 py-0.5 rounded-full mt-1">
                      Cần {stk.requiredStars} ⭐
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
