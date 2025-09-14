import React, { createContext, useState, useContext, ReactNode } from 'react';
import { User } from '../types';
import { dummyUser } from '../constants/data';

// Define the shape of the context state
interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: () => void;
  logout: () => void;
}

// Create the context with a default value
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// AuthProvider component that will wrap the application
export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Simulate an async login process
  const login = () => {
    setIsLoading(true);
    setTimeout(() => {
      setUser(dummyUser);
      setIsLoading(false);
    }, 1000);
  };

  // Simulate a logout process
  const logout = () => {
    setIsLoading(true);
    setTimeout(() => {
      setUser(null);
      setIsLoading(false);
    }, 500);
  };
  
  // Simulate checking initial auth state
  useState(() => {
     setTimeout(() => {
      setIsLoading(false);
    }, 1500);
  });

  return (
    <AuthContext.Provider value={{ user, isLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook to use the auth context easily in components
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export { AuthContext };
