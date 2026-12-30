import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import {
  fetchCurrentUser,
  isAccountSuspendedError,
  isSessionRevokedError,
  loginUser,
  logoutUser,
  refreshSession,
  registerUser,
  resolveFailClosedEligibility,
  resolveUserRole,
  ApiProblemError,
  type AccountStatus,
  type AgeEligibilitySummary,
  type LoginPayload,
  type RegisterPayload,
  type UserRole,
  type UserSummary
} from '../api/authClient';

interface AuthContextValue {
  user: UserSummary | null;
  role: UserRole | null;
  accountStatus: AccountStatus | null;
  mustChangePassword: boolean;
  eligibility: AgeEligibilitySummary;
  accessToken: string | null;
  isRestoring: boolean;
  sessionNotice: string | null;
  clearSessionNotice: () => void;
  handleSessionRevoked: (message?: string) => void;
  refreshCurrentUser: () => Promise<UserSummary | null>;
  login: (payload: LoginPayload) => Promise<UserSummary>;
  register: (payload: RegisterPayload) => Promise<UserSummary>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

interface AuthProviderProps {
  children: ReactNode;
  skipInitialRestore?: boolean;
  initialUser?: UserSummary | null;
  initialAccessToken?: string | null;
}

export function AuthProvider({
  children,
  skipInitialRestore = false,
  initialUser = null,
  initialAccessToken = null
}: AuthProviderProps) {
  const [user, setUser] = useState<UserSummary | null>(initialUser);
  const [accessToken, setAccessToken] = useState<string | null>(initialAccessToken);
  const [isRestoring, setIsRestoring] = useState<boolean>(!skipInitialRestore && !initialUser);
  const [sessionNotice, setSessionNotice] = useState<string | null>(null);

  useEffect(() => {
    if (skipInitialRestore || initialUser) {
      return;
    }
    let active = true;
    refreshSession()
      .then((res) => {
        if (!active) return;
        setAccessToken(res.accessToken);
        setUser(res.user);
      })
      .catch((err: unknown) => {
        if (!active) return;
        setAccessToken(null);
        setUser(null);
        if (isAccountSuspendedError(err)) {
          setSessionNotice(
            'Tài khoản của bạn đang bị tạm khóa. Phiên đăng nhập đã được thu hồi tự động.'
          );
        }
      })
      .finally(() => {
        if (active) setIsRestoring(false);
      });
    return () => {
      active = false;
    };
  }, [skipInitialRestore, initialUser]);

  const clearSessionNotice = useCallback(() => {
    setSessionNotice(null);
  }, []);

  const handleSessionRevoked = useCallback((message?: string) => {
    setAccessToken(null);
    setUser(null);
    setSessionNotice(
      message ??
        'Phiên đăng nhập không còn hiệu lực hoặc tài khoản đã bị tạm khóa. Vui lòng đăng nhập lại.'
    );
  }, []);

  const refreshCurrentUser = useCallback(async (): Promise<UserSummary | null> => {
    if (!accessToken) return null;
    try {
      const freshUser = await fetchCurrentUser(accessToken);
      setUser(freshUser);
      return freshUser;
    } catch (err) {
      if (isSessionRevokedError(err)) {
        handleSessionRevoked(
          err instanceof ApiProblemError ? err.messageVi : undefined
        );
      }
      return null;
    }
  }, [accessToken, handleSessionRevoked]);

  const login = useCallback(async (payload: LoginPayload): Promise<UserSummary> => {
    setSessionNotice(null);
    const res = await loginUser(payload);
    setAccessToken(res.accessToken);
    setUser(res.user);
    return res.user;
  }, []);

  const register = useCallback(async (payload: RegisterPayload): Promise<UserSummary> => {
    setSessionNotice(null);
    const res = await registerUser(payload);
    setAccessToken(res.accessToken);
    setUser(res.user);
    return res.user;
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
  const role: UserRole | null = user ? resolveUserRole(user) : null;
  const accountStatus: AccountStatus | null = user ? user.accountStatus : null;
  const mustChangePassword = Boolean(user?.mustChangePassword);

  return (
    <AuthContext.Provider
      value={{
        user,
        role,
        accountStatus,
        mustChangePassword,
        eligibility,
        accessToken,
        isRestoring,
        sessionNotice,
        clearSessionNotice,
        handleSessionRevoked,
        refreshCurrentUser,
        login,
        register,
        logout
      }}
    >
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
