import { createContext, useCallback, useEffect, useMemo, useState } from 'react';
import {
  getSessionUser,
  loginWithCredentials,
  logoutSession,
  registerAccount,
} from '../services/authService';
import { initializeSeedData } from '../services/storageService';

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  useEffect(() => {
    initializeSeedData();
    const restored = getSessionUser();
    setCurrentUser(restored);
    setAuthLoading(false);
  }, []);

  const refreshSession = useCallback(() => {
    const updated = getSessionUser();
    setCurrentUser(updated);
    return updated;
  }, []);

  const login = useCallback((credentials) => {
    const user = loginWithCredentials(credentials);
    setCurrentUser(user);
    return user;
  }, []);

  const signup = useCallback((payload) => {
    return registerAccount(payload);
  }, []);

  const logout = useCallback(() => {
    logoutSession();
    setCurrentUser(null);
  }, []);

  const value = useMemo(
    () => ({
      currentUser,
      isAuthenticated: Boolean(currentUser),
      authLoading,
      login,
      signup,
      logout,
      refreshSession,
    }),
    [currentUser, authLoading, login, signup, logout, refreshSession]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
