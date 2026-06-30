import React from 'react';
import { useTimer } from '../hooks/useTimer';

const AppShell = ({ children }) => {
  const { 
    mode, 
    toastMessage, 
    notificationPermission, 
    requestNotificationPermission,
    setShowReflection,
    sessionsCompleted,
    reviewHistory
  } = useTimer();

  // Dynamic backgrounds based on state-driven chromaticity
  const getBackgroundClass = () => {
    if (mode === 'POMODORO') return 'bg-baseDark text-white';
    if (mode === 'SHORT_BREAK') return 'bg-breakPrimary text-white';
    if (mode === 'LONG_BREAK') return 'bg-longBreakPrimary text-white';
    return 'bg-background text-textPrimary';
  };

  // Check if current hour is >= 9 PM (21:00) to show the manual "End Day" button
  const isAfter9PM = () => {
    const currentHour = new Date().getHours();
    return currentHour >= 21;
  };

  return (
    <div className={`min-h-screen flex flex-col justify-between items-center py-m3x5 px-m3x2 transition-all duration-700 ${getBackgroundClass()}`}>
      {/* 1. Header controls */}
      <header className="w-full max-w-md flex justify-between items-center px-m3x1">
        <div className="flex items-center space-x-2">
          <span className="material-symbols-rounded text-2xl animate-pulse-ring">
            {mode === 'POMODORO' ? 'target' : 'spa'}
          </span>
          <span className="text-page-title font-sans">focusLoop</span>
        </div>
        
        <div className="flex items-center space-x-2">
          {/* Manual End Day Button (visible after 9PM or if user completed some sessions) */}
          {(isAfter9PM() || sessionsCompleted > 0 || reviewHistory.length > 0) && (
            <button 
              onClick={() => setShowReflection(true)}
              className="flex items-center space-x-1 px-3 py-1.5 rounded-chip text-caption-text border border-white/20 bg-white/10 hover:bg-white/20 transition-all duration-300"
              title="하루 종료하고 회고 작성하기"
            >
              <span className="material-symbols-rounded text-xs">edit_note</span>
              <span>하루 종료</span>
            </button>
          )}

          {/* Browser Notification request button */}
          <button
            onClick={requestNotificationPermission}
            className={`p-2 rounded-full border transition-all duration-300 ${
              notificationPermission === 'granted'
                ? 'bg-white/20 border-white/40 text-white'
                : 'bg-white/5 border-white/10 text-white/60 hover:bg-white/10'
            }`}
            title={notificationPermission === 'granted' ? '알림 켜짐' : '알림 켜기'}
          >
            <span className="material-symbols-rounded text-base">
              {notificationPermission === 'granted' ? 'notifications_active' : 'notifications'}
            </span>
          </button>
        </div>
      </header>

      {/* 2. Main content container */}
      <main className="w-full max-w-md flex flex-col justify-center items-center flex-grow py-m3x3">
        {children}
      </main>

      {/* 3. Footer */}
      <footer className="w-full max-w-md text-center py-2">
        <p className="text-caption-text opacity-40">
          © {new Date().getFullYear()} focusLoop. Material 3 & Minimalist Design.
        </p>
      </footer>

      {/* Snackbar / Toast Message notification */}
      {toastMessage && (
        <div className="fixed bottom-20 left-1/2 transform -translate-x-1/2 bg-slate-900 text-white border border-slate-800 text-body-text py-3 px-6 rounded-chip shadow-m3-elevation-3 flex items-center space-x-2.5 z-50 transition-all duration-300 animate-bounce">
          <span className="material-symbols-rounded text-yellow-400 text-base">info</span>
          <span className="font-semibold">{toastMessage}</span>
        </div>
      )}
    </div>
  );
};

export default AppShell;
