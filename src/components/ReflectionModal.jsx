import React, { useState } from 'react';
import { useTimer } from '../hooks/useTimer';

const ReflectionModal = () => {
  const {
    showReflection,
    saveReflection,
    skipReflection,
    reviewHistory,
    sessionsCompleted
  } = useTimer();

  const [satisfaction, setSatisfaction] = useState('만족'); // 만족, 보통, 아쉬움
  const [oneLineReview, setOneLineReview] = useState('');

  if (!showReflection) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    saveReflection(satisfaction, oneLineReview || '오늘도 한 걸음 나아갔습니다.');
    setOneLineReview('');
  };

  const satisfactionOptions = [
    { id: '만족', emoji: '😊', label: '만족', color: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
    { id: '보통', emoji: '😐', label: '보통', color: 'bg-amber-50 text-amber-700 border-amber-200' },
    { id: '아쉬움', emoji: '🙁', label: '아쉬움', color: 'bg-rose-50 text-rose-700 border-rose-200' },
  ];

  return (
    <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm z-50 flex items-center justify-center p-4 transition-opacity duration-300">
      <div 
        className="bg-white text-slate-800 rounded-card w-full max-w-md p-6 shadow-2xl flex flex-col space-y-5 animate-in fade-in zoom-in-95 duration-200"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b pb-3">
          <div className="flex items-center space-x-2">
            <span className="material-symbols-rounded text-tertiary text-2xl">edit_note</span>
            <h2 id="modal-title" className="text-lg font-bold tracking-tight">오늘의 하루 회고</h2>
          </div>
          <span className="text-xs bg-slate-100 text-slate-500 font-semibold px-2 py-0.5 rounded-full">
            세션 {sessionsCompleted || 4}회 완료
          </span>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex flex-col space-y-4">
          
          {/* Question 1: Satisfaction */}
          <div className="flex flex-col space-y-2">
            <label className="text-sm font-semibold text-slate-700">
              오늘 하루 나의 몰입도는 어땠나요?
            </label>
            <div className="grid grid-cols-3 gap-2">
              {satisfactionOptions.map((opt) => {
                const isSelected = satisfaction === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setSatisfaction(opt.id)}
                    className={`flex flex-col items-center justify-center py-2.5 rounded-button border text-center transition-all duration-200 ${
                      isSelected
                        ? `${opt.color} border-slate-900 border-2 font-bold scale-102`
                        : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    <span className="text-xl mb-1">{opt.emoji}</span>
                    <span className="text-xs">{opt.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Question 2: One-line review */}
          <div className="flex flex-col space-y-2">
            <label htmlFor="review-text" className="text-sm font-semibold text-slate-700">
              오늘의 몰입을 한 줄로 소회해 보세요
            </label>
            <textarea
              id="review-text"
              rows={2}
              value={oneLineReview}
              onChange={(e) => setOneLineReview(e.target.value)}
              placeholder="예: 코드 카운트다운 인터벌 처리 및 상태 동기화 매끄러움."
              className="w-full px-3 py-2.5 rounded-button border border-[#CBD5E1] bg-slate-50 text-slate-800 text-sm focus:outline-none focus:border-tertiary focus:ring-1 focus:ring-tertiary transition-all duration-300 resize-none"
            />
          </div>

          {/* Action buttons */}
          <div className="flex items-center space-x-3 pt-2">
            <button
              type="submit"
              className="flex-1 bg-tertiary hover:bg-purple-700 text-white font-bold text-sm py-3 px-4 rounded-button shadow-md shadow-purple-200 transition-all duration-300"
            >
              기록 완료
            </button>
            <button
              type="button"
              onClick={skipReflection}
              className="flex-1 bg-transparent hover:bg-slate-50 border border-slate-200 text-slate-500 hover:text-slate-700 font-bold text-sm py-3 px-4 rounded-button transition-all duration-300"
            >
              건너뛰기
            </button>
          </div>
        </form>

        {/* Previous logs preview (up to 2 records) */}
        {reviewHistory.length > 0 && (
          <div className="flex flex-col space-y-2 border-t pt-4">
            <span className="text-[11px] text-slate-400 font-bold uppercase tracking-wider">최근 회고 기록</span>
            <div className="space-y-2 max-h-24 overflow-y-auto pr-1">
              {reviewHistory.slice(0, 2).map((item, idx) => (
                <div key={idx} className="bg-slate-50 rounded-[12px] p-2.5 border border-slate-100 flex justify-between items-start text-xs">
                  <div className="flex flex-col space-y-1">
                    <span className="font-semibold text-slate-700">{item.oneLineReview}</span>
                    <span className="text-[10px] text-slate-400">{item.date}</span>
                  </div>
                  <div className="flex items-center space-x-1 font-bold">
                    <span>
                      {item.satisfaction === '만족' ? '😊' : item.satisfaction === '보통' ? '😐' : '🙁'}
                    </span>
                    <span className="text-slate-500 text-[10px]">x{item.totalCompletedSessions}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ReflectionModal;
