import React, { createContext, useState, useEffect, useRef } from 'react';
import { storageService } from '../services/storageService';
import { wakeLockService } from '../services/wakeLockService';
import { notificationService } from '../services/notificationService';
import { audioSynth } from '../utils/audioSynth';

export const TimerContext = createContext();

const FOCUS_DURATION = 25 * 60;       // 25 minutes
const SHORT_BREAK_DURATION = 5 * 60;  // 5 minutes
const LONG_BREAK_DURATION = 15 * 60;  // 15 minutes

export const TimerProvider = ({ children }) => {
  // --- Persistent States via storageService ---
  const [currentTag, setCurrentTag] = useState(() => storageService.getCurrentTag());
  const [tagHistory, setTagHistory] = useState(() => storageService.getTagHistory());
  const [reviewHistory, setReviewHistory] = useState(() => storageService.getReviewHistory());
  const [ambientSound, setAmbientSound] = useState(() => storageService.getAmbientSound());
  const [sessionsCompleted, setSessionsCompleted] = useState(() => storageService.getSessionsCompleted());

  // --- Timer Core States ---
  const [mode, setMode] = useState('POMODORO'); // POMODORO, SHORT_BREAK, LONG_BREAK
  const [timeLeft, setTimeLeft] = useState(FOCUS_DURATION);
  const [isRunning, setIsRunning] = useState(false);

  // --- UI Control States ---
  const [showReflection, setShowReflection] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);
  const [notificationPermission, setNotificationPermission] = useState(() => notificationService.getPermission());

  // --- Refs ---
  const timerRef = useRef(null);

  const getDurationForMode = (m) => {
    if (m === 'POMODORO') return FOCUS_DURATION;
    if (m === 'SHORT_BREAK') return SHORT_BREAK_DURATION;
    if (m === 'LONG_BREAK') return LONG_BREAK_DURATION;
    return FOCUS_DURATION;
  };

  const triggerToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  const requestNotificationPermission = async () => {
    const permission = await notificationService.requestPermission();
    setNotificationPermission(permission);
    if (permission === 'granted') {
      triggerToast('알림 권한이 허용되었습니다.');
    } else {
      triggerToast('알림 권한이 거부되었습니다.');
    }
  };

  // Sync state mutations to storageService
  useEffect(() => {
    storageService.setCurrentTag(currentTag);
  }, [currentTag]);

  useEffect(() => {
    storageService.setTagHistory(tagHistory);
  }, [tagHistory]);

  useEffect(() => {
    storageService.setSessionsCompleted(sessionsCompleted);
  }, [sessionsCompleted]);

  useEffect(() => {
    storageService.setAmbientSound(ambientSound);
    if (isRunning && mode === 'POMODORO') {
      audioSynth.start(ambientSound);
    } else {
      audioSynth.stop();
    }
    return () => audioSynth.stop();
  }, [ambientSound, isRunning, mode]);

  // Timer Interval Effect
  useEffect(() => {
    if (isRunning) {
      wakeLockService.request();
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(timerRef.current);
            handleTimerComplete();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      clearInterval(timerRef.current);
      wakeLockService.release();
    }

    return () => {
      clearInterval(timerRef.current);
      wakeLockService.release();
    };
  }, [isRunning, mode]);

  const handleTimerComplete = () => {
    setIsRunning(false);
    audioSynth.playAlarm();

    if (mode === 'POMODORO') {
      const nextCount = sessionsCompleted + 1;
      setSessionsCompleted(nextCount);

      // Save session log
      storageService.addSession({
        timestamp: new Date().toISOString(),
        tag: currentTag || '이름 없음',
        durationMinutes: 25,
      });

      // Update tags history
      if (currentTag && !tagHistory.includes(currentTag)) {
        const updated = [currentTag, ...tagHistory.filter(t => t !== currentTag)].slice(0, 5);
        setTagHistory(updated);
      }

      notificationService.send(
        '집중 완료!',
        nextCount >= 4 
          ? '축하합니다! 4회 집중을 완료했습니다. 15분간 긴 휴식을 취하세요!' 
          : '훌륭합니다! 5분간 휴식을 취하세요.'
      );

      if (nextCount >= 4) {
        setMode('LONG_BREAK');
        setTimeLeft(LONG_BREAK_DURATION);
        triggerToast('4회차 집중 완료! 긴 휴식으로 전환합니다.');
      } else {
        setMode('SHORT_BREAK');
        setTimeLeft(SHORT_BREAK_DURATION);
        triggerToast('집중 완료! 짧은 휴식으로 전환합니다.');
      }
    } else {
      // Break completion
      notificationService.send('휴식 완료!', '다시 집중할 시간입니다. 시작 버튼을 눌러주세요.');

      if (mode === 'LONG_BREAK') {
        setSessionsCompleted(0);
        setShowReflection(true);
        triggerToast('오늘의 4회 집중/휴식 사이클이 끝났습니다! 회고를 작성해주세요.');
      } else {
        triggerToast('휴식 완료! 다음 집중 세션을 준비하세요.');
      }

      setMode('POMODORO');
      setTimeLeft(FOCUS_DURATION);
    }
  };

  const startTimer = () => {
    setIsRunning(true);
    if (mode === 'POMODORO' && !currentTag && tagHistory.length > 0) {
      setCurrentTag(tagHistory[0]);
    }
  };

  const pauseTimer = () => {
    setIsRunning(false);
  };

  const resetTimer = () => {
    if (window.confirm('정말로 타이머를 리셋하시겠습니까? 남은 시간이 초기화됩니다.')) {
      setIsRunning(false);
      setTimeLeft(getDurationForMode(mode));
      triggerToast('타이머가 초기화되었습니다.');
    }
  };

  const selectMode = (newMode) => {
    if (isRunning) {
      if (!window.confirm('타이머가 실행 중입니다. 단계를 변경하면 현재 진행 사항이 손실됩니다. 변경하시겠습니까?')) {
        return;
      }
    }
    setIsRunning(false);
    setMode(newMode);
    setTimeLeft(getDurationForMode(newMode));
  };

  const saveReflection = (satisfaction, oneLineReview) => {
    const todayStr = new Date().toISOString().split('T')[0];
    const newHistory = storageService.addReview({
      date: todayStr,
      satisfaction,
      oneLineReview,
      totalCompletedSessions: sessionsCompleted || 4,
    });
    
    setReviewHistory(newHistory);
    setSessionsCompleted(0);
    setShowReflection(false);
    triggerToast('오늘의 회고가 저장되었습니다! 수고하셨습니다.');
  };

  const skipReflection = () => {
    setSessionsCompleted(0);
    setShowReflection(false);
    triggerToast('회고가 건너뛰어졌습니다.');
  };

  return (
    <TimerContext.Provider
      value={{
        mode,
        timeLeft,
        isRunning,
        sessionsCompleted,
        currentTag,
        tagHistory,
        ambientSound,
        reviewHistory,
        showReflection,
        toastMessage,
        notificationPermission,
        setCurrentTag,
        setTagHistory,
        setAmbientSound,
        startTimer,
        pauseTimer,
        resetTimer,
        selectMode,
        saveReflection,
        skipReflection,
        setShowReflection,
        requestNotificationPermission,
        triggerToast,
      }}
    >
      {children}
    </TimerContext.Provider>
  );
};
