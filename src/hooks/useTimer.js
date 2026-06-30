import { useContext } from 'react';
import { TimerContext } from '../stores/TimerContext';

/**
 * Custom hook to consume the Timer Context store.
 * @returns {object} Context values for the active timer.
 */
export const useTimer = () => {
  const context = useContext(TimerContext);
  if (!context) {
    throw new Error('useTimer must be used within a TimerProvider');
  }
  return context;
};
