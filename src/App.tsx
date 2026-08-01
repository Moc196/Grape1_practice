/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { StudentProgress, ParentSettings, Lesson } from './types';
import { loadProgress, saveProgress, loadSettings, saveSettings, getDefaultProgress } from './utils/storage';
import { Navbar } from './components/Navbar';
import { LessonMap } from './components/LessonMap';
import { ExerciseView } from './components/ExerciseView';
import { DragonHatchGame } from './components/DragonHatchGame';
import { BalloonPopGame } from './components/BalloonPopGame';
import { StickerRoom } from './components/StickerRoom';
import { ParentDashboard } from './components/ParentDashboard';
import { OfflineIndicator } from './components/OfflineIndicator';
import { soundFX } from './utils/sound';
import { Gamepad2, Sparkles, BookOpen } from 'lucide-react';

export default function App() {
  const [progress, setProgress] = useState<StudentProgress>(loadProgress);
  const [settings, setSettings] = useState<ParentSettings>(loadSettings);
  const [currentTab, setCurrentTab] = useState<'lessons' | 'games' | 'stickers' | 'parent'>('lessons');
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);
  const [selectedGame, setSelectedGame] = useState<'dragon' | 'balloon' | null>(null);
  const [isOffline, setIsOffline] = useState(!navigator.onLine);

  useEffect(() => {
    soundFX.setSoundEnabled(settings.soundEnabled);
    soundFX.setVoiceEnabled(settings.voiceEnabled);

    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, [settings]);

  const handleUpdateProgress = (updated: StudentProgress) => {
    setProgress(updated);
    saveProgress(updated);
  };

  const handleUpdateSettings = (newSettings: ParentSettings) => {
    setSettings(newSettings);
    saveSettings(newSettings);
  };

  const handleResetProgress = () => {
    const def = getDefaultProgress();
    setProgress(def);
    saveProgress(def);
  };

  return (
    <div className="min-h-screen bg-amber-50/50 text-slate-800 font-sans selection:bg-amber-200">
      {/* Top Main Navigation */}
      <Navbar
        currentTab={currentTab}
        setCurrentTab={(tab) => {
          setCurrentTab(tab);
          setSelectedLesson(null);
          setSelectedGame(null);
        }}
        progress={progress}
        settings={settings}
        onUpdateSettings={handleUpdateSettings}
        isOffline={isOffline}
      />

      {/* Main Container */}
      <main className="max-w-6xl mx-auto px-2 sm:px-4 py-1.5 sm:py-6 pb-14 sm:pb-8">
        {/* Offline Security Banner */}
        <OfflineIndicator />

        {/* Tab 1: Lessons Flow */}
        {currentTab === 'lessons' && (
          selectedLesson ? (
            <ExerciseView
              lesson={selectedLesson}
              progress={progress}
              onUpdateProgress={handleUpdateProgress}
              onBack={() => setSelectedLesson(null)}
            />
          ) : (
            <LessonMap
              progress={progress}
              onSelectLesson={(lesson) => setSelectedLesson(lesson)}
              onOpenGames={() => {
                setCurrentTab('games');
                setSelectedGame('dragon');
              }}
            />
          )
        )}

        {/* Tab 2: Mini-Games */}
        {currentTab === 'games' && (
          selectedGame === 'dragon' ? (
            <DragonHatchGame
              progress={progress}
              onUpdateProgress={handleUpdateProgress}
              onBack={() => setSelectedGame(null)}
            />
          ) : selectedGame === 'balloon' ? (
            <BalloonPopGame
              progress={progress}
              onUpdateProgress={handleUpdateProgress}
              onBack={() => setSelectedGame(null)}
            />
          ) : (
            <div className="space-y-6 pb-12">
              <div className="bg-gradient-to-r from-purple-500 via-pink-500 to-rose-500 rounded-3xl p-6 text-white shadow-xl border-4 border-purple-300">
                <span className="inline-block px-3 py-1 bg-white/20 rounded-full text-xs font-black uppercase mb-1">
                  Khu Vực Trò Chơi Khen Thưởng 🎮
                </span>
                <h2 className="text-2xl sm:text-3xl font-black">
                  Vừa Học Vừa Chơi Cực Vui
                </h2>
                <p className="text-xs sm:text-sm font-semibold text-purple-100 mt-1">
                  Thực hành toán học qua các trò chơi tương tác thú vị!
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Game 1: Dragon Egg Hatching */}
                <div
                  onClick={() => { setSelectedGame('dragon'); soundFX.playPop(); }}
                  className="bg-white rounded-3xl p-6 border-4 border-amber-300 shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all cursor-pointer group space-y-4"
                >
                  <div className="w-16 h-16 bg-amber-100 rounded-2xl flex items-center justify-center text-4xl shadow group-hover:scale-110 transition-transform">
                    🐉
                  </div>
                  <div>
                    <h3 className="text-xl font-black text-slate-800 group-hover:text-amber-600 transition-colors">
                      Trò Chơi: Ấp Trứng Rồng
                    </h3>
                    <p className="text-xs font-semibold text-slate-500 mt-1">
                      Giải các phép tính cộng trừ để nạp năng lượng ấm áp giúp nở ra các chú Rồng thần kỳ đáng yêu!
                    </p>
                  </div>
                  <button className="w-full py-3 bg-amber-500 hover:bg-amber-600 text-white rounded-2xl font-black text-sm shadow">
                    Bắt Đầu Ấp Trứng ➔
                  </button>
                </div>

                {/* Game 2: Balloon Pop */}
                <div
                  onClick={() => { setSelectedGame('balloon'); soundFX.playPop(); }}
                  className="bg-white rounded-3xl p-6 border-4 border-purple-300 shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all cursor-pointer group space-y-4"
                >
                  <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center text-4xl shadow group-hover:scale-110 transition-transform">
                    🎈
                  </div>
                  <div>
                    <h3 className="text-xl font-black text-slate-800 group-hover:text-purple-600 transition-colors">
                      Trò Chơi: Đập Bóng Thần Kỳ
                    </h3>
                    <p className="text-xs font-semibold text-slate-500 mt-1">
                      Tìm và đập các quả bóng bay chứa con số thích hợp để đạt tổng số mục tiêu trong phạm vi 10.
                    </p>
                  </div>
                  <button className="w-full py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-2xl font-black text-sm shadow">
                    Chơi Đập Bóng ➔
                  </button>
                </div>
              </div>
            </div>
          )
        )}

        {/* Tab 3: Sticker Collection */}
        {currentTab === 'stickers' && (
          <StickerRoom progress={progress} />
        )}

        {/* Tab 4: Parent Dashboard */}
        {currentTab === 'parent' && (
          <ParentDashboard
            progress={progress}
            settings={settings}
            onUpdateSettings={handleUpdateSettings}
            onResetProgress={handleResetProgress}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white/80 border-t-2 border-amber-200 py-6 text-center text-xs font-semibold text-slate-500 mt-12">
        <p>Bé Giỏi Toán 10 - Chương trình học toán tương tác cho bé chuẩn bị vào Lớp 1 ❤️</p>
        <p className="mt-1 text-[11px] text-slate-400">Hỗ trợ chế độ Ngoại tuyến 100% | An toàn & Không quảng cáo</p>
      </footer>
    </div>
  );
}
