import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { fetchProfile } from '../api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadUser = useCallback(async () => {
    const token = localStorage.getItem('propspace_token');
    if (!token) { setLoading(false); return; }
    try {
      const data = await fetchProfile();
      setUser(data.user);
    } catch {
      localStorage.removeItem('propspace_token');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadUser(); }, [loadUser]);

  const login = (token, userData) => {
    localStorage.setItem('propspace_token', token);
    setUser(userData);
  };

  const logout = () => {
    localStorage.removeItem('propspace_token');
    setUser(null);
  };

  const refreshUser = async () => {
    try {
      const data = await fetchProfile();
      setUser(data.user);
    } catch {}
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, refreshUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
