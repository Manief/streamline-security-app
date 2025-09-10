"use client";

import React, { createContext, useState, useEffect, useCallback } from 'react';
import { useRouter, usePathname } from 'next/navigation';

type User = {
  name: string;
  email: string;
};

interface AuthContextType {
  user: User | null;
  login: (email: string, pass: string) => boolean;
  register: (name: string, email:string, pass: string) => boolean;
  logout: () => void;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

const publicRoutes = ['/', '/login', '/register'];

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    try {
      const storedUser = localStorage.getItem('user');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    } catch (e) {
      console.error('Failed to parse user from localStorage', e);
      localStorage.removeItem('user');
      localStorage.removeItem('users');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const isAuthenticated = !!user;

  useEffect(() => {
    if (isLoading) return;

    const isPublic = publicRoutes.some(route => pathname === route) || !pathname.startsWith('/dashboard');

    if (isAuthenticated && (pathname === '/login' || pathname === '/register')) {
      router.push('/dashboard');
    } else if (!isAuthenticated && pathname.startsWith('/dashboard')) {
      router.push('/login');
    }
  }, [isAuthenticated, isLoading, pathname, router]);

  const login = (email: string, pass: string): boolean => {
    const storedUsers = JSON.parse(localStorage.getItem('users') || '[]');
    const foundUser = storedUsers.find((u: any) => u.email === email && u.password === pass);

    if (foundUser) {
      const { password, ...userToStore } = foundUser;
      localStorage.setItem('user', JSON.stringify(userToStore));
      setUser(userToStore);
      router.push('/dashboard');
      return true;
    }
    return false;
  };

  const register = (name: string, email: string, pass: string): boolean => {
    const storedUsers = JSON.parse(localStorage.getItem('users') || '[]');
    const userExists = storedUsers.some((u: any) => u.email === email);
    
    if (userExists) {
        return false;
    }

    const newUser = { name, email, password: pass };
    const updatedUsers = [...storedUsers, newUser];
    localStorage.setItem('users', JSON.stringify(updatedUsers));
    return true;
  };

  const logout = useCallback(() => {
    localStorage.removeItem('user');
    setUser(null);
    router.push('/');
  }, [router]);

  const value = { user, login, register, logout, isAuthenticated, isLoading };

  if (isLoading) {
      // You can return a loader here to prevent flicker
      return null;
  }
  
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
