// ========================================
// Menu — Auth Context (Mock Auth with localStorage)
// ========================================

import { createContext, useContext, useState, useEffect, useCallback } from 'react';

const AuthContext = createContext(null);

const STORAGE_KEY = 'menu_auth_user';
const USERS_KEY = 'menu_users';

function getStoredUsers() {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
  } catch { return []; }
}

function storeUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Restore session on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        setUser(JSON.parse(stored));
      }
    } catch { /* ignore */ }
    setLoading(false);
  }, []);

  // Persist user on change
  useEffect(() => {
    if (user) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  }, [user]);

  const signup = useCallback(async ({ username, email, password }) => {
    // Simulate network delay
    await new Promise(r => setTimeout(r, 800));

    const users = getStoredUsers();
    if (users.find(u => u.email === email)) {
      throw new Error('An account with this email already exists.');
    }

    const newUser = {
      id: 'user-' + Date.now(),
      username,
      email,
      avatar: null,
      createdAt: new Date().toISOString(),
    };

    users.push({ ...newUser, password });
    storeUsers(users);
    setUser(newUser);
    return newUser;
  }, []);

  const login = useCallback(async ({ email, password, remember: _remember = true }) => {
    await new Promise(r => setTimeout(r, 800));

    const users = getStoredUsers();
    const found = users.find(u => u.email === email && u.password === password);

    if (!found) {
      throw new Error('Invalid email or password.');
    }

    const { password: _, ...userData } = found;
    setUser(userData);
    return userData;
  }, []);

  const loginWithGoogle = useCallback(async () => {
    await new Promise(r => setTimeout(r, 1000));

    const googleUser = {
      id: 'google-' + Date.now(),
      username: 'Music Lover',
      email: 'user@gmail.com',
      avatar: null,
      createdAt: new Date().toISOString(),
      provider: 'google',
    };

    setUser(googleUser);
    return googleUser;
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  const resetPassword = useCallback(async (email) => {
    await new Promise(r => setTimeout(r, 800));
    const users = getStoredUsers();
    if (!users.find(u => u.email === email)) {
      throw new Error('No account found with this email.');
    }
    // Simulated success
    return true;
  }, []);

  const updateProfile = useCallback(async (updates) => {
    await new Promise(r => setTimeout(r, 500));
    setUser(prev => ({ ...prev, ...updates }));
  }, []);

  const changePassword = useCallback(async (currentPassword, newPassword) => {
    await new Promise(r => setTimeout(r, 800));
    const users = getStoredUsers();
    const idx = users.findIndex(u => u.email === user?.email && u.password === currentPassword);
    if (idx === -1) throw new Error('Current password is incorrect.');
    users[idx].password = newPassword;
    storeUsers(users);
    return true;
  }, [user]);

  const value = {
    user,
    loading,
    isAuthenticated: !!user,
    signup,
    login,
    loginWithGoogle,
    logout,
    resetPassword,
    updateProfile,
    changePassword,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
}
