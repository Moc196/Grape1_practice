import React, { useState } from 'react';
import { StudentProgress, ParentSettings } from '../types';
import { soundFX } from '../utils/sound';
import {
  Users,
  Clock,
  CheckCircle2,
  BarChart3,
  TrendingUp,
  Settings,
  RefreshCw,
  Download,
  ShieldAlert,
  Award,
  Sparkles,
  BookOpen,
} from 'lucide-react';

interface ParentDashboardProps {
  progress: StudentProgress;
  settings: ParentSettings;
  onUpdateSettings: (newSettings: ParentSettings) => void;
  onResetProgress: () => void;
}

export const ParentDashboard: React.FC<ParentDashboardProps> = ({
  progress,
  settings,
  onUpdateSettings,
  onResetProgress,
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'weekly' | 'skills' | 'settings'>('weekly');
  const [newPin, setNewPin] = useState(settings.pin);
  const [pinSaved, setPinSaved] = useState(false);
  const [showConfirmReset, setShowConfirmReset] = useState(false);

  // Compute stats
  const accuracy = progress.totalQuestionsAnswered > 0
    ? Math.round((progress.totalCorrectAnswers / progress.totalQuestionsAnswered) * 100)
    : 0;

  const totalMinutes = Math.round(progress.totalTimeSpentSeconds / 60);

  // Category accuracy calculations
  const categories = [
    { key: 'count', label: 'Đếm Số & Mặt Số', data: progress.categoryAccuracy.count },
    { key: 'compare', label: 'So Sánh (>, <, =)', data: progress.categoryAccuracy.compare },
    { key: 'addition', label: 'Phép Cộng Phạm Vi 10', data: progress.categoryAccuracy.addition },
    { key: 'subtraction', label: 'Phép Trừ Phạm Vi 10', data: progress.categoryAccuracy.subtraction },
    { key: 'missing', label: 'Tìm Số Còn Thiếu', data: progress.categoryAccuracy.missing },
    { key: 'story', label: 'Toán Đố Có Lời Văn', data: progress.categoryAccuracy.story },
  ];

  // Custom suggestions for parent based on weak points
  const generateParentRecommendations = () => {
    const recommendations: string[] = [];

    if (accuracy >= 85) {
      recommendations.push('🌟 Bé tiếp thu bài toán rất nhanh và đạt độ chính xác xuất sắc!');
      recommendations.push('💡 Bố mẹ có thể cho bé thử thách bài học Toán Đố Có Lời Văn để phát triển tư duy ngôn ngữ toán học.');
    } else if (accuracy >= 60) {
      recommendations.push('👍 Bé đang có sự tiến bộ đều đặn.');
      recommendations.push('💡 Bố mẹ nên dành 10-15 phút mỗi ngày cùng bé chơi tính nhẩm với hoa quả hoặc đồ chơi.');
    } else {
      recommendations.push('❤️ Bé đang làm quen với các con số, cần thêm chút kiên nhẫn.');
      recommendations.push('💡 Khuyên dùng chế độ Đếm Hình Ảnh trước khi chuyển sang tính nhẩm dạng số thuần túy.');
    }

    if (progress.categoryAccuracy.subtraction.total > 0 && 
        (progress.categoryAccuracy.subtraction.correct / progress.categoryAccuracy.subtraction.total) < 0.6) {
      recommendations.push('⚠️ Phép Trừ đang là phần bé cần luyện tập thêm. Hãy sử dụng tính năng "Gạch bỏ đồ vật" trong bài học phép trừ.');
    }

    return recommendations;
  };

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateSettings({ ...settings, pin: newPin });
    setPinSaved(true);
    soundFX.playCorrect();
    setTimeout(() => setPinSaved(false), 2500);
  };

  const handleExportData = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(progress, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `Bao_Cao_Hoc_Tap_${progress.studentName}_${new Date().toISOString().slice(0,10)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    soundFX.playPop();
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-12">
      {/* Parent Header */}
      <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 rounded-3xl p-6 text-white shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <span className="inline-block px-3 py-1 bg-white/20 rounded-full text-xs font-black uppercase mb-1">
            Góc Phụ Huynh & Báo Cáo Chi Tiết
          </span>
          <h2 className="text-2xl sm:text-3xl font-black">
            Báo Cáo Tiến Độ Học Tập
          </h2>
          <p className="text-xs sm:text-sm text-blue-100 font-medium mt-1">
            Theo dõi hiệu quả, mức độ chính xác và kỹ năng toán học của bé hàng tuần.
          </p>
        </div>

        <button
          onClick={handleExportData}
          className="flex items-center gap-2 bg-white text-indigo-700 hover:bg-blue-50 px-4 py-2.5 rounded-2xl font-black text-xs shadow hover:scale-105 transition-all"
        >
          <Download className="w-4 h-4" /> Xuất Báo Cáo JSON
        </button>
      </div>

      {/* Overview Stats Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-3xl border-3 border-blue-200 shadow text-center space-y-1">
          <Clock className="w-6 h-6 text-blue-500 mx-auto" />
          <p className="text-2xl font-black text-slate-800">{totalMinutes} phút</p>
          <p className="text-xs font-bold text-slate-500">Tổng thời gian học</p>
        </div>

        <div className="bg-white p-4 rounded-3xl border-3 border-emerald-200 shadow text-center space-y-1">
          <CheckCircle2 className="w-6 h-6 text-emerald-500 mx-auto" />
          <p className="text-2xl font-black text-emerald-600">{accuracy}%</p>
          <p className="text-xs font-bold text-slate-500">Tỷ lệ trả lời đúng</p>
        </div>

        <div className="bg-white p-4 rounded-3xl border-3 border-amber-200 shadow text-center space-y-1">
          <Award className="w-6 h-6 text-amber-500 mx-auto" />
          <p className="text-2xl font-black text-amber-600">{progress.totalStars} ⭐</p>
          <p className="text-xs font-bold text-slate-500">Tổng sao thưởng</p>
        </div>

        <div className="bg-white p-4 rounded-3xl border-3 border-purple-200 shadow text-center space-y-1">
          <BookOpen className="w-6 h-6 text-purple-500 mx-auto" />
          <p className="text-2xl font-black text-purple-600">{progress.completedLessons.length} / 10</p>
          <p className="text-xs font-bold text-slate-500">Bài học xong</p>
        </div>
      </div>

      {/* Sub Tabs Navigation */}
      <div className="flex bg-slate-100 p-1.5 rounded-2xl gap-2 border border-slate-200">
        <button
          onClick={() => { setActiveSubTab('weekly'); soundFX.playPop(); }}
          className={`flex-1 py-2.5 rounded-xl font-black text-xs transition-all ${
            activeSubTab === 'weekly' ? 'bg-white text-indigo-700 shadow' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          📊 Báo Cáo Hàng Tuần
        </button>

        <button
          onClick={() => { setActiveSubTab('skills'); soundFX.playPop(); }}
          className={`flex-1 py-2.5 rounded-xl font-black text-xs transition-all ${
            activeSubTab === 'skills' ? 'bg-white text-indigo-700 shadow' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          🎯 Phân Tích Kỹ Năng
        </button>

        <button
          onClick={() => { setActiveSubTab('settings'); soundFX.playPop(); }}
          className={`flex-1 py-2.5 rounded-xl font-black text-xs transition-all ${
            activeSubTab === 'settings' ? 'bg-white text-indigo-700 shadow' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          ⚙️ Cài Đặt PIN & Dữ Liệu
        </button>
      </div>

      {/* Sub Tab Content */}
      {activeSubTab === 'weekly' && (
        <div className="space-y-6">
          {/* Weekly Bar Chart Simulation */}
          <div className="bg-white p-6 rounded-3xl border-4 border-indigo-100 shadow-lg space-y-4">
            <h3 className="text-lg font-black text-slate-800 flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-indigo-600" />
              Thời Gian Học Theo Ngày (Tuần Này)
            </h3>

            <div className="grid grid-cols-7 gap-2 items-end min-h-[160px] pt-8 border-b border-slate-100 pb-2">
              {progress.weeklyLogs.slice(-7).map((log, idx) => {
                const mins = Math.round(log.timeSpentSeconds / 60);
                const heightPct = Math.min(100, Math.max(10, (mins / 30) * 100));

                return (
                  <div key={idx} className="flex flex-col items-center gap-1 group">
                    <span className="text-[10px] font-bold text-slate-400 group-hover:text-indigo-600">
                      {mins}p
                    </span>
                    <div className="w-full bg-slate-100 rounded-t-xl overflow-hidden h-28 flex items-end">
                      <div
                        className="w-full bg-gradient-to-t from-indigo-500 to-purple-500 rounded-t-xl transition-all duration-500 group-hover:from-indigo-600 group-hover:to-purple-600"
                        style={{ height: `${heightPct}%` }}
                      />
                    </div>
                    <span className="text-xs font-bold text-slate-700">
                      {log.dayOfWeek}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Teacher & AI Recommendations for Parent */}
          <div className="bg-indigo-50/80 p-6 rounded-3xl border-3 border-indigo-200 shadow space-y-3">
            <h3 className="text-base font-black text-indigo-900 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-indigo-600" />
              Lời Khuyên & Gợi Ý Cho Phụ Huynh
            </h3>
            <div className="space-y-2">
              {generateParentRecommendations().map((rec, index) => (
                <p key={index} className="text-xs font-bold text-indigo-950 bg-white p-3 rounded-2xl border border-indigo-100">
                  {rec}
                </p>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeSubTab === 'skills' && (
        <div className="bg-white p-6 rounded-3xl border-4 border-indigo-100 shadow-lg space-y-4">
          <h3 className="text-lg font-black text-slate-800 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-emerald-600" />
            Đánh Giá Kỹ Năng Từng Dạng Bài
          </h3>

          <div className="space-y-4">
            {categories.map((cat) => {
              const total = cat.data.total;
              const correct = cat.data.correct;
              const pct = total > 0 ? Math.round((correct / total) * 100) : 0;

              return (
                <div key={cat.key} className="space-y-1">
                  <div className="flex justify-between text-xs font-black">
                    <span className="text-slate-700">{cat.label}</span>
                    <span className="text-indigo-600">{pct}% ({correct}/{total} câu)</span>
                  </div>
                  <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden border border-slate-200">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        pct >= 80 ? 'bg-emerald-500' : pct >= 50 ? 'bg-amber-500' : 'bg-rose-500'
                      }`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {activeSubTab === 'settings' && (
        <div className="space-y-6">
          {/* PIN Setup Form */}
          <div className="bg-white p-6 rounded-3xl border-4 border-indigo-100 shadow-lg space-y-4">
            <h3 className="text-lg font-black text-slate-800 flex items-center gap-2">
              <Settings className="w-5 h-5 text-indigo-600" />
              Đổi Mã PIN Phụ Huynh
            </h3>

            <form onSubmit={handleSaveSettings} className="space-y-4 max-w-sm">
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">
                  Mã PIN mới (4 chữ số)
                </label>
                <input
                  type="text"
                  maxLength={4}
                  value={newPin}
                  onChange={(e) => setNewPin(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-2xl border-2 border-indigo-200 text-lg font-bold tracking-widest text-center bg-indigo-50/50 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-indigo-600 text-white rounded-2xl font-bold text-sm shadow hover:bg-indigo-700"
              >
                Lưu Mã PIN Mới
              </button>

              {pinSaved && (
                <p className="text-xs font-bold text-emerald-600 text-center animate-in fade-in">
                  ✓ Đã cập nhật mã PIN thành công!
                </p>
              )}
            </form>
          </div>

          {/* Reset Data Warning Box */}
          <div className="bg-rose-50 border-3 border-rose-200 p-6 rounded-3xl space-y-3">
            <h3 className="text-base font-black text-rose-900 flex items-center gap-2">
              <ShieldAlert className="w-5 h-5 text-rose-600" />
              Xóa Dữ Liệu Học Tập
            </h3>
            <p className="text-xs font-semibold text-rose-800">
              Thao tác này sẽ đặt lại số sao, lịch sử bài học và quà tặng về trạng thái ban đầu.
            </p>

            {!showConfirmReset ? (
              <button
                onClick={() => setShowConfirmReset(true)}
                className="px-4 py-2 bg-rose-600 text-white rounded-xl text-xs font-bold shadow hover:bg-rose-700"
              >
                Đặt Lai Dữ Liệu
              </button>
            ) : (
              <div className="flex items-center gap-3 bg-white p-3 rounded-2xl border border-rose-300">
                <span className="text-xs font-bold text-slate-700">Xác nhận đặt lại?</span>
                <button
                  onClick={() => {
                    onResetProgress();
                    setShowConfirmReset(false);
                    soundFX.playPop();
                  }}
                  className="px-3 py-1.5 bg-rose-600 text-white rounded-xl text-xs font-bold"
                >
                  Có, Đặt Lại
                </button>
                <button
                  onClick={() => setShowConfirmReset(false)}
                  className="px-3 py-1.5 bg-slate-200 text-slate-700 rounded-xl text-xs font-bold"
                >
                  Hủy
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
