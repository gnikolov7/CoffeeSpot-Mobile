import {
    createContext,
    ReactNode,
    useEffect,
    useState,
} from 'react';

import { Session, User } from '@supabase/supabase-js';

import { supabase } from '../lib/supabase';

type AuthContextValue = {
    session: Session | null;
    user: User | null;
    isLoading: boolean;
    login: (email: string, password: string) => Promise<void>;
    register: (
        email: string,
        password: string,
        username: string
    ) => Promise<void>;
    logout: () => Promise<void>;
};

export const AuthContext = createContext<AuthContextValue | null>(null);

type Props = {
    children: ReactNode;
};

export function AuthProvider({ children }: Props) {
    const [session, setSession] = useState<Session | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        let isActive = true;

        async function loadSession() {
            const { data, error } = await supabase.auth.getSession();

            if (error) {
                console.error(error.message);
            }

            if (isActive) {
                setSession(data.session);
                setIsLoading(false);
            }
        }

        loadSession();

        const { data: listener } = supabase.auth.onAuthStateChange(
            (_event, nextSession) => {
                setSession(nextSession);
                setIsLoading(false);
            }
        );

        return () => {
            isActive = false;
            listener.subscription.unsubscribe();
        };
    }, []);

    async function login(email: string, password: string) {
        const { error } = await supabase.auth.signInWithPassword({
            email,
            password,
        });

        if (error) {
            throw error;
        }
    }

    async function register(
        email: string,
        password: string,
        username: string
    ) {
        const { error } = await supabase.auth.signUp({
            email,
            password,
            options: {
                data: {
                    username,
                },
            },
        });

        if (error) {
            throw error;
        }
    }

    async function logout() {
        const { error } = await supabase.auth.signOut();

        if (error) {
            throw error;
        }
    }

    return (
        <AuthContext.Provider
            value={{
                session,
                user: session?.user ?? null,
                isLoading,
                login,
                register,
                logout,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}
