import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import {
  loginUser,
  logoutUser,
  refreshSession,
  registerUser,
  resolveFailClosedEligibility,
  type AgeEligibilitySummary,
  type LoginPayload,
  type RegisterPayload,
  type UserSummary
} from '../api/authClient';

interface AuthContextValue {
  user: UserSummary | null;
  eligibility: AgeEligibilitySummary;
  accessToken: string | null;
  isRestoring: boolean;
  login: (payload: LoginPayload) => Promise<void>;
  register: (payload: RegisterPayload) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children, skipInitialRestore = false }: { children: ReactNode; skipInitialRestore?: boolean }) {
  const [user, setUser] = useState<UserSummary | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [isRestoring, setIsRestoring] = useState<boolean>(!skipInitialRestore);

  useEffect(() => {
    if (skipInitialRestore) {
      return;
    }
    let active = true;
    refreshSession()
      .then((res) => {
        if (!active) return;
        setAccessToken(res.accessToken);
        setUser(res.user);
      })
      .catch(() => {
        if (!active) return;
        setAccessToken(null);
        setUser(null);
      })
      .finally(() => {
        if (active) setIsRestoring(false);
      });
    return () => {
      active = false;
    };
  }, [skipInitialRestore]);

  const login = useCallback(async (payload: LoginPayload) => {
    const res = await loginUser(payload);
    setAccessToken(res.accessToken);
    setUser(res.user);
  }, []);

  const register = useCallback(async (payload: RegisterPayload) => {
    const res = await registerUser(payload);
    setAccessToken(res.accessToken);
    setUser(res.user);
  }, []);

  const logout = useCallback(async () => {
    try {
      await logoutUser();
    } finally {
      setAccessToken(null);
      setUser(null);
    }
  }, []);

  const eligibility = resolveFailClosedEligibility(user?.eligibility);

  return (
    <AuthContext.Provider value={{ user, eligibility, accessToken, isRestoring, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return ctx;
}

export function useOptionalAuth(): AuthContextValue | null {
  return useContext(AuthContext);
}
