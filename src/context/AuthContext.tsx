import React, { createContext, useContext, useState, useEffect } from "react";
import { User, AuthState } from "@/types/auth";
import { supabase } from "@/lib/supabase";
import { trackLogin, trackSignup } from "@/services/trustflowService";

interface AuthContextType extends AuthState {
    login: (email: string, password: string) => Promise<void>;
    register: (name: string, email: string, password: string) => Promise<void>;
    logout: () => Promise<void>;
    loginWithOAuth: (provider: 'google' | 'github') => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [state, setState] = useState<AuthState>({
        user: null,
        isAuthenticated: false,
        isLoading: true,
    });

    useEffect(() => {
        // Get initial session
        supabase.auth.getSession().then(({ data: { session } }) => {
            if (session?.user) {
                setState({
                    user: {
                        id: session.user.id,
                        email: session.user.email || "",
                        name: session.user.user_metadata?.name || "User",
                    },
                    isAuthenticated: true,
                    isLoading: false,
                });
            } else {
                setState((prev) => ({ ...prev, isLoading: false }));
            }
        });

        // Listen for auth changes
        const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
            if (session?.user) {
                setState({
                    user: {
                        id: session.user.id,
                        email: session.user.email || "",
                        name: session.user.user_metadata?.name || "User",
                    },
                    isAuthenticated: true,
                    isLoading: false,
                });
            } else {
                setState({
                    user: null,
                    isAuthenticated: false,
                    isLoading: false,
                });
            }
        });

        return () => subscription.unsubscribe();
    }, []);

    const login = async (email: string, password: string) => {
        const { data, error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        // TrustFlow: track login event (fire-and-forget)
        if (data.user) trackLogin(data.user.id);
    };

    const register = async (name: string, email: string, password: string) => {
        const { data, error } = await supabase.auth.signUp({
            email,
            password,
            options: {
                data: { name },
                emailRedirectTo: `${window.location.origin}/dashboard`
            },
        });
        if (error) throw error;
        // TrustFlow: track signup event (fire-and-forget)
        if (data.user) trackSignup(data.user.id);
    };

    const logout = async () => {
        const { error } = await supabase.auth.signOut();
        if (error) throw error;
    };

    const loginWithOAuth = async (provider: 'google' | 'github') => {
        const { error } = await supabase.auth.signInWithOAuth({
            provider,
            options: {
                redirectTo: `${window.location.origin}/dashboard`
            }
        });
        if (error) throw error;
    };

    return (
        <AuthContext.Provider value={{ ...state, login, register, logout, loginWithOAuth }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
};
