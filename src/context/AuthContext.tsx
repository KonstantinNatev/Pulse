import { createContext, useState, useEffect, type ReactNode } from "react";
import { getUser } from "../services/users.services";
import type { User } from "../types/users";

interface AuthContextType {
    user: User | null;
    isLoading: boolean;
    isEditModalOpen: boolean;
    breakpoint: string;
    setUser: (user: User | null) => void;
    setIsEditModalOpen: (open: boolean) => void;
    refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
    user: null,
    isLoading: true,
    isEditModalOpen: false,
    breakpoint: "xs",
    setUser: () => {},
    setIsEditModalOpen: () => {},
    refreshUser: async () => {}
});

function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [breakpoint, setBreakpoint] = useState("xs");

    const refreshUser = async () => {
        try {
            setIsLoading(true);
            const data = await getUser();
            setUser(data);
        } catch (error: unknown) {
            setUser(null);
            localStorage.removeItem('token');
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        const getBreakpoint = (width: number): Breakpoint => {
            if (width < 600) return 'xs';
            if (width < 810) return 'sm';
            if (width < 1366) return 'md';
            if (width < 1536) return 'lg';
            return 'xl';
        };

        const handleResize = () => {
            const current = getBreakpoint(window.innerWidth);
            setBreakpoint(current);
        };

        handleResize();

        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    useEffect(() => {
        refreshUser();
    }, []);

    return (
        <AuthContext.Provider value={{
            user,
            isEditModalOpen,
            isLoading,
            breakpoint,
            setUser,
            setIsEditModalOpen,
            refreshUser
        }}>
            {children}
        </AuthContext.Provider>
    );
}

export { AuthContext, AuthProvider };
