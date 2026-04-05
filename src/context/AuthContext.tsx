import { createContext, useState, useEffect, type ReactNode } from "react";
import { getUser } from "../services/users.services";
import type { User } from "../types/users";

interface AuthContextType {
    user: User | null;
    isLoading: boolean;
    isEditModalOpen: boolean;
    setUser: (user: User | null) => void;
    setIsEditModalOpen: (open: boolean) => void;
    refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
    user: null,
    isLoading: true,
    isEditModalOpen: false,
    setUser: () => {},
    setIsEditModalOpen: () => {},
    refreshUser: async () => {}
});

function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    const refreshUser = async () => {
        try {
            setIsLoading(true);
            const data = await getUser();
            setUser(data);

        // eslint-disable-next-line @typescript-eslint/no-explicit-any, @typescript-eslint/no-unused-vars
        } catch (error: any) {
            setUser(null);
            localStorage.removeItem('token');
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        refreshUser();
    }, []);

    return (
        <AuthContext.Provider value={{
            user,
            isEditModalOpen,
            isLoading,
            setUser,
            setIsEditModalOpen,
            refreshUser
        }}>
            {children}
        </AuthContext.Provider>
    );
}

export { AuthContext, AuthProvider };