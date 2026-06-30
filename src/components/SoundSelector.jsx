import React from 'react';
import { useTimer } from '../hooks/useTimer';

const SoundSelector = () => {
  const {
    mode,
    ambientSound,
    setAmbientSound,
    isRunning,
    triggerToast,
  } = useTimer();

  const sounds = [
    { id: 'NONE', label: '끔', icon: 'volume_off' },
    { id: 'RAIN', label: '빗소리', icon: 'rainy' },
    { id: 'CAFE', label: '카페 소음', icon: 'coffee' },
    { id: 'WHITE_NOISE', label: '백색소음', icon: 'blur_on' },
  ];

  const handleSelectSound = (soundId) => {
    setAmbientSound(soundId);
    if (!isRunning && soundId !== 'NONE') {
      triggerToast('타이머가 시작되면 사운드가 자동으로 재생됩니다.');
    }
  };

  const isBreak = mode === 'SHORT_BREAK' || mode === 'LONG_BREAK';

  return (
    <div className={`w-full bg-white/10 backdrop-blur-md border border-white/10 rounded-card p-5 shadow-lg flex flex-col space-y-3.5 transition-all duration-500 ${isBreak ? 'opacity-40 pointer-events-none' : ''}`}>
      <div className="flex items-center justify-between px-1 text-white/85">
        <div className="flex items-center space-x-1.5">
          <span className="material-symbols-rounded text-sm">volume_up</span>
          <span className="text-xs font-bold uppercase tracking-wider">집중 백색소음</span>
        </div>
        {isRunning && ambientSound !== 'NONE' && (
          <span className="text-[10px] bg-white/15 px-2 py-0.5 rounded-full font-semibold animate-pulse text-white">
            재생 중
          </span>
        )}
      </div>

      <div className="grid grid-cols-4 gap-2">
        {sounds.map((sound) => {
          const isActive = ambientSound === sound.id;
          return (
            <button
              key={sound.id}
              onClick={() => handleSelectSound(sound.id)}
              className={`flex flex-col items-center justify-center py-2.5 rounded-button border text-center transition-all duration-300 ${
                isActive
                  ? 'bg-white text-slate-900 border-white shadow-md scale-102 font-bold'
                  : 'bg-white/5 text-white/70 border-white/10 hover:bg-white/10 hover:text-white'
              }`}
            >
              <span className="material-symbols-rounded text-base mb-1">
                {sound.icon}
              </span>
              <span className="text-[10px] tracking-tight">{sound.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default SoundSelector;
