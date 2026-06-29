import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { authApi } from '../api/modules/auth.api';

const AuthContext = createContext(undefined);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const initAuth = async () => {
      const token = localStorage.getItem('tms-access-token');
      if (token) {
        try {
          const response = await authApi.getMe();
          setUser(response.data);
          setIsAuthenticated(true);
        } catch {
          localStorage.removeItem('tms-access-token');
          localStorage.removeItem('tms-refresh-token');
        }
      }
      setIsLoading(false);
    };
    initAuth();
  }, []);

  const login = useCallback(async (email, password) => {
    const response = await authApi.login(email, password);
    const { accessToken, refreshToken, user: userData } = response.data;
    localStorage.setItem('tms-access-token', accessToken);
    localStorage.setItem('tms-refresh-token', refreshToken);
    setUser(userData);
    setIsAuthenticated(true);
    return userData;
  }, []);

  const logout = useCallback(async () => {
    try {
      const refreshToken = localStorage.getItem('tms-refresh-token');
      await authApi.logout(refreshToken);
    } catch {
      // Ignore errors on logout
    } finally {
      localStorage.removeItem('tms-access-token');
      localStorage.removeItem('tms-refresh-token');
      setUser(null);
      setIsAuthenticated(false);
    }
  }, []);

  const refreshToken = useCallback(async () => {
    const currentRefreshToken = localStorage.getItem('tms-refresh-token');
    if (!currentRefreshToken) {
      throw new Error('No refresh token');
    }

    const response = await authApi.refresh(currentRefreshToken);
    localStorage.setItem('tms-access-token', response.data.accessToken);
    return response.data.accessToken;
  }, []);

  return (
    <AuthContext.Provider value={{
      user,
      isLoading,
      isAuthenticated,
      login,
      logout,
      refreshToken,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
