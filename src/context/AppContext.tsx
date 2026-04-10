import { createContext, useState, useEffect, type ReactNode, useCallback, useMemo } from 'react';

import { getUser } from '../services/users.services';
import { getUserStats } from '../services/posts.service';

import type { User } from '../types/users';
import type { UserStats } from '../types/posts';

interface AppContextType {
  user: User | null;
  stats: UserStats;
  isLoading: boolean;
  isEditModalOpen: boolean;
  setUser: (user: User | null) => void;
  setIsEditModalOpen: (open: boolean) => void;
  refreshUser: () => Promise<void>;
}

const AppContext = createContext<AppContextType>({
  user: null,
  stats: { postCount: 0, likeCount: 0 },
  isLoading: true,
  isEditModalOpen: false,
  setUser: () => {},
  setIsEditModalOpen: () => {},
  refreshUser: async () => {},
});

function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [stats, setStats] = useState<UserStats>({ postCount: 0, likeCount: 0 });
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // useCallback prevents the function from being re-created on every render
  const refreshUser = useCallback(async () => {
    setIsLoading(true);
    try {
      const userData = await getUser();
      setUser(userData);

      const statsData = await getUserStats();
      setStats(statsData);
    } catch (error) {
      setUser(null);
      localStorage.removeItem('token');
      console.error('Authentication check failed:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    const token = localStorage.getItem('token');

    // prevent calling the refreshUser() when user is not logged in
    if (!token) {
      setIsLoading(false);
      return;
    }

    refreshUser();
  }, []);

  // useMemo ensures that components consuming the context only re-render
  // when the actual data changes.
  const value = useMemo(
    () => ({
      user,
      stats,
      isEditModalOpen,
      isLoading,
      setUser,
      setIsEditModalOpen,
      refreshUser,
    }),
    [user, stats, isEditModalOpen, isLoading, refreshUser]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export { AppContext, AppProvider };
