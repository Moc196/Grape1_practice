import React, { useState } from 'react';
import { MascotId } from '../types';
import { soundFX } from '../utils/sound';
import { Volume2 } from 'lucide-react';

interface MascotProps {
  id?: MascotId;
  message?: string;
  expression?: 'happy' | 'cheering' | 'thinking' | 'proud';
  size?: 'sm' | 'md' | 'lg';
  interactive?: boolean;
}

export const MASCOTS: Record<MascotId, { name: string; avatar: string; color: string; voicePhrase: string }> = {
  bear: {
    name: 'Gấu Misa',
    avatar: '🐻',
    color: 'from-amber-400 to-orange-500 border-amber-300 bg-amber-50',
    voicePhrase: 'Gấu Misa chào bé! Bé cùng cố gắng làm đúng bài toán này nhé!',
  },
  bunny: {
    name: 'Thỏ Ngọc',
    avatar: '🐰',
    color: 'from-pink-400 to-rose-500 border-pink-300 bg-pink-50',
    voicePhrase: 'Thỏ Ngọc cổ vũ bé! Bé thông minh quá đi mất thôi!',
  },
  dragon: {
    name: 'Rồng Con',
    avatar: '🐲',
    color: 'from-emerald-400 to-teal-500 border-emerald-300 bg-emerald-50',
    voicePhrase: 'Rồng Con chuẩn bị phun ngọn lửa may mắn cho bé nè!',
  },
  cat: {
    name: 'Mèo Máy',
    avatar: '🐱',
    color: 'from-blue-400 to-indigo-500 border-blue-300 bg-blue-50',
    voicePhrase: 'Mèo Máy sẽ bật túi thần kỳ giúp bé học giỏi toán!',
  },
};

export const Mascot: React.FC<MascotProps> = ({
  id = 'bear',
  message,
  expression = 'happy',
  size = 'md',
  interactive = true,
}) => {
  const [isJumping, setIsJumping] = useState(false);
  const mascot = MASCOTS[id];

  const handleMascotClick = () => {
    if (!interactive) return;
    setIsJumping(true);
    soundFX.playPop();
    const speakText = message || mascot.voicePhrase;
    soundFX.speak(speakText);
    setTimeout(() => setIsJumping(false), 800);
  };

  const sizeClasses = {
    sm: 'w-12 h-12 text-2xl',
    md: 'w-16 h-16 text-4xl',
    lg: 'w-24 h-24 text-6xl',
  };

  return (
    <div className="flex items-center gap-3">
      {/* Cartoon Character Avatar */}
      <div
        id={`mascot-${id}`}
        onClick={handleMascotClick}
        className={`relative flex items-center justify-center rounded-3xl border-4 shadow-lg transition-transform duration-300 ${
          mascot.color
        } ${sizeClasses[size]} ${interactive ? 'cursor-pointer hover:scale-110 active:scale-95' : ''} ${
          isJumping ? 'animate-bounce' : ''
        }`}
      >
        <span className="select-none drop-shadow">{mascot.avatar}</span>

        {expression === 'cheering' && (
          <span className="absolute -top-2 -right-2 text-lg animate-pulse">⭐</span>
        )}
        {expression === 'proud' && (
          <span className="absolute -top-2 -right-2 text-lg animate-bounce">👑</span>
        )}
      </div>

      {/* Speech Bubble */}
      {message && (
        <div className="relative bg-white border-2 border-amber-300 rounded-2xl px-4 py-2.5 shadow-md max-w-sm">
          {/* Bubble tail */}
          <div className="absolute top-1/2 -left-2 -translate-y-1/2 w-0 h-0 border-y-8 border-y-transparent border-r-8 border-r-white" />
          <div className="absolute top-1/2 -left-3 -translate-y-1/2 w-0 h-0 border-y-8 border-y-transparent border-r-8 border-r-amber-300 -z-10" />

          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="text-xs font-black text-amber-800">{mascot.name}</p>
              <p className="text-sm font-extrabold text-slate-800 leading-snug">{message}</p>
            </div>
            {interactive && (
              <button
                onClick={handleMascotClick}
                className="p-1.5 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-700 transition-colors flex-shrink-0"
                title="Nghe lời khuyên"
              >
                <Volume2 className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
