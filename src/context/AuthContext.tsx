import { createContext, useState, useEffect, type ReactNode } from 'react';
import { getUser } from '../services/users.services';
import type { User } from '../types/users';
import type { UserStats } from '../types/posts';
import { getUserStats } from '../services/posts.service';

type Breakpoint = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

interface AuthContextType {
  user: User | null;
  stats: UserStats;
  isLoading: boolean;
  isEditModalOpen: boolean;
  breakpoint: Breakpoint;
  setUser: (user: User | null) => void;
  setIsEditModalOpen: (open: boolean) => void;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  stats: { postCount: 0, likeCount: 0 },
  isLoading: true,
  isEditModalOpen: false,
  breakpoint: 'xs',
  setUser: () => {},
  setIsEditModalOpen: () => {},
  refreshUser: async () => {},
});

function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [stats, setStats] = useState<UserStats>({ postCount: 0, likeCount: 0 });
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [breakpoint, setBreakpoint] = useState('xs');

  const refreshUser = async () => {
    try {
      const [userData, statsData] = await Promise.all([getUser(), getUserStats()]);
      setUser(userData);
      setStats(statsData);
    } catch (error) {
      setUser(null);
      localStorage.removeItem('token');
      console.error('Refresh function failed: ', error);
    } finally {
      setIsLoading(false);
    }
  };

  const getBreakpoint = (width: number): Breakpoint => {
    if (width < 600) return 'xs';
    if (width < 810) return 'sm';
    if (width < 1366) return 'md';
    if (width < 1536) return 'lg';
    return 'xl';
  };

  useEffect(() => {
    const handleResize = () => {
      const current = getBreakpoint(window.innerWidth);
      setBreakpoint(current);
    };

    handleResize();

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    refreshUser();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        stats,
        isEditModalOpen,
        isLoading,
        breakpoint,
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
