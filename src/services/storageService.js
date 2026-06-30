const KEYS = {
  CURRENT_TAG: 'focusloop_current_tag',
  TAG_HISTORY: 'focusloop_tag_history',
  REVIEW_HISTORY: 'myeongse_review_history',
  AMBIENT_SOUND: 'focusloop_ambient_sound',
  SESSIONS_COMPLETED: 'focusloop_sessions_completed',
  SESSION_HISTORY: 'focusloop_session_history',
};

const DEFAULT_TAGS = ['개발', '독서', '운동', '글쓰기', '외국어 공부'];

export const storageService = {
  getCurrentTag: () => {
    return localStorage.getItem(KEYS.CURRENT_TAG) || '';
  },

  setCurrentTag: (tag) => {
    localStorage.setItem(KEYS.CURRENT_TAG, tag);
  },

  getTagHistory: () => {
    const saved = localStorage.getItem(KEYS.TAG_HISTORY);
    return saved ? JSON.parse(saved) : DEFAULT_TAGS;
  },

  setTagHistory: (history) => {
    localStorage.setItem(KEYS.TAG_HISTORY, JSON.stringify(history));
  },

  getReviewHistory: () => {
    const saved = localStorage.getItem(KEYS.REVIEW_HISTORY);
    return saved ? JSON.parse(saved) : [];
  },

  setReviewHistory: (history) => {
    localStorage.setItem(KEYS.REVIEW_HISTORY, JSON.stringify(history));
  },

  addReview: (review) => {
    const history = storageService.getReviewHistory();
    const updated = [review, ...history];
    storageService.setReviewHistory(updated);
    return updated;
  },

  getAmbientSound: () => {
    return localStorage.getItem(KEYS.AMBIENT_SOUND) || 'NONE';
  },

  setAmbientSound: (sound) => {
    localStorage.setItem(KEYS.AMBIENT_SOUND, sound);
  },

  getSessionsCompleted: () => {
    const saved = localStorage.getItem(KEYS.SESSIONS_COMPLETED);
    return saved ? parseInt(saved, 10) : 0;
  },

  setSessionsCompleted: (count) => {
    localStorage.setItem(KEYS.SESSIONS_COMPLETED, count.toString());
  },

  getSessionHistory: () => {
    const saved = localStorage.getItem(KEYS.SESSION_HISTORY);
    return saved ? JSON.parse(saved) : [];
  },

  addSession: (session) => {
    const history = storageService.getSessionHistory();
    const updated = [...history, session];
    localStorage.setItem(KEYS.SESSION_HISTORY, JSON.stringify(updated));
  }
};
