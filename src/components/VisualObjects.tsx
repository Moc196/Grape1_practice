import React, { useState, useEffect } from 'react';
import { ObjectItem } from '../types';
import { OBJECT_ITEMS } from '../utils/mathGenerator';
import { soundFX } from '../utils/sound';

interface VisualObjectsProps {
  type: ObjectItem['type'];
  count: number;
  crossedOutCount?: number;
  interactiveCount?: boolean;
  onCountChange?: (counted: number) => void;
  title?: string;
}

export const VisualObjects: React.FC<VisualObjectsProps> = ({
  type,
  count,
  crossedOutCount = 0,
  interactiveCount = true,
  onCountChange,
  title,
}) => {
  const itemInfo = OBJECT_ITEMS[type] || OBJECT_ITEMS.apple;
  const [tappedIndices, setTappedIndices] = useState<number[]>([]);

  useEffect(() => {
    setTappedIndices([]);
  }, [count, type, crossedOutCount]);

  const handleItemClick = (index: number) => {
    if (!interactiveCount) return;

    soundFX.playPop();

    let newTapped: number[];
    if (tappedIndices.includes(index)) {
      newTapped = tappedIndices.filter(i => i !== index);
    } else {
      newTapped = [...tappedIndices, index];
      // Speak count out loud for children!
      soundFX.speak(`${newTapped.length}`);
    }

    setTappedIndices(newTapped);
    if (onCountChange) {
      onCountChange(newTapped.length);
    }
  };

  const isCrossedOut = (index: number) => {
    // Cross out the last `crossedOutCount` items
    return index >= count - crossedOutCount;
  };

  return (
    <div className="w-full bg-amber-50/70 border sm:border-3 border-amber-200 rounded-xl sm:rounded-3xl p-1.5 sm:p-4 shadow-inner">
      {title && (
        <div className="flex items-center justify-between mb-1 sm:mb-3 px-1">
          <span className="text-[10px] sm:text-xs font-black uppercase tracking-wider text-amber-800">{title}</span>
          {interactiveCount && tappedIndices.length > 0 && (
            <span className="text-[9px] sm:text-xs font-bold bg-amber-200 text-amber-900 px-1.5 sm:px-2.5 py-0.5 rounded-full animate-bounce">
              Đã đếm: {tappedIndices.length}
            </span>
          )}
        </div>
      )}

      <div className="flex flex-wrap items-center justify-center gap-1 sm:gap-3 min-h-[40px] sm:min-h-[90px]">
        {Array.from({ length: count }).map((_, idx) => {
          const isTapped = tappedIndices.includes(idx);
          const crossed = isCrossedOut(idx);

          return (
            <button
              key={idx}
              id={`obj-item-${idx}`}
              type="button"
              onClick={() => handleItemClick(idx)}
              className={`relative flex items-center justify-center w-7 h-7 sm:w-14 sm:h-14 rounded-lg sm:rounded-2xl border text-lg sm:text-3xl transition-all duration-200 shadow ${
                crossed
                  ? 'bg-slate-200 border-slate-300 opacity-40 scale-90'
                  : isTapped
                  ? 'bg-emerald-200 border-emerald-400 scale-110 ring-2 sm:ring-4 ring-emerald-300'
                  : `${itemInfo.color} hover:scale-105 active:scale-95`
              }`}
            >
              <span className={`select-none ${crossed ? 'grayscale' : ''}`}>{itemInfo.icon}</span>

              {/* Crossed Out X Overlay for Subtraction */}
              {crossed && (
                <div className="absolute inset-0 flex items-center justify-center text-rose-600 font-black text-sm sm:text-2xl select-none">
                  ❌
                </div>
              )}

              {/* Tapped Badge Count Number */}
              {isTapped && (
                <div className="absolute -top-1 -right-1 sm:-top-2 sm:-right-2 bg-emerald-600 text-white font-black text-[9px] sm:text-xs w-3.5 h-3.5 sm:w-6 sm:h-6 rounded-full flex items-center justify-center border border-white shadow">
                  {tappedIndices.indexOf(idx) + 1}
                </div>
              )}
            </button>
          );
        })}
      </div>

      {interactiveCount && (
        <p className="text-center text-[9px] sm:text-xs font-medium text-amber-700/80 mt-1 sm:mt-2">
          💡 Chạm vào từng hình để đếm nhẩm
        </p>
      )}
    </div>
  );
};
