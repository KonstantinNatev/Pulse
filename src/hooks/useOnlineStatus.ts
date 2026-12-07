import { useSyncExternalStore } from 'react';

// Subscribes to the browser's online/offline events
const subscribe = (callback: () => void) => {
  window.addEventListener('online', callback);
  window.addEventListener('offline', callback);
  return () => {
    window.removeEventListener('online', callback);
    window.removeEventListener('offline', callback);
  };
};

// Returns true while the device has a network connection
export const useOnlineStatus = () => useSyncExternalStore(subscribe, () => navigator.onLine);
