import React, { useState, useEffect } from 'react';
import { Wifi, WifiOff, CheckCircle2, ShieldCheck } from 'lucide-react';

export const OfflineIndicator: React.FC = () => {
  const [isOffline, setIsOffline] = useState(!navigator.onLine);
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    const handleOnline = () => {
      setIsOffline(false);
      setShowBanner(true);
      setTimeout(() => setShowBanner(false), 3000);
    };

    const handleOffline = () => {
      setIsOffline(true);
      setShowBanner(true);
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return (
    <>
      {/* Permanent Small Offline Badge */}
      <div className="bg-emerald-500/10 border border-emerald-300 rounded-2xl p-3 flex items-center justify-between text-xs text-emerald-900 font-semibold mb-4">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-600 flex-shrink-0" />
          <span>
            <strong>Chế Độ Ngoại Tuyến Hoạt Động:</strong> Tất cả bài học, trò chơi, âm thanh và dữ liệu được lưu trữ trực tiếp trên thiết bị. Trẻ có thể học mọi lúc mọi nơi mà không cần Internet!
          </span>
        </div>
      </div>

      {/* Floating Status Notification Toast */}
      {showBanner && (
        <div className={`fixed bottom-4 right-4 z-50 p-4 rounded-2xl shadow-2xl border-2 flex items-center gap-3 animate-in slide-in-from-bottom-5 ${
          isOffline
            ? 'bg-amber-50 border-amber-400 text-amber-900'
            : 'bg-emerald-50 border-emerald-400 text-emerald-900'
        }`}>
          {isOffline ? (
            <>
              <WifiOff className="w-6 h-6 text-amber-600" />
              <div>
                <p className="font-extrabold text-sm">Chế độ Ngoại Tuyến đang bật</p>
                <p className="text-xs">Bé vẫn học và chơi bình thường không lo mất kết nối!</p>
              </div>
            </>
          ) : (
            <>
              <Wifi className="w-6 h-6 text-emerald-600" />
              <div>
                <p className="font-extrabold text-sm">Đã kết nối Internet</p>
                <p className="text-xs">Đã sẵn sàng đồng bộ và cập nhật!</p>
              </div>
            </>
          )}
        </div>
      )}
    </>
  );
};
