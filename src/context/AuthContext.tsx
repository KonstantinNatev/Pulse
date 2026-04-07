import { createContext, useState, useEffect, type ReactNode } from 'react';
import { getUser } from '../services/users.services';
import type { User } from '../types/users';
import type { UserStats } from '../types/posts';
import { getUserStats } from '../services/posts.service';

interface AuthContextType {
  user: User | null;
  stats: UserStats;
  isLoading: boolean;
  isEditModalOpen: boolean;
  setUser: (user: User | null) => void;
  setIsEditModalOpen: (open: boolean) => void;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  stats: { postCount: 0, likeCount: 0 },
  isLoading: true,
  isEditModalOpen: false,
  setUser: () => {},
  setIsEditModalOpen: () => {},
  refreshUser: async () => {},
});

function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [stats, setStats] = useState<UserStats>({ postCount: 0, likeCount: 0 });
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const refreshUser = async () => {
    setIsLoading(true);
    try {
      const userData = await getUser();
      setUser(userData);

      const statsData = await getUserStats();
      setStats(statsData);
    } catch (error) {
      setUser(null);
      localStorage.removeItem('token');
      console.error('Authentication failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const token = localStorage.getItem('token');

    // prevent calling the refreshUser() when user is not logged in
    if (!token) {
      setIsLoading(false);
      return;
    }

    refreshUser();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        stats,
        isEditModalOpen,
        isLoading,
        setUser,
        setIsEditModalOpen,
        refreshUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export { AuthContext, AuthProvider };
