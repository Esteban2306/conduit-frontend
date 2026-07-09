'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { apiClient } from './api-client';
import type { AuthUser } from '../types/auth';

interface LoginPayload {
  tenantSlug: string;
  email: string;
  password: string;
}

interface RegisterPayload extends LoginPayload {
  name: string;
}

interface AuthContextValue {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isLoadingAuth: boolean;
  authError: { type: string; message: string } | null;
  login: (payload: LoginPayload) => Promise<void>;
  register: (payload: RegisterPayload) => Promise<void>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<void>;
}

const SKIP_AUTH = process.env.NEXT_PUBLIC_SKIP_AUTH === "true";

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoadingAuth, setIsLoadingAuth] = useState(true);
  const [authError, setAuthError] = useState<{ type: string; message: string } | null>(null);
  const router = useRouter();

  const fetchUser = async () => {

    if (SKIP_AUTH) {
    setIsLoadingAuth(false);

    setUser({
      id: "dev",
      email: "dev@localhost",
      name: "Developer",
    } as AuthUser);

    return;
  }
    try {
      setIsLoadingAuth(true);
      const currentUser = await apiClient.get<AuthUser>('/auth/me');
      setUser(currentUser);
      setAuthError(null);
    } catch {
      setUser(null);
      setAuthError({ type: 'auth_required', message: 'Sesión inválida' });
    } finally {
      setIsLoadingAuth(false);
    }
  };

  useEffect(() => {
    fetchUser();
  }, []);

  const login = async (payload: LoginPayload) => {
    const loggedUser = await apiClient.post<AuthUser>('/auth/login', payload);
    setUser(loggedUser);
    setAuthError(null);
    router.replace('/');
  };

  const register = async (payload: RegisterPayload) => {
    await apiClient.post('/auth/register', payload);
    await login(payload);
  };

  const logout = async () => {
    if(SKIP_AUTH){
      setUser(null)
      return
   }
    await apiClient.post('/auth/logout');
    setUser(null);
    router.replace('/login');
  };

  return (
    <AuthContext.Provider
      value={{ user, isAuthenticated: !!user, isLoadingAuth, authError, login, register, logout, refreshUser: fetchUser }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
}