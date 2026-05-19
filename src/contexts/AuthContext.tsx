import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { MOCK_USERS } from '../lib/mockData';

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  unit?: { number: string; community: { name: string; id: string } };
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (user: User) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,
  login: () => {},
  logout: () => {},
});

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initAuth = () => {
      const email = localStorage.getItem('userEmail');
      if (email) {
        const found = MOCK_USERS.find(u => u.email === email);
        if (found) setUser(found as any);
      }
      setLoading(false);
    };
    initAuth();
  }, []);

  const login = (user: User) => {
    localStorage.setItem('userEmail', user.email);
    setUser(user);
    window.location.href = '/';
  };

  const logout = () => {
    localStorage.removeItem('userEmail');
    setUser(null);
    window.location.href = '/login';
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
