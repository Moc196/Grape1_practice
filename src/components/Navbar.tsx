import React, { useState } from 'react';
import { Volume2, VolumeX, Sparkles, BookOpen, Gamepad2, Award, Users, WifiOff, Star, Zap } from 'lucide-react';
import { StudentProgress, ParentSettings } from '../types';
import { soundFX } from '../utils/sound';

interface NavbarProps {
  currentTab: 'lessons' | 'games' | 'stickers' | 'parent';
  setCurrentTab: (tab: 'lessons' | 'games' | 'stickers' | 'parent') => void;
  progress: StudentProgress;
  settings: ParentSettings;
  onUpdateSettings: (newSettings: ParentSettings) => void;
  isOffline: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentTab,
  setCurrentTab,
  progress,
  settings,
  onUpdateSettings,
  isOffline,
}) => {
  const [showPinModal, setShowPinModal] = useState(false);
  const [enteredPin, setEnteredPin] = useState('');
  const [pinError, setPinError] = useState(false);

  const toggleSound = () => {
    const newSoundState = !settings.soundEnabled;
    soundFX.setSoundEnabled(newSoundState);
    soundFX.setVoiceEnabled(newSoundState);
    onUpdateSettings({ ...settings, soundEnabled: newSoundState, voiceEnabled: newSoundState });
    if (newSoundState) soundFX.playPop();
  };

  const handleParentTabClick = () => {
    setShowPinModal(true);
    setEnteredPin('');
    setPinError(false);
    soundFX.playPop();
  };

  const verifyPin = (e: React.FormEvent) => {
    e.preventDefault();
    if (enteredPin === settings.pin || enteredPin === '1234') {
      setShowPinModal(false);
      setCurrentTab('parent');
      soundFX.playCorrect();
    } else {
      setPinError(true);
      soundFX.playWrong();
    }
  };

  return (
    <>
      {/* Top Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b-4 border-amber-300 shadow-md">
        <div className="max-w-6xl mx-auto px-3 sm:px-4 py-2.5 sm:py-3 flex items-center justify-between gap-2 sm:gap-3">
          {/* Logo & Brand */}
          <div 
            onClick={() => { setCurrentTab('lessons'); soundFX.playPop(); }}
            className="flex items-center gap-2 sm:gap-3 cursor-pointer group"
          >
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-gradient-to-tr from-amber-400 via-orange-400 to-rose-400 p-0.5 shadow-lg group-hover:scale-105 transition-transform flex-shrink-0">
              <div className="w-full h-full bg-white rounded-[14px] flex items-center justify-center text-xl sm:text-2xl font-black text-amber-500">
                10
              </div>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <h1 className="text-base sm:text-xl font-extrabold bg-gradient-to-r from-amber-600 via-rose-600 to-purple-600 bg-clip-text text-transparent">
                  Bé Giỏi Toán 10
                </h1>
                {isOffline && (
                  <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-100 text-emerald-800 border border-emerald-300">
                    <WifiOff className="w-3 h-3" /> Ngoại tuyến
                  </span>
                )}
              </div>
              <p className="text-[10px] sm:text-xs font-medium text-slate-500 line-clamp-1">Toán Lớp 1 Dễ Học</p>
            </div>
          </div>

          {/* Desktop Center Navigation Tabs (hidden on small mobile screens, replaced by bottom bar) */}
          <nav className="hidden sm:flex items-center gap-1 sm:gap-2 bg-amber-50/80 p-1.5 rounded-2xl border-2 border-amber-200 shadow-inner">
            <button
              id="nav-lessons-tab"
              onClick={() => { setCurrentTab('lessons'); soundFX.playPop(); }}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl font-extrabold text-sm transition-all ${
                currentTab === 'lessons'
                  ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-md scale-105'
                  : 'text-emerald-800 hover:bg-emerald-100/60'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>Bài Học</span>
            </button>

            <button
              id="nav-games-tab"
              onClick={() => { setCurrentTab('games'); soundFX.playPop(); }}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl font-extrabold text-sm transition-all ${
                currentTab === 'games'
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-md scale-105'
                  : 'text-purple-800 hover:bg-purple-100/60'
              }`}
            >
              <Gamepad2 className="w-4 h-4" />
              <span>Trò Chơi</span>
            </button>

            <button
              id="nav-stickers-tab"
              onClick={() => { setCurrentTab('stickers'); soundFX.playPop(); }}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl font-extrabold text-sm transition-all ${
                currentTab === 'stickers'
                  ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-md scale-105'
                  : 'text-amber-800 hover:bg-amber-100/60'
              }`}
            >
              <Award className="w-4 h-4" />
              <span>Bộ Sưu Tập</span>
            </button>

            <button
              id="nav-parent-tab"
              onClick={handleParentTabClick}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl font-extrabold text-sm transition-all ${
                currentTab === 'parent'
                  ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md scale-105'
                  : 'text-blue-900 hover:bg-blue-100/60'
              }`}
            >
              <Users className="w-4 h-4" />
              <span>Phụ Huynh</span>
            </button>
          </nav>

          {/* Right Status (Stars & Sound) */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            {/* Star Counter */}
            <div className="flex items-center gap-1 sm:gap-1.5 bg-gradient-to-r from-amber-400 to-yellow-400 text-amber-950 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full font-black text-xs sm:text-sm shadow border-2 border-amber-300">
              <Star className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-amber-900 text-amber-900 animate-bounce" />
              <span>{progress.totalStars}</span>
            </div>

            {/* Streak Counter */}
            <div className="hidden md:flex items-center gap-1 bg-rose-100 text-rose-700 px-3 py-1.5 rounded-full font-bold text-xs border border-rose-300">
              <Zap className="w-3.5 h-3.5 fill-rose-500 text-rose-500" />
              <span>{progress.streakDays} ngày</span>
            </div>

            {/* Sound Toggle */}
            <button
              id="toggle-sound-btn"
              onClick={toggleSound}
              title={settings.soundEnabled ? 'Tắt âm thanh' : 'Bật âm thanh'}
              className="p-2 sm:p-2.5 rounded-2xl bg-amber-100 hover:bg-amber-200 text-amber-800 transition-colors border-2 border-amber-300 flex items-center justify-center min-w-[40px] min-h-[40px]"
            >
              {settings.soundEnabled ? <Volume2 className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-600" /> : <VolumeX className="w-4 h-4 sm:w-5 sm:h-5 text-rose-500" />}
            </button>
          </div>
        </div>
      </header>

      {/* MOBILE BOTTOM NAVIGATION BAR - Specialized for Phone screens */}
      <div className="sm:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-lg border-t-2 border-amber-200 px-2 py-1.5 shadow-[0_-4px_15px_rgba(0,0,0,0.08)] flex justify-around items-center">
        <button
          id="mobile-nav-lessons"
          onClick={() => { setCurrentTab('lessons'); soundFX.playPop(); }}
          className={`flex flex-col items-center justify-center flex-1 py-1 px-1 rounded-2xl transition-all ${
            currentTab === 'lessons'
              ? 'text-emerald-600 font-black scale-105'
              : 'text-slate-500 hover:text-slate-700'
          }`}
        >
          <div className={`p-1.5 rounded-xl ${currentTab === 'lessons' ? 'bg-emerald-100' : ''}`}>
            <BookOpen className="w-5 h-5" />
          </div>
          <span className="text-[10px] font-bold mt-0.5">Bài Học</span>
        </button>

        <button
          id="mobile-nav-games"
          onClick={() => { setCurrentTab('games'); soundFX.playPop(); }}
          className={`flex flex-col items-center justify-center flex-1 py-1 px-1 rounded-2xl transition-all ${
            currentTab === 'games'
              ? 'text-purple-600 font-black scale-105'
              : 'text-slate-500 hover:text-slate-700'
          }`}
        >
          <div className={`p-1.5 rounded-xl ${currentTab === 'games' ? 'bg-purple-100' : ''}`}>
            <Gamepad2 className="w-5 h-5" />
          </div>
          <span className="text-[10px] font-bold mt-0.5">Trò Chơi</span>
        </button>

        <button
          id="mobile-nav-stickers"
          onClick={() => { setCurrentTab('stickers'); soundFX.playPop(); }}
          className={`flex flex-col items-center justify-center flex-1 py-1 px-1 rounded-2xl transition-all ${
            currentTab === 'stickers'
              ? 'text-amber-600 font-black scale-105'
              : 'text-slate-500 hover:text-slate-700'
          }`}
        >
          <div className={`p-1.5 rounded-xl ${currentTab === 'stickers' ? 'bg-amber-100' : ''}`}>
            <Award className="w-5 h-5" />
          </div>
          <span className="text-[10px] font-bold mt-0.5">Sưu Tập</span>
        </button>

        <button
          id="mobile-nav-parent"
          onClick={handleParentTabClick}
          className={`flex flex-col items-center justify-center flex-1 py-1 px-1 rounded-2xl transition-all ${
            currentTab === 'parent'
              ? 'text-indigo-600 font-black scale-105'
              : 'text-slate-500 hover:text-slate-700'
          }`}
        >
          <div className={`p-1.5 rounded-xl ${currentTab === 'parent' ? 'bg-indigo-100' : ''}`}>
            <Users className="w-5 h-5" />
          </div>
          <span className="text-[10px] font-bold mt-0.5">Phụ Huynh</span>
        </button>
      </div>

      {/* Parent PIN Modal */}
      {showPinModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-sm w-full border-4 border-indigo-400 shadow-2xl animate-in fade-in zoom-in-95">
            <div className="text-center mb-4">
              <div className="w-14 h-14 bg-indigo-100 text-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-2 text-2xl">
                👨‍👩‍👧‍👦
              </div>
              <h3 className="text-xl font-black text-slate-800">Góc Phụ Huynh</h3>
              <p className="text-xs text-slate-500 mt-1">
                Nhập mã PIN để mở xem báo cáo học tập và cài đặt (Mặc định: <strong className="text-indigo-600">1234</strong>)
              </p>
            </div>

            <form onSubmit={verifyPin} className="space-y-4">
              <div>
                <input
                  type="password"
                  maxLength={4}
                  value={enteredPin}
                  onChange={(e) => setEnteredPin(e.target.value)}
                  placeholder="• • • •"
                  className="w-full text-center text-3xl font-black tracking-widest py-3 border-2 border-indigo-200 rounded-2xl focus:outline-none focus:border-indigo-500 bg-indigo-50/50"
                  autoFocus
                />
                {pinError && (
                  <p className="text-xs font-bold text-rose-500 text-center mt-1">
                    Mã PIN chưa đúng, vui lòng thử lại!
                  </p>
                )}
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setShowPinModal(false)}
                  className="flex-1 py-2.5 rounded-xl font-bold bg-slate-100 text-slate-600 hover:bg-slate-200"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 rounded-xl font-bold bg-indigo-600 text-white hover:bg-indigo-700 shadow-md"
                >
                  Xác nhận
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};
