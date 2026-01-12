
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { UserRole, Token, AppState } from '../types';

interface AppContextType extends AppState {
  setTheme: (theme: 'light' | 'dark') => void;
  setRole: (role: UserRole | null) => void;
  setUser: (user: any | null) => void;
  setActiveToken: (token: Token | null) => void;
  addNotification: (message: string) => void;
  logout: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [theme, setThemeState] = useState<'light' | 'dark'>('light');
  const [role, setRole] = useState<UserRole | null>(null);
  const [user, setUser] = useState<any | null>(null);
  const [activeToken, setActiveToken] = useState<Token | null>(null);
  const [notifications, setNotifications] = useState<string[]>([]);

  // Toggle theme persistence
  const setTheme = (t: 'light' | 'dark') => {
    setThemeState(t);
    if (t === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const addNotification = (message: string) => {
    setNotifications(prev => [message, ...prev]);
  };

  const logout = () => {
    setRole(null);
    setUser(null);
    setActiveToken(null);
  };

  // Mock real-time token updates
  useEffect(() => {
    if (activeToken) {
      const interval = setInterval(() => {
        setActiveToken(prev => {
          if (!prev) return null;
          const newWait = Math.max(0, prev.estimatedWait - 1);
          if (newWait === 10) {
            addNotification(`You will be notified 10 minutes before your turn (Token: ${prev.number})`);
          }
          if (newWait === 0 && prev.status === 'WAITING') {
            addNotification(`Your token ${prev.number} is next! Please proceed to the waiting area.`);
            return { ...prev, estimatedWait: 0, status: 'NEXT' as any };
          }
          return { ...prev, estimatedWait: newWait };
        });
      }, 60000); // Update every minute
      return () => clearInterval(interval);
    }
  }, [activeToken]);

  return (
    <AppContext.Provider value={{
      theme, setTheme,
      role, setRole,
      user, setUser,
      activeToken, setActiveToken,
      notifications, addNotification,
      logout
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error("useAppContext must be used within AppProvider");
  return context;
};
