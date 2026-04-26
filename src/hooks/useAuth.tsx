import React, { createContext, useContext, useEffect, useState } from 'react';
import { api } from '../services/api';
import { UserProfile } from '../types';

interface AuthContextType {
  user: any | null;
  profile: UserProfile | null;
  loading: boolean;
  login: (credentials: any) => Promise<any>;
  register: (data: any) => Promise<any>;
  logout: () => Promise<void>;
  isAdmin: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<any | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchMe = async (token: string) => {
    try {
      const userData = await api.auth.getMe(token);
      setUser(userData);
      setProfile(userData); // In this app User and UserProfile are combined in MongoDB
    } catch (err) {
      console.error('Failed to fetch user:', err);
      logout();
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const token = localStorage.getItem('terntech_token');
    if (token) {
      fetchMe(token);
    } else {
      setLoading(false);
    }
  }, []);

  const login = async (credentials: any) => {
    try {
      const { user: userData, token } = await api.auth.login(credentials);
      localStorage.setItem('terntech_token', token);
      setUser(userData);
      setProfile(userData);
      
      // If admin, also set the admin session flag used in other components
      if (userData.role === 'admin') {
        localStorage.setItem('terntech_admin_session', 'active');
        localStorage.setItem('terntech_admin_at', Date.now().toString());
      }
      return userData;
    } catch (error: any) {
      console.error('Login Error:', error);
      throw error;
    }
  };

  const register = async (data: any) => {
    try {
      const { user: userData, token } = await api.auth.register(data);
      localStorage.setItem('terntech_token', token);
      setUser(userData);
      setProfile(userData);
      return userData;
    } catch (error: any) {
      console.error('Registration Error:', error);
      throw error;
    }
  };

  const logout = async () => {
    localStorage.removeItem('terntech_token');
    localStorage.removeItem('terntech_admin_session');
    localStorage.removeItem('terntech_admin_at');
    setUser(null);
    setProfile(null);
  };

  const hasAdminSession = localStorage.getItem('terntech_admin_session') === 'active';
  const isAdmin = user?.role === 'admin' || hasAdminSession;

  return (
    <AuthContext.Provider value={{ user, profile, loading, login, register, logout, isAdmin }}>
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
