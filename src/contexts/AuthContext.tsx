import React, { createContext, useContext, useState, ReactNode } from 'react';
import { User, UserRole } from '@/types';
import { mockUsers } from '@/data/mockData';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string, role: UserRole) => boolean;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const login = (email: string, password: string, role: UserRole): boolean => {
    // Simulate login - find a user with matching role (ignore password for mock)
    const matchedUser = mockUsers.find(
      (u) => u.role === role && (u.email.toLowerCase() === email.toLowerCase() || email.toLowerCase().includes(role))
    );

    if (matchedUser || email) {
      // For demo, create a user if not found
      const loggedInUser = matchedUser || {
        id: `${role}-demo`,
        name: role === 'student' ? 'Demo Student' : 'Demo Teacher',
        email: email,
        role: role,
        batch: role === 'student' ? 'Grade 10 - A' : undefined,
      };
      setUser(loggedInUser);
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
