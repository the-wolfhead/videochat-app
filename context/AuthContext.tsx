import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import React, { createContext, useEffect, useState } from 'react';

// ✅ Replace this with your backend API base URL
const API_URL = 'http://192.168.1.123:5000/auth'; // e.g. http://192.168.0.101:5000/auth

export const AuthContext = createContext({
  user: null as any,
  token: null as string | null,
  loading: false,
  login: async (email: string, password: string) => {},
  register: async (name: string, email: string, password: string) => {},
  logout: async () => {},
});

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<any>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    restoreSession();
  }, []);

  /* ---------------------------------------------
     🪄 Restore Session (Auto Login)
  --------------------------------------------- */
  const restoreSession = async () => {
    try {
      const savedToken = await AsyncStorage.getItem('token');
      const savedUser = await AsyncStorage.getItem('user');

      if (savedToken && savedUser) {
        setToken(savedToken);
        setUser(JSON.parse(savedUser));
      }
    } catch (err) {
      console.log('Error restoring session:', err);
    } finally {
      setLoading(false);
    }
  };

  /* ---------------------------------------------
     🔐 Login
  --------------------------------------------- */
  const login = async (email: string, password: string) => {
    try {
      const res = await axios.post(`${API_URL}/login`, { email, password });
      const { token, user } = res.data;

      setUser(user);
      setToken(token);

      await AsyncStorage.setItem('token', token);
      await AsyncStorage.setItem('user', JSON.stringify(user));
    } catch (err: any) {
      console.log('Login error:', err.response?.data || err.message);
      throw err;
    }
  };

  /* ---------------------------------------------
     🧾 Register
  --------------------------------------------- */
  const register = async (name: string, email: string, password: string) => {
    try {
      const res = await axios.post(`${API_URL}/signup`, { name, email, password });
      const { token, user } = res.data;
  
      setUser(user);
      setToken(token);
  
      await AsyncStorage.setItem('token', token);
      await AsyncStorage.setItem('user', JSON.stringify(user));
  
      // 👇 Redirect to Profile Completion
      router.replace('/profile');
    } catch (err: any) {
      console.log('Signup error:', err.response?.data || err.message);
      throw err;
    }
  };

  /* ---------------------------------------------
     🚪 Logout
  --------------------------------------------- */
  const logout = async () => {
    try {
      setUser(null);
      setToken(null);
      await AsyncStorage.removeItem('token');
      await AsyncStorage.removeItem('user');
    } catch (err) {
      console.log('Logout error:', err);
    }
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
