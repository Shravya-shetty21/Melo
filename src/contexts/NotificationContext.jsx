// ========================================
// Menu — Notification Context
// ========================================

import { createContext, useContext, useState, useCallback } from 'react';

const NotificationContext = createContext(null);

const defaultNotifications = [
  { id: 'n1', type: 'release', title: 'New Release', message: 'Arijit Singh dropped a new single "Ve Kamleya"', time: '2 hours ago', read: false },
  { id: 'n2', type: 'playlist', title: 'Playlist Updated', message: 'Trending Now playlist has been refreshed with 10 new songs', time: '5 hours ago', read: false },
  { id: 'n3', type: 'recommendation', title: 'Made for You', message: 'Check out your new Discover Weekly playlist', time: '1 day ago', read: true },
  { id: 'n4', type: 'release', title: 'New Album', message: 'The Weeknd released "After Hours (Deluxe)"', time: '2 days ago', read: true },
  { id: 'n5', type: 'recommendation', title: 'You Might Like', message: 'Based on your listening, try Anirudh\'s latest hits', time: '3 days ago', read: true },
];

export function NotificationProvider({ children }) {
  const [notifications, setNotifications] = useState(defaultNotifications);

  const unreadCount = notifications.filter(n => !n.read).length;

  const markAsRead = useCallback((id) => {
    setNotifications(prev =>
      prev.map(n => n.id === id ? { ...n, read: true } : n)
    );
  }, []);

  const markAllAsRead = useCallback(() => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  }, []);

  const addNotification = useCallback((notification) => {
    setNotifications(prev => [{
      id: 'n-' + Date.now(),
      time: 'Just now',
      read: false,
      ...notification,
    }, ...prev]);
  }, []);

  const clearNotifications = useCallback(() => {
    setNotifications([]);
  }, []);

  return (
    <NotificationContext.Provider value={{
      notifications, unreadCount,
      markAsRead, markAllAsRead, addNotification, clearNotifications,
    }}>
      {children}
    </NotificationContext.Provider>
  );
}

export function useNotifications() {
  const context = useContext(NotificationContext);
  if (!context) throw new Error('useNotifications must be used within NotificationProvider');
  return context;
}
