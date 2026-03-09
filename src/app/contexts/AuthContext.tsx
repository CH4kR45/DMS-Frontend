import React, { createContext, useContext, useState, useEffect } from 'react';

export type UserRole = 'Admin' | 'Collection Staff' | 'Viewer';

export interface User {
  id: number;
  name: string;
  email: string;
  username: string;
  role: UserRole;
  status: 'Active' | 'Inactive';
}

interface AuthContextType {
  user: User | null;
  login: (username: string, password: string) => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
  isAdmin: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock user for demonstration - in production, this would come from Laravel backend via Inertia.js
const mockAdminUser: User = {
  id: 1,
  name: 'Admin User',
  email: 'admin@agency.gov',
  username: 'admin',
  role: 'Admin',
  status: 'Active',
};

const mockStaffUser: User = {
  id: 2,
  name: 'John Doe',
  email: 'john.doe@agency.gov',
  username: 'staff',
  role: 'Collection Staff',
  status: 'Active',
};

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('user');
    return saved ? JSON.parse(saved) : null;
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem('user', JSON.stringify(user));
    } else {
      localStorage.removeItem('user');
    }
  }, [user]);

  const login = async (username: string, password: string): Promise<boolean> => {
    // In production, this would be handled by Laravel backend via Inertia.js
    // Example: await router.post('/login', { username, password })
    
    // Mock authentication
    if (username === 'admin' && password === 'admin123') {
      setUser(mockAdminUser);
      return true;
    } else if (username === 'staff' && password === 'staff123') {
      setUser(mockStaffUser);
      return true;
    }
    return false;
  };

  const logout = () => {
    // In production: await router.post('/logout')
    setUser(null);
    localStorage.removeItem('user');
  };

  const value = {
    user,
    login,
    logout,
    isAuthenticated: !!user,
    isAdmin: user?.role === 'Admin',
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
