import React from 'react';
import { useTimer } from '../hooks/useTimer';
import { formatTime } from '../utils/format';

const TimerCard = () => {
  const {
    mode,
    timeLeft,
    isRunning,
    sessionsCompleted,
    startTimer,
    pauseTimer,
    resetTimer,
    selectMode,
  } = useTimer();

  // Constants for calculations
  const FOCUS_DURATION = 25 * 60;
  const SHORT_BREAK_DURATION = 5 * 60;
  const LONG_BREAK_DURATION = 15 * 60;

  const getDuration = () => {
    if (mode === 'POMODORO') return FOCUS_DURATION;
    if (mode === 'SHORT_BREAK') return SHORT_BREAK_DURATION;
    if (mode === 'LONG_BREAK') return LONG_BREAK_DURATION;
    return FOCUS_DURATION;
  };

  const totalSeconds = getDuration();
  const progress = totalSeconds > 0 ? (totalSeconds - timeLeft) / totalSeconds : 0;

  // SVG parameters
  const radius = 110;
  const stroke = 12;
  const normalizedRadius = radius - stroke * 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset = circumference - progress * circumference;

  // Color classes for circles based on mode
  const getProgressColor = () => {
    if (mode === 'POMODORO') return 'stroke-focusPrimary';
    if (mode === 'SHORT_BREAK') return 'stroke-emerald-300';
    return 'stroke-purple-300'; // Long break
  };

  const handleCircleClick = () => {
    if (isRunning) {
      pauseTimer();
    } else {
      startTimer();
    }
  };

  return (
    <div className="w-full bg-white/10 backdrop-blur-lg border border-white/20 rounded-card p-6 shadow-m3-elevation-2 flex flex-col items-center space-y-6 transition-all duration-500">
      
      {/* 1. Mode Tabs */}
      <div className="flex bg-black/25 rounded-chip p-1 w-full max-w-xs justify-between">
        {['POMODORO', 'SHORT_BREAK', 'LONG_BREAK'].map((m) => {
          const isActive = mode === m;
          const label = m === 'POMODORO' ? '집중' : m === 'SHORT_BREAK' ? '짧은 휴식' : '긴 휴식';
          return (
            <button
              key={m}
              onClick={() => selectMode(m)}
              className={`flex-1 text-center py-2 px-3 text-caption-text font-bold rounded-chip transition-all duration-300 ${
                isActive
                  ? 'bg-white text-slate-900 shadow-md scale-105'
                  : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>

      {/* 2. Status Badge */}
      <div className="flex items-center space-x-1.5 px-3 py-1 rounded-full text-caption-text font-semibold uppercase tracking-wider bg-white/15 text-white/95">
        <span className={`w-2 h-2 rounded-full ${isRunning ? 'bg-green-400 animate-pulse' : 'bg-red-400'}`}></span>
        <span>
          {mode === 'POMODORO' 
            ? (isRunning ? '집중 중' : '집중 대기') 
            : mode === 'SHORT_BREAK' 
              ? (isRunning ? '휴식 중' : '휴식 대기') 
              : (isRunning ? '긴 휴식 중' : '긴 휴식 대기')
          }
        </span>
      </div>

      {/* 3. Circular Timer Display */}
      <div 
        onClick={handleCircleClick}
        className="relative flex items-center justify-center cursor-pointer group select-none transition-transform hover:scale-102"
        role="button"
        aria-label="타이머 클릭하여 시작 또는 정지"
      >
        <svg 
          height={radius * 2} 
          width={radius * 2} 
          className="transform -rotate-90 filter drop-shadow-lg"
        >
          {/* Base track */}
          <circle
            stroke="rgba(255, 255, 255, 0.1)"
            fill="transparent"
            strokeWidth={stroke}
            r={normalizedRadius}
            cx={radius}
            cy={radius}
          />
          {/* Colored progress line */}
          <circle
            className={`transition-all duration-300 ease-linear ${getProgressColor()}`}
            fill="transparent"
            strokeWidth={stroke}
            strokeDasharray={circumference + ' ' + circumference}
            style={{ strokeDashoffset }}
            strokeLinecap="round"
            r={normalizedRadius}
            cx={radius}
            cy={radius}
          />
        </svg>

        {/* Center Text (Absolute Position) */}
        <div className="absolute flex flex-col items-center">
          <span className="text-display-timer font-mono text-white select-none">
            {formatTime(timeLeft)}
          </span>
          
          {/* Micro hover icon indicator */}
          <span className="material-symbols-rounded text-white/50 group-hover:text-white/90 text-2xl mt-1 transition-all duration-300">
            {isRunning ? 'pause' : 'play_arrow'}
          </span>
        </div>
      </div>

      {/* 4. Focus Counter Dots */}
      <div className="flex flex-col items-center space-y-2 w-full">
        <div className="flex space-x-2.5">
          {[1, 2, 3, 4].map((num) => {
            const isFilled = sessionsCompleted >= num;
            return (
              <div
                key={num}
                className={`w-3.5 h-3.5 rounded-full transition-all duration-500 border-2 ${
                  isFilled 
                    ? 'bg-focusPrimary border-focusPrimary scale-110 shadow-lg' 
                    : 'border-white/30 bg-transparent'
                }`}
                title={`${num}번째 집중 세션 완료 여부`}
              />
            );
          })}
        </div>
        <span className="text-caption-text text-white/60 uppercase tracking-wider">
          세션 {sessionsCompleted}/4 완료
        </span>
      </div>

      {/* 5. Main Controls */}
      <div className="flex items-center space-x-4 w-full">
        {isRunning ? (
          <button
            onClick={pauseTimer}
            className="flex-1 flex items-center justify-center space-x-2 bg-white/20 hover:bg-white/35 text-white py-3.5 px-6 rounded-button text-button-text shadow-md transition-all duration-300 border border-white/20"
          >
            <span className="material-symbols-rounded text-lg">pause</span>
            <span>일시정지</span>
          </button>
        ) : (
          <button
            onClick={startTimer}
            className={`flex-1 flex items-center justify-center space-x-2 py-3.5 px-6 rounded-button text-button-text shadow-lg transition-all duration-300 transform hover:scale-102 ${
              mode === 'POMODORO' 
                ? 'bg-focusPrimary hover:bg-red-600 text-white shadow-red-950/20' 
                : 'bg-white text-slate-900 hover:bg-slate-100 shadow-emerald-950/10'
            }`}
          >
            <span className="material-symbols-rounded text-lg">play_arrow</span>
            <span>시작</span>
          </button>
        )}

        <button
          onClick={resetTimer}
          className="flex-1 flex items-center justify-center space-x-2 bg-transparent border border-white/15 hover:border-red-400/40 hover:bg-red-500/10 text-white/70 hover:text-red-400 py-3.5 px-6 rounded-button text-button-text transition-all duration-300"
        >
          <span className="material-symbols-rounded text-lg">restart_alt</span>
          <span>초기화</span>
        </button>
      </div>
    </div>
  );
};

export default TimerCard;
