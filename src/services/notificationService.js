export const notificationService = {
  getPermission: () => {
    return typeof window !== 'undefined' && 'Notification' in window 
      ? Notification.permission 
      : 'unsupported';
  },

  requestPermission: async () => {
    if (typeof window !== 'undefined' && 'Notification' in window) {
      return await Notification.requestPermission();
    }
    return 'unsupported';
  },

  send: (title, body) => {
    if (typeof window !== 'undefined' && 'Notification' in window && Notification.permission === 'granted') {
      try {
        return new Notification(title, {
          body,
          icon: '/favicon.ico',
        });
      } catch (err) {
        console.error('Failed to dispatch native push notification:', err);
      }
    }
    return null;
  }
};
