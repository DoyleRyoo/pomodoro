let wakeLockInstance = null;

export const wakeLockService = {
  request: async () => {
    if (!('wakeLock' in navigator)) {
      console.warn('Wake Lock API is not supported on this browser.');
      return null;
    }
    try {
      if (!wakeLockInstance) {
        wakeLockInstance = await navigator.wakeLock.request('screen');
      }
      return wakeLockInstance;
    } catch (err) {
      console.warn('Failed to obtain screen Wake Lock:', err.message);
      return null;
    }
  },

  release: async () => {
    if (wakeLockInstance) {
      try {
        await wakeLockInstance.release();
        wakeLockInstance = null;
      } catch (err) {
        console.warn('Failed to release screen Wake Lock:', err.message);
      }
    }
  }
};
